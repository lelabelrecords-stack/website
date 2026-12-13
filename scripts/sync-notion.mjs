#!/usr/bin/env node
/**
 * sync-notion.mjs — Notion (source de vérité éditoriale) → data/*.json
 *
 * Option A (retenue) : le site reste 100 % statique. Ce script régénère les
 * fichiers data/*.json AVANT le build (job CI `build` GitHub Actions, workflow
 * manuel `notion-sync`, Pages, ou en local). Aucun nouveau paquet : transport REST direct (fetch natif,
 * Node ≥ 18), donc compatible avec l'image node:20-alpine de la CI.
 *
 * Usage :
 *   NOTION_TOKEN=secret_... npm run sync:notion            # écrit data/*.json
 *   NOTION_TOKEN=secret_... npm run sync:notion -- --check  # vérifie sans écrire (exit 1 si dérive)
 *
 * Secret : NOTION_TOKEN = token de l'intégration interne Notion « website-sync »
 * (lecture seule), jamais commité — variable CI masquée/protégée uniquement.
 * Les 9 bases listées dans notion.databases.json doivent être partagées avec
 * l'intégration (Share → website-sync).
 *
 * Mapping (colonnes Notion → clés JSON du site) :
 *   Config      nom→label_name, baseline, description, email, email_demos→demo_submission_email,
 *               adresse→address, design_system_url, radio_nom→radio.name, radio_tagline→radio.tagline
 *   Sociaux     nom→clé (minuscules), lien
 *   Antenne     label, detail, lien→link
 *   Épisodes    label, n, place, lien→link
 *   Artistes    nom→name, slug→id, genre, ville, bio, lien_artiste/lien_clip/lien_bandcamp→links.*
 *               + sorties (déduit des relations) + presse (déduit des relations)
 *   Presse      citation→quote, source, artiste (relation), lien (validé, non émis), date (ordre seul)
 *   Sorties     titre→title, slug→id, artiste (relation→nom), date, type, note, cover (red|black),
 *               lien_listen/lien_clip/lien_bandcamp→links.*
 *   Événements  titre→title, date (+fin→dateEnd), lieu, ville, type (concert|festival|release|tournee),
 *               lien→link, lien_label→linkLabel
 *   News        titre→title, date, texte→text, lien→link
 *
 * État (select « État ») : « Publié » → fichier actif ; « Masqué » → actif avec hidden:true ;
 * « Brouillon » (ou vide) → data/drafts.json (non embarqué dans le build).
 * Toute erreur de validation (champ requis, date ISO, URL, slug ^[a-z0-9-]+$ unique,
 * type d'événement, cover, relation inconnue…) fait échouer le script (exit 1) → le build CI échoue.
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const MAP_PATH = path.join(ROOT, 'notion.databases.json')

export const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/
export const SLUG_RE = /^[a-z0-9-]+$/
export const URL_RE = /^https?:\/\/\S+$/i
export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
export const EVENT_TYPES = ['concert', 'festival', 'release', 'tournee']
export const COVERS = ['red', 'black']

const DRAFT_NOTE =
  "Brouillons non signés — non embarqués dans le build (réintégrer dans les fichiers actifs après signature)."

// ---------- lecture des propriétés (formes API Notion standard) ----------

const richItems = (p) => p?.title ?? p?.rich_text ?? []
/** Texte brut complet d'une propriété title/rich_text (concaténation = texte exact, sauts de ligne inclus). */
export const plain = (p) => richItems(p).map((t) => t?.plain_text ?? '').join('')
const txt = (row, name) => plain(row?.properties?.[name]).trim()
const url = (row, name) => row?.properties?.[name]?.url ?? null
const mail = (row, name) => row?.properties?.[name]?.email ?? null
const sel = (row, name) => row?.properties?.[name]?.select?.name ?? null
const num = (row, name) => row?.properties?.[name]?.number ?? null
const dStart = (row, name) => row?.properties?.[name]?.date?.start ?? null
const dEnd = (row, name) => row?.properties?.[name]?.date?.end ?? null
const relIds = (row, name) => (row?.properties?.[name]?.relation ?? []).map((r) => r.id)
const rowLabel = (row, name) => {
  const t = txt(row, name)
  return t ? `« ${t} »` : `ligne ${row?.id ?? '?'}`
}

