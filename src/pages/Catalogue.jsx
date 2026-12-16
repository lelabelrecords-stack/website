import { Link } from 'react-router-dom'
import { usePageMeta, useJsonLd } from '../seo.js'
import { artistes, sorties, byDateDesc } from '../data.js'
import Hero from '../components/ui/Hero.jsx'
import Lead from '../components/ui/Lead.jsx'
import ReleaseCard from '../components/ReleaseCard.jsx'
import Cover from '../components/ui/Cover.jsx'

// Page ARTISTS : grille de cartes artiste façon blimp.gr (titre géant en haut,
// méta genre + visuel carré en dessous), chaque carte mène à /artiste/:id.
// + la liste des sorties du label en dessous.
export default function Catalogue() {
  usePageMeta('Artistes — Le Label Records', 'Les artistes du Le Label Records : Montevideo, KØRROBOR et Teknotrokids — bios, sorties et écoutes sur Bandcamp.', '/catalogue')
  const sorted = [...sorties].sort(byDateDesc)

  useJsonLd({
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Artistes du Le Label Records',
    itemListElement: artistes.map((a, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'MusicGroup',
        name: a.name,
        genre: a.genre,
        url: `https://le-label.org/artiste/${a.id}`
      }
    }))
  })

  return (
    <>
      <Hero compact title="Artistes" />
      <Lead className="_row">Les artistes du label, aussi sur Bandcamp.</Lead>

      <ul className="artist-grid" role="list">
        {artistes.map((a) => (
          <li key={a.id}>
            <Link to={`/artiste/${a.id}`} className="artist-card">
              <header className="artist-card-header">
                <h2 className="artist-card-title">{a.name}</h2>
              </header>
              <footer className="artist-card-footer">
                <span className="artist-card-genre">{a.genre}</span>
                <Cover label={a.name} dithered />
              </footer>
            </Link>
          </li>
        ))}
      </ul>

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
