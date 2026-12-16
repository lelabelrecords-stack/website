// Génère public/sitemap.xml à partir des données synchronisées (data/*.json)
// → lastmod réel par page, à resoumettre dans Google Search Console après chaque deploy.
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const read = (f) => JSON.parse(readFileSync(join(root, 'data', f), 'utf-8'))
const items = (d) => (Array.isArray(d) ? d : d.items || Object.values(d).flat?.() || [])
// lastmod = dernière date PASSÉE des contenus (jamais une date future d'événement/sortie)
const maxDate = (today, ...lists) =>
  lists.flat().map((i) => i?.date).filter((d) => d && d <= today).sort().at(-1) || today

const today = new Date().toISOString().slice(0, 10)
const sorties = items(read('sorties.json'))
const news = items(read('news.json'))
const evenements = items(read('evenements.json'))
const config = read('config.json')
const episodes = config.radio?.episodes || [] // les épisodes n'ont pas de champ date → fallback sur today
const artistes = items(read('artistes.json'))

const urls = [
  { loc: '/', lastmod: today, changefreq: 'weekly', priority: '1.0' },
  { loc: '/catalogue', lastmod: maxDate(today, sorties), changefreq: 'weekly', priority: '0.9' },
  { loc: '/agenda', lastmod: maxDate(today, news, evenements), changefreq: 'weekly', priority: '0.9' },
  { loc: '/radio', lastmod: maxDate(today, episodes), changefreq: 'monthly', priority: '0.7' },
  { loc: '/le-label/demo', lastmod: today, changefreq: 'monthly', priority: '0.5' },
  { loc: '/le-label', lastmod: today, changefreq: 'monthly', priority: '0.6' },
  { loc: '/presse', lastmod: today, changefreq: 'monthly', priority: '0.6' },
  { loc: '/mentions-legales', lastmod: today, changefreq: 'yearly', priority: '0.3' },
  // une page par artiste
  ...artistes.map((a) => ({
    loc: `/artiste/${a.id}`,
    lastmod: maxDate(today, sorties.filter((s) => s.artist === a.name)),
    changefreq: 'monthly',
    priority: '0.8'
  }))
]

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url><loc>https://le-label.org${u.loc}</loc><lastmod>${u.lastmod}</lastmod><changefreq>${u.changefreq}</changefreq><priority>${u.priority}</priority></url>`
  )
  .join('\n')}
</urlset>
`

writeFileSync(join(root, 'public', 'sitemap.xml'), xml)
console.log('sitemap.xml régénéré :', urls.map((u) => `${u.loc} (${u.lastmod})`).join(', '))