// ---------- validation ----------

/** Date Notion (date ou datetime) → 'AAAA-MM-JJ' ou null ; pousse une erreur si invalide. */
export function isoDate(raw, ctx, field, errors) {
  if (!raw) return null
  const d = String(raw).slice(0, 10)
  if (ISO_DATE.test(d) && !Number.isNaN(Date.parse(`${d}T12:00:00Z`))) return d
  errors.push(`${ctx}: ${field} invalide « ${raw} » (attendu AAAA-MM-JJ)`)
  return null
}

const checkUrl = (v, ctx, field, errors) => {
  if (v && !URL_RE.test(v)) errors.push(`${ctx}: ${field} n'est pas une URL http(s) valide « ${v} »`)
  return v
}

// ---------- mapping par base (fonctions pures, testées unitairement) ----------

export function mapArtiste(row, errors) {
  const label = `Artistes ${rowLabel(row, 'nom')}`
  const name = txt(row, 'nom')
  const slug = txt(row, 'slug')
  if (!name) errors.push(`${label}: « nom » requis`)
  if (!slug || !SLUG_RE.test(slug)) errors.push(`${label}: slug invalide « ${slug} » (attendu ${SLUG_RE})`)
  const links = {}
  for (const [prop, key] of [['lien_artiste', 'artiste'], ['lien_clip', 'clip'], ['lien_bandcamp', 'bandcamp']]) {
    const v = checkUrl(url(row, prop), label, prop, errors)
    if (v) links[key] = v
  }
  const obj = { id: slug, name }
  const genre = txt(row, 'genre')
  const ville = txt(row, 'ville')
  const bio = txt(row, 'bio')
  if (genre) obj.genre = genre
  if (ville) obj.ville = ville
  if (bio) obj.bio = bio
  if (Object.keys(links).length) obj.links = links
  return obj
}

export function mapSortie(row, artisteById, errors) {
  const label = `Sorties ${rowLabel(row, 'titre')}`
  const title = txt(row, 'titre')
  const slug = txt(row, 'slug')
  if (!title) errors.push(`${label}: « titre » requis`)
  if (!slug || !SLUG_RE.test(slug)) errors.push(`${label}: slug invalide « ${slug} » (attendu ${SLUG_RE})`)
  const ids = relIds(row, 'artiste')
  let artist = null
  let artisteId = null
  // un brouillon sans artiste ne bloque pas le build (il part dans drafts.json)
  const isDraft = sel(row, 'État') === 'Brouillon'
  if (!ids.length) { if (!isDraft) errors.push(`${label}: relation « artiste » requise`) }
  else {
    artisteId = ids[0]
    const a = artisteById.get(artisteId)
    if (!a) errors.push(`${label}: artiste inconnu (relation ${artisteId})`)
    else artist = a.name
  }
  const date = isoDate(dStart(row, 'date'), label, 'date', errors)
  const type = sel(row, 'type')
  if (!type) errors.push(`${label}: « type » requis (Single/EP/LP/Album…)`)
  const cover = sel(row, 'cover')
  if (!COVERS.includes(cover)) errors.push(`${label}: « cover » doit être ${COVERS.join('|')} (reçu « ${cover} »)`)
  const links = {}
  for (const [prop, key] of [['lien_listen', 'listen'], ['lien_clip', 'clip'], ['lien_bandcamp', 'bandcamp'], ['lien_preview', 'preview']]) {
    const v = checkUrl(url(row, prop), label, prop, errors)
    if (v) links[key] = v
  }
  if (!Object.keys(links).length) errors.push(`${label}: au moins un lien requis (lien_listen/lien_clip/lien_bandcamp ; lien_preview optionnel = extrait audio 30 s)`)
  const note = txt(row, 'note')
  const obj = { id: slug, title, artist, date, type, cover, links }
  if (note) obj.note = note
  if (artisteId) obj._artisteId = artisteId // interne : résolution artiste.sorties, retiré avant écriture
  return obj
}

