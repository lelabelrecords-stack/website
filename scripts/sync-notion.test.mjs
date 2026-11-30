/**
 * Tests unitaires du mapping Notion → data/*.json (scripts/sync-notion.mjs).
 * Lancés SANS token Notion : on teste les fonctions pures buildFiles() avec des
 * fixtures au format des réponses de l'API Notion.
 *   node --test scripts/sync-notion.test.mjs   (ou npm run test:sync)
 */
import test from 'node:test'
import assert from 'node:assert/strict'
import { buildFiles, isoDate, mapSortie, mapEvenement } from './sync-notion.mjs'

// ---------- helpers de fixtures (formes des propriétés API Notion) ----------
const title = (s) => ({ type: 'title', title: s ? [{ plain_text: s }] : [] })
const rich = (s) => ({ type: 'rich_text', rich_text: s ? [{ plain_text: s }] : [] })
const urlP = (v) => ({ type: 'url', url: v ?? null })
const emailP = (v) => ({ type: 'email', email: v ?? null })
const selP = (v) => ({ type: 'select', select: v ? { name: v } : null })
const dateP = (start, end = null) => ({ type: 'date', date: start ? { start, end, time_zone: null } : null })
const numP = (v) => ({ type: 'number', number: v ?? null })
const relP = (...ids) => ({ type: 'relation', relation: ids.map((id) => ({ id })), has_more: false })
const row = (id, properties) => ({ object: 'page', id, properties })

const MAP = {
  etat: { publie: 'Publié', masque: 'Masqué', brouillon: 'Brouillon' },
  databases: {}
}

const A_MONTEVIDEO = 'page-montevideo'
const A_KORROBOR = 'page-korrobor'
const A_UNSORT = 'page-unsort'

