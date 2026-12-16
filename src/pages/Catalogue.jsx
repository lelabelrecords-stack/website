import { usePageMeta, useJsonLd } from '../seo.js'
import { artistes, sorties, byDateDesc } from '../data.js'
import { Link } from 'react-router-dom'
import ReleaseCard from '../components/ReleaseCard.jsx'
import Hero from '../components/ui/Hero.jsx'
import Lead from '../components/ui/Lead.jsx'

export default function Catalogue() {
  usePageMeta('Catalogue — Le Label Records', 'Le catalogue du Le Label Records : artistes, singles, EP et LP de Montevideo, KØRROBOR et Teknotrokids, écoutables sur Bandcamp.', '/catalogue')
  const sorted = [...sorties].sort(byDateDesc)

  useJsonLd({
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Catalogue du Le Label Records',
    itemListElement: sorted.map((s, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': s.type === 'Single' ? 'MusicRecording' : 'MusicAlbum',
        name: s.title,
        byArtist: { '@type': 'MusicGroup', name: s.artist },
        datePublished: s.date || undefined,
        url: s.links?.bandcamp || 'https://le-label.org/catalogue'
      }
    }))
  })

  return (
    <>
      <Hero compact title="Catalogue" />
      <Lead className="_row">Artistes et sorties du label, aussi sur Bandcamp.</Lead>

      <section aria-labelledby="catalogue-artistes" className="_row">
        <h2 id="catalogue-artistes">Artistes</h2>
        <ul className="flex-container _row artist-links" role="list">
          {artistes.map((a) => (
            <li key={a.id} className="col-33 col-100-sp">
              <Link className="button artist-link" to={`/artiste/${a.id}`}>{a.name}</Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="catalogue-sorties" className="_row">
        <h2 id="catalogue-sorties">Sorties</h2>
        <div className="flex-container _row">
          {sorted.map((s) => (
            <ReleaseCard key={s.id} release={s} cols="col-33 col-50-sp" />
          ))}
        </div>
      </section>
    </>
  )
}