export function mapEvenement(row, errors) {
  const label = `Événements ${rowLabel(row, 'titre')}`
  const title = txt(row, 'titre')
  if (!title) errors.push(`${label}: « titre » requis`)
  const lieu = txt(row, 'lieu')
  const ville = txt(row, 'ville')
  if (!lieu) errors.push(`${label}: « lieu » requis`)
  if (!ville) errors.push(`${label}: « ville » requis`)
  const start = isoDate(dStart(row, 'date'), label, 'date', errors)
  const end = isoDate(dEnd(row, 'date'), label, 'date de fin', errors)
  if (!start && end) errors.push(`${label}: date de fin sans date de début`)
  const type = sel(row, 'type')
  if (!EVENT_TYPES.includes(type)) errors.push(`${label}: type « ${type} » hors ${EVENT_TYPES.join('|')}`)
  const link = checkUrl(url(row, 'lien'), label, 'lien', errors)
  const linkLabel = txt(row, 'lien_label')
  const obj = { date: start, title, lieu, ville, type, link: link ?? null }
  if (end && end !== start) obj.dateEnd = end
  if (linkLabel) obj.linkLabel = linkLabel
  return obj
}

export function mapNews(row, errors) {
  const label = `News ${rowLabel(row, 'titre')}`
  const title = txt(row, 'titre')
  const text = txt(row, 'texte')
  if (!title) errors.push(`${label}: « titre » requis`)
  if (!text) errors.push(`${label}: « texte » requis`)
  const date = isoDate(dStart(row, 'date'), label, 'date', errors)
  const link = checkUrl(url(row, 'lien'), label, 'lien', errors)
  return { date, title, text, link: link ?? null }
}

export function buildConfig(configRows, socialRows, slotRows, episodeRows, errors) {
  if (!configRows.length) {
    errors.push('Config: aucune ligne (1 exactement attendue)')
    return null
  }
  if (configRows.length > 1) errors.push(`Config: ${configRows.length} lignes trouvées (1 exactement attendue)`)
  const row = configRows[0]
  const label = 'Config'
  const req = (name, asEmail = false) => {
    const v = asEmail ? mail(row, name) : txt(row, name)
    if (!v) errors.push(`${label}: « ${name} » requis`)
    else if (asEmail && !EMAIL_RE.test(v)) errors.push(`${label}: « ${name} » n'est pas un email valide « ${v} »`)
    return v || undefined
  }
  const dsUrl = checkUrl(url(row, 'design_system_url'), label, 'design_system_url', errors)
  const social = {}
  const seenSocial = new Set()
  for (const r of socialRows) {
    const l = `Sociaux ${rowLabel(r, 'nom')}`
    const key = txt(r, 'nom').toLowerCase()
    if (!SLUG_RE.test(key)) errors.push(`${l}: nom→clé invalide « ${key} » (minuscules/chiffres/tirets)`)
    if (seenSocial.has(key)) errors.push(`${l}: clé « ${key} » dupliquée`)
    seenSocial.add(key)
    const link = checkUrl(url(r, 'lien'), l, 'lien', errors)
    if (!link) errors.push(`${l}: « lien » requis`)
    if (key && link) social[key] = link
  }
  const slots = slotRows.map((r) => {
    const l = `Antenne ${rowLabel(r, 'label')}`
    const label = txt(r, 'label')
    if (!label) errors.push(`${l}: « label » requis`)
    const detail = txt(r, 'detail')
    const link = checkUrl(url(r, 'lien'), l, 'lien', errors)
    const obj = { label }
    if (detail) obj.detail = detail
    obj.link = link ?? null
    return obj
  })
  slots.sort((a, b) => a.label.localeCompare(b.label, 'fr'))
  const episodes = episodeRows.map((r) => {
    const l = `Épisodes ${rowLabel(r, 'label')}`
    const n = num(r, 'n')
    if (!Number.isInteger(n) || n < 1) errors.push(`${l}: « n » entier ≥ 1 requis (reçu « ${n} »)`)
    const label = txt(r, 'label')
    if (!label) errors.push(`${l}: « label » requis`)
    const place = txt(r, 'place')
    const link = checkUrl(url(r, 'lien'), l, 'lien', errors)
    const obj = { n, label }
    if (place) obj.place = place
    obj.link = link ?? null
    return obj
  })
  episodes.sort((a, b) => (a.n ?? 0) - (b.n ?? 0))
  return {
    label_name: req('nom'),
    baseline: req('baseline'),
    description: req('description'),
    email: req('email', true),
    demo_submission_email: req('email_demos', true),
    address: req('adresse'),
    design_system_url: dsUrl ?? undefined,
    social,
    radio: {
      name: req('radio_nom'),
      tagline: req('radio_tagline'),
      slots,
      episodes
    }
  }
}