function fixtureRows() {
  return {
    config: [
      row('cfg1', {
        nom: title('Le Label Records'),
        baseline: rich('Label indépendant — Nîmes, France'),
        description: rich('𝖫𝖊 𝖑𝖺𝖻𝖾𝖑…'),
        email: emailP('lelabel@le-label.org'),
        email_demos: emailP('lelabel@le-label.org'),
        adresse: rich('8 rue Nationale, 30000 Nîmes, France'),
        design_system_url: urlP('https://lelabelrecords-stack.github.io/website/'),
        radio_nom: rich('Le Label²'),
        radio_tagline: rich('Une heure, les morceaux qui le définissent.')
      })
    ],
    social: [
      row('soc1', { nom: title('Instagram'), lien: urlP('https://www.instagram.com/le.label/') }),
      row('soc2', { nom: title('bandcamp'), lien: urlP('https://lelabelrecords.bandcamp.com/') })
    ],
    radio_slots: [
      row('slot2', { label: title('Raje Radio'), detail: rich('mardi 20h'), lien: urlP('https://raje.fr/') }),
      row('slot1', { label: title('Rayvox'), detail: rich('un lundi par mois, 20h'), lien: urlP('https://www.rayvox.org/') })
    ],
    radio_episodes: [
      row('ep2', { label: title('Sounds of Subterrania'), n: numP(2), place: rich('Hambourg'), lien: urlP('https://www.rayvox.org/') }),
      row('ep1', { label: title('PNKSLM'), n: numP(1), place: rich('Stockholm'), lien: urlP('https://www.rayvox.org/') })
    ],
    artistes: [
      row(A_MONTEVIDEO, {
        nom: title('Montevideo'), slug: rich('montevideo'), genre: rich('Post-punk'), ville: rich('Nîmes'),
        bio: rich('Post-punk moderne.'), lien_artiste: urlP('https://lnk.fanbazz.com/montevideo'),
        lien_clip: urlP('https://www.youtube.com/watch?v=x'), lien_bandcamp: urlP('https://lelabelrecords.bandcamp.com/'),
        État: selP('Publié')
      }),
      row(A_KORROBOR, {
        nom: title('KØRROBOR'), slug: rich('k0rrobor'), genre: rich('Power trio instrumental'), ville: rich('Nîmes'),
        bio: rich('Trio instrumental.'), lien_bandcamp: urlP('https://korrobor.bandcamp.com'),
        État: selP('Masqué')
      }),
      row(A_UNSORT, {
        nom: title('Unsort'), slug: rich('unsort'), genre: rich('Rock'), ville: rich('Nîmes'),
        bio: rich('Brouillon.'), État: selP('Brouillon')
      })
    ],
    presse: [
      row('pr1', { citation: title('« Lean and lairy »'), source: rich('AnalogueTrash (UK)'), artiste: relP(A_MONTEVIDEO), lien: urlP(null), date: dateP('2026-08-01') }),
      row('pr2', { citation: title('« Un post-punk moderne »'), source: rich('We Love That Sound (DE)'), artiste: relP(A_MONTEVIDEO), date: dateP('2026-09-01') })
    ],
    sorties: [
      row('so1', {
        titre: title('Vision'), slug: rich('vision'), artiste: relP(A_MONTEVIDEO), date: dateP('2026-10-16T00:00:00.000+00:00'),
        type: selP('EP'), note: rich('EP « Vision ».'), cover: selP('black'),
        lien_listen: urlP('https://share.bridge.audio/x'), lien_bandcamp: urlP('https://lelabelrecords.bandcamp.com/'),
        État: selP('Publié')
      }),
      row('so2', {
        titre: title('Brawn'), slug: rich('brawn'), artiste: relP(A_MONTEVIDEO), date: dateP('2026-09-26'),
        type: selP('Single'), note: rich('Extrait.'), cover: selP('red'),
        lien_clip: urlP('https://www.youtube.com/watch?v=x'), lien_bandcamp: urlP('https://lelabelrecords.bandcamp.com/'),
        État: selP('Publié')
      }),
      row('so3', {
        titre: title('EP1'), slug: rich('k0rrobor-ep1'), artiste: relP(A_KORROBOR), date: dateP('2026-12-18'),
        type: selP('EP — 7 titres'), cover: selP('red'), lien_bandcamp: urlP('https://korrobor.bandcamp.com'),
        État: selP('Publié')
      }),
      row('so4', {
        titre: title('Un cœur gravé'), slug: rich('unsort-ep'), artiste: relP(A_UNSORT), date: dateP('2027-01-15'),
        type: selP('EP'), cover: selP('red'), lien_bandcamp: urlP('https://lelabelrecords.bandcamp.com/'),
        État: selP('Brouillon')
      })
    ],
    evenements: [
      row('ev1', {
        titre: title('Montevideo'), date: dateP('2026-10-30'), lieu: rich('Supersonic'), ville: rich('Paris'),
        type: selP('concert'), lien: urlP(null), État: selP('Publié')
      }),
      row('ev2', {
        titre: title('Belles Journées 2027'), date: dateP('2027-06-02', '2027-06-06'), lieu: rich('Nîmes'), ville: rich('Nîmes'),
        type: selP('festival'), lien_label: rich('Programme'), État: selP('Publié')
      }),
      row('ev3', {
        titre: title('Unsort — Release'), date: dateP('2027-01-15'), lieu: rich('Bar du Midi'), ville: rich('Nîmes'),
        type: selP('release'), État: selP('Brouillon')
      })
    ],
    news: [
      row('n1', { titre: title('EP « Vision » sorti'), date: dateP('2026-10-16'), texte: rich('Disponible.'), lien: urlP('https://lelabelrecords.bandcamp.com/'), État: selP('Publié') }),
      row('n2', { titre: title('Le Label² #3'), date: dateP(null), texte: rich('Épisode #3.'), lien: urlP(null), État: selP('Publié') }),
      row('n3', { titre: title('Unsort EP'), date: dateP('2027-01-15'), texte: rich('Co-production.'), lien: urlP(null), État: selP('Brouillon') })
    ]
  }
}

// ---------- tests ----------