// ---------- assemblage complet (pur) ----------

const cmpDateAscNullLast = (a, b) => {
  if (!a.date && !b.date) return 0
  if (!a.date) return 1
  if (!b.date) return -1
  return a.date.localeCompare(b.date)
}
const cmpDateDescNullLast = (a, b) => {
  if (!a.date && !b.date) return 0
  if (!a.date) return 1
  if (!b.date) return -1
  return b.date.localeCompare(a.date)
}
const tieFr = (a, b) => String(a.title ?? a.name ?? a.label ?? '').localeCompare(String(b.title ?? b.name ?? b.label ?? ''), 'fr')

/**
 * allRows: { config, social, radio_slots, radio_episodes, artistes, presse, sorties, evenements, news }
 * map: contenu de notion.databases.json
 * → { files: { 'data/x.json': objet }, errors: [] }
 */
export function buildFiles(allRows, map) {
  const etat = map.etat
  const errors = []
  const ETATS = [etat.publie, etat.masque, etat.brouillon]
  const stateOf = (row) => sel(row, 'État') ?? etat.brouillon

  // artistes
  const artistePairs = (allRows.artistes ?? []).map((row) => ({ row, obj: mapArtiste(row, errors) }))
  const artisteById = new Map(artistePairs.map(({ row, obj }) => [row.id, obj]))
  const artisteSlugs = new Set()
  for (const { obj } of artistePairs) {
    if (obj.id) {
      if (artisteSlugs.has(obj.id)) errors.push(`Artistes: slug dupliqué « ${obj.id} »`)
      artisteSlugs.add(obj.id)
    }
  }

  // sorties
  const sortiePairs = (allRows.sorties ?? []).map((row) => ({ row, obj: mapSortie(row, artisteById, errors) }))
  const sortieSlugs = new Set()
  for (const { obj } of sortiePairs) {
    if (obj.id) {
      if (sortieSlugs.has(obj.id)) errors.push(`Sorties: slug dupliqué « ${obj.id} »`)
      sortieSlugs.add(obj.id)
    }
  }

  // presse → rattachée aux artistes via la relation
  const presseByArtiste = new Map()
  for (const row of allRows.presse ?? []) {
    const label = `Presse ${rowLabel(row, 'citation')}`
    const quote = txt(row, 'citation')
    const source = txt(row, 'source')
    if (!quote) errors.push(`${label}: « citation » requise`)
    if (!source) errors.push(`${label}: « source » requise`)
    checkUrl(url(row, 'lien'), label, 'lien', errors) // validé, non émis (schéma presse = {quote, source})
    const ids = relIds(row, 'artiste')
    if (!ids.length) errors.push(`${label}: relation « artiste » requise`)
    const d = isoDate(dStart(row, 'date'), label, 'date', errors)
    for (const id of ids) {
      if (!artisteById.has(id)) {
        errors.push(`${label}: artiste inconnu (relation ${id})`)
        continue
      }
      if (!presseByArtiste.has(id)) presseByArtiste.set(id, [])
      presseByArtiste.get(id).push({ quote, source, _d: d })
    }
  }

  // événements + news
  const evenementPairs = (allRows.evenements ?? []).map((row) => ({ row, obj: mapEvenement(row, errors) }))
  const newsPairs = (allRows.news ?? []).map((row) => ({ row, obj: mapNews(row, errors) }))

  // config
  const config = buildConfig(allRows.config ?? [], allRows.social ?? [], allRows.radio_slots ?? [], allRows.radio_episodes ?? [], errors)

  // répartition Publié / Masqué / Brouillon + rattachement sorties/presse aux artistes
  const active = { artistes: [], sorties: [], evenements: [], news: [] }
  const drafts = { artistes: [], sorties: [], evenements: [], news: [] }
  const split = (pairs, bucket) => {
    for (const { row, obj } of pairs) {
      const st = stateOf(row)
      if (!ETATS.includes(st)) {
        errors.push(`${rowLabel(row, 'titre') || rowLabel(row, 'nom')}: État inconnu « ${st} » (attendu ${ETATS.join('|')})`)
        continue
      }
      if (st === etat.brouillon) drafts[bucket].push(obj)
      else {
        if (st === etat.masque) obj.hidden = true
        active[bucket].push(obj)
      }
    }
  }
  split(artistePairs, 'artistes')
  split(sortiePairs, 'sorties')
  split(evenementPairs, 'evenements')
  split(newsPairs, 'news')

  // tri déterministe des fichiers actifs AVANT rattachement (artiste.sorties hérite de cet ordre)
  active.artistes.sort((a, b) => a.name.localeCompare(b.name, 'fr') || a.id.localeCompare(b.id))
  active.sorties.sort((a, b) => cmpDateAscNullLast(a, b) || tieFr(a, b))
  active.evenements.sort((a, b) => cmpDateAscNullLast(a, b) || tieFr(a, b))
  active.news.sort((a, b) => cmpDateDescNullLast(a, b) || tieFr(a, b))

  // artiste.sorties = slugs des sorties actives rattachées (dans l'ordre trié de sorties.json) ;
  // artiste.presse = citations rattachées (date desc)
  const rankSortie = new Map(active.sorties.map((s, i) => [s.id, i]))
  for (const { row, obj } of artistePairs) {
    obj.sorties = sortiePairs
      .filter((p) => p.obj._artisteId === row.id && active.sorties.includes(p.obj))
      .map((p) => p.obj.id)
      .sort((a, b) => (rankSortie.get(a) ?? 0) - (rankSortie.get(b) ?? 0))
    const presse = (presseByArtiste.get(row.id) ?? [])
      .sort((a, b) => cmpDateDescNullLast({ date: a._d }, { date: b._d }) || a.source.localeCompare(b.source, 'fr'))
      .map(({ quote, source }) => ({ quote, source }))
    if (presse.length) obj.presse = presse
  }
  // nettoyage du champ interne
  for (const { obj } of sortiePairs) delete obj._artisteId

  const files = {
    'data/config.json': config,
    'data/artistes.json': active.artistes,
    'data/sorties.json': active.sorties,
    'data/evenements.json': active.evenements,
    'data/news.json': active.news
  }
  const draftsOut = { _note: DRAFT_NOTE }
  for (const k of ['artistes', 'sorties', 'evenements', 'news']) if (drafts[k].length) draftsOut[k] = drafts[k]
  files['data/drafts.json'] = draftsOut
  return { files, errors }
}

// ---------- transport REST Notion (fetch natif, aucune dépendance) ----------

const NOTION_API = 'https://api.notion.com/v1'
const NOTION_VERSION = '2026-03-11' // dernière version ; l'endpoint est /v1/data_sources/{id}/query (underscores !)
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

async function notionPost(pathname, token, body, attempt = 0) {
  const res = await fetch(NOTION_API + pathname, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Notion-Version': NOTION_VERSION,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(body ?? {})
  })
  if (res.status === 429 && attempt < 5) {
    await sleep(1000 * 2 ** attempt) // backoff exponentiel sur le rate limit
    return notionPost(pathname, token, body, attempt + 1)
  }
  if (!res.ok) {
    const detail = await res.text().catch(() => '')
    throw new Error(`Notion API ${res.status} ${res.statusText} sur ${pathname} — ${detail.slice(0, 300)}`)
  }
  return res.json()
}

/** Toutes les lignes d'une base (pagination + délai 350 ms ≈ limite 3 req/s de Notion). */
export async function queryAllRows(dataSource, token) {
  const id = String(dataSource).replace(/^collection:\/\//, '')
  const rows = []
  let cursor = null
  do {
    if (cursor) await sleep(350)
    const res = await notionPost(`/data_sources/${id}/query`, token, {
      page_size: 100,
      result_type: 'page',
      ...(cursor ? { start_cursor: cursor } : {})
    })
    rows.push(...(res.results ?? []))
    cursor = res.has_more ? res.next_cursor : null
  } while (cursor)
  return rows
}

// ---------- orchestration ----------

export async function runSync({ token, check = false, out = console } = {}) {
  const map = JSON.parse(readFileSync(MAP_PATH, 'utf8'))
  if (!token) {
    out.error(
      "✗ NOTION_TOKEN manquant — créer l'intégration interne « website-sync » (lecture seule), la partager avec les 9 bases du CMS, puis définir NOTION_TOKEN (variable CI masquée, jamais commitée). Voir README « Modifier le contenu »."
    )
    return { ok: false, code: 1 }
  }
  const allRows = {}
  for (const [key, db] of Object.entries(map.databases)) {
    out.log(`→ ${key} (${db.data_source})`)
    allRows[key] = await queryAllRows(db.data_source, token)
    out.log(`  ${allRows[key].length} ligne(s)`)
  }
  const { files, errors } = buildFiles(allRows, map)
  if (errors.length) {
    for (const e of errors) out.error('✗ ' + e)
    out.error(`✗ ${errors.length} erreur(s) de validation — aucun fichier écrit, le build doit échouer.`)
    return { ok: false, code: 1, errors }
  }
  const changed = []
  for (const [rel, data] of Object.entries(files)) {
    const filePath = path.join(ROOT, rel)
    const content = JSON.stringify(data, null, 2) + '\n'
    const current = existsSync(filePath) ? readFileSync(filePath, 'utf8') : null
    if (current === content) continue
    changed.push(rel)
    if (!check) writeFileSync(filePath, content, 'utf8')
  }
  if (check) {
    if (changed.length) {
      out.error('✗ Dérive Notion → data/ : ' + changed.join(', '))
      return { ok: false, code: 1, changed }
    }
    out.log('✓ data/ est à jour avec Notion.')
    return { ok: true, code: 0 }
  }
  out.log(changed.length ? '✓ Écrits : ' + changed.join(', ') : '✓ Aucun changement (data/ déjà à jour).')
  return { ok: true, code: 0, changed }
}

const invokedAsScript = process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href
if (invokedAsScript) {
  const check = process.argv.includes('--check')
  runSync({ token: process.env.NOTION_TOKEN, check })
    .then((r) => {
      process.exitCode = r.code
    })
    .catch((e) => {
      console.error('✗', e?.message ?? e)
      process.exitCode = 1
    })
}