test('isoDate: accepte dates et datetimes, refuse le invalide', () => {
  const errors = []
  assert.equal(isoDate('2026-10-30', 'c', 'date', errors), '2026-10-30')
  assert.equal(isoDate('2026-10-30T19:00:00.000+02:00', 'c', 'date', errors), '2026-10-30')
  assert.equal(isoDate(null, 'c', 'date', errors), null)
  assert.equal(isoDate('2026-13-40', 'c', 'date', errors), null)
  assert.equal(errors.length, 1)
})

test('buildFiles: mapping complet, États, relations, dateEnd, tri déterministe', () => {
  const { files, errors } = buildFiles(fixtureRows(), MAP)
  assert.deepEqual(errors, [])

  // config
  const cfg = files['data/config.json']
  assert.equal(cfg.label_name, 'Le Label Records')
  assert.equal(cfg.demo_submission_email, 'lelabel@le-label.org')
  assert.deepEqual(cfg.social, {
    instagram: 'https://www.instagram.com/le.label/',
    bandcamp: 'https://lelabelrecords.bandcamp.com/'
  })
  assert.deepEqual(cfg.radio.slots.map((s) => s.label), ['Raje Radio', 'Rayvox']) // tri alpha
  assert.deepEqual(cfg.radio.episodes.map((e) => e.n), [1, 2]) // tri par n

  // artistes : Masqué → hidden, Brouillon → drafts ; sorties/presse rattachées
  const artistes = files['data/artistes.json']
  assert.deepEqual(artistes.map((a) => a.id), ['k0rrobor', 'montevideo']) // tri nom fr
  const korrobor = artistes.find((a) => a.id === 'k0rrobor')
  assert.equal(korrobor.hidden, true)
  assert.deepEqual(korrobor.sorties, ['k0rrobor-ep1'])
  const montevideo = artistes.find((a) => a.id === 'montevideo')
  assert.equal(montevideo.hidden, undefined)
  assert.deepEqual(montevideo.sorties, ['brawn', 'vision']) // tri date asc
  assert.deepEqual(montevideo.presse.map((p) => p.source), ['We Love That Sound (DE)', 'AnalogueTrash (UK)']) // tri date desc
  assert.deepEqual(montevideo.links, {
    artiste: 'https://lnk.fanbazz.com/montevideo',
    clip: 'https://www.youtube.com/watch?v=x',
    bandcamp: 'https://lelabelrecords.bandcamp.com/'
  })

  // sorties : relation → nom d'artiste, date datetime tronquée, champ interne retiré
  const sorties = files['data/sorties.json']
  assert.deepEqual(sorties.map((s) => s.id), ['brawn', 'vision', 'k0rrobor-ep1'])
  assert.equal(sorties.find((s) => s.id === 'vision').artist, 'Montevideo')
  assert.equal(sorties.find((s) => s.id === 'vision').date, '2026-10-16')
  assert.ok(!('_artisteId' in sorties[0]))

  // événements : dateEnd, linkLabel, link null, type conservé
  const evs = files['data/evenements.json']
  const fest = evs.find((e) => e.type === 'festival')
  assert.equal(fest.dateEnd, '2027-06-06')
  assert.equal(fest.linkLabel, 'Programme')
  assert.equal(evs.find((e) => e.type === 'concert').link, null)

  // news : tri date desc, null en dernier
  const news = files['data/news.json']
  assert.deepEqual(news.map((n) => n.title), ['EP « Vision » sorti', 'Le Label² #3'])

  // drafts : brouillons non embarqués
  const drafts = files['data/drafts.json']
  assert.ok(drafts._note.includes('Brouillons'))
  assert.deepEqual(drafts.artistes.map((a) => a.id), ['unsort'])
  assert.deepEqual(drafts.sorties.map((s) => s.id), ['unsort-ep'])
  assert.equal(drafts.evenements.length, 1)
  assert.equal(drafts.news.length, 1)
  assert.equal(drafts.artistes[0].hidden, undefined)
})

test('buildFiles: déterministe (deux appels → JSON identique)', () => {
  const a = buildFiles(fixtureRows(), MAP)
  const b = buildFiles(fixtureRows(), MAP)
  for (const key of Object.keys(a.files)) {
    assert.equal(JSON.stringify(a.files[key]), JSON.stringify(b.files[key]), key)
  }
})

test('validation: slug invalide, date invalide, URL invalide, type inconnu, relation inconnue, doublon', () => {
  const rows = fixtureRows()
  rows.sorties[0] = row('bad1', {
    titre: title('Bad'), slug: rich('Bad Slug!'), artiste: relP('inconnu'), date: dateP('30/10/2026'),
    type: selP('Single'), cover: selP('blue'), lien_bandcamp: urlP('pas-une-url'),
    lien_listen: urlP('https://ok.example/x'), État: selP('Publié')
  })
  rows.sorties.push(row('bad2', { // doublon du slug « brawn »
    titre: title('Brawn bis'), slug: rich('brawn'), artiste: relP(A_MONTEVIDEO), date: dateP('2026-11-01'),
    type: selP('Single'), cover: selP('red'), lien_bandcamp: urlP('https://x.example/'), État: selP('Publié')
  }))
  rows.evenements[0] = row('bad3', {
    titre: title('Bad event'), date: dateP('2026-10-30'), lieu: rich('X'), ville: rich('Y'),
    type: selP('teuf'), État: selP('Publié')
  })
  const { errors } = buildFiles(rows, MAP)
  const joined = errors.join('\n')
  assert.match(joined, /slug invalide « Bad Slug! »/)
  assert.match(joined, /artiste inconnu/)
  assert.match(joined, /date invalide « 30\/10\/2026 »/)
  assert.match(joined, /cover.*red\|black/)
  assert.match(joined, /lien_bandcamp.*pas-une-url/)
  assert.match(joined, /slug dupliqué « brawn »/)
  assert.match(joined, /type « teuf » hors concert\|festival\|release\|tournee/)
  assert.ok(errors.length >= 7, `attendu ≥ 7 erreurs, reçu ${errors.length}`)
})

test('validation: champs requis manquants (config vide, artiste sans nom, sortie sans lien)', () => {
  const rows = fixtureRows()
  rows.config = [row('cfg', { nom: title('') })]
  rows.artistes = [row('a1', { nom: title(''), slug: rich(''), État: selP('Publié') })]
  rows.sorties = [row('s1', { titre: title('X'), slug: rich('x'), artiste: relP('a1'), type: selP('EP'), cover: selP('red'), État: selP('Publié') })]
  const { errors } = buildFiles(rows, MAP)
  const joined = errors.join('\n')
  assert.match(joined, /Config: « baseline » requis/)
  assert.match(joined, /Artistes.*« nom » requis/)
  assert.match(joined, /slug invalide «\s*»/)
  assert.match(joined, /au moins un lien requis/)
})

test('mapSortie / mapEvenement: unités isolées', () => {
  const errors = []
  const artisteById = new Map([['a1', { id: 'a1', name: 'Montevideo' }]])
  const s = mapSortie(row('s', {
    titre: title('Brawn'), slug: rich('brawn'), artiste: relP('a1'), date: dateP('2026-09-26'),
    type: selP('Single'), cover: selP('red'), lien_bandcamp: urlP('https://b.example/')
  }), artisteById, errors)
  assert.equal(s.artist, 'Montevideo')
  assert.deepEqual(s.links, { bandcamp: 'https://b.example/' })
  assert.deepEqual(errors, [])

  const e = mapEvenement(row('e', {
    titre: title('Release'), date: dateP('2026-12-18', '2026-12-18'), lieu: rich('Paloma'), ville: rich('Nîmes'),
    type: selP('release')
  }), errors)
  assert.equal(e.dateEnd, undefined) // fin == début → omis
  assert.equal(e.link, null)
  assert.deepEqual(errors, [])
})
