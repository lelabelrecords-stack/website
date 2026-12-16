import { Link, Navigate, useParams } from 'react-router-dom'
import { artistes, sorties, byDateDesc, covers } from '../data.js'
import { usePageMeta, useJsonLd } from '../seo.js'
import Hero from '../components/ui/Hero.jsx'
import ReleaseCard from '../components/ReleaseCard.jsx'
import Cover from '../components/ui/Cover.jsx'

// Page artiste = structure "single" de blimp.gr/themusic, mais avec notre identité :
// - hero : méta label + h1 géant capitales + visuel carré à droite
// - "Artist Info" : rangée de méta (artist / genre / ville) avec petits labels minuscules
// - longue bio
// - sorties de l'artiste
// - « Autres artistes » (section "relative" de blimp) en gros display
export default function Artiste() {
  const { id } = useParams()
  const artiste = artistes.find((a) => a.id === id)
  const others = artistes.filter((a) => a.id !== id)
  const artistSorties = artiste
    ? sorties.filter((s) => s.artist === artiste.name).sort(byDateDesc)
    : []

  usePageMeta(
    artiste ? `${artiste.name} — Le Label Records` : 'Artiste — Le Label Records',
    artiste
      ? `${artiste.name} (${artiste.genre}, ${artiste.ville}) — bio, sorties et écoutes sur Le Label Records.`
      : 'Artistes du Le Label Records.',
    `/artiste/${id}`
  )
  useJsonLd({
    '@context': 'https://schema.org',
    '@type': 'MusicGroup',
    name: artiste?.name || 'Le Label Records',
    genre: artiste?.genre,
    url: `https://le-label.org/artiste/${id}`,
    ...(artiste?.links?.bandcamp ? { sameAs: [artiste.links.bandcamp] } : {})
  })

  if (!artiste) return <Navigate to="/catalogue" replace />

  const links = Object.entries(artiste.links || {})

  return (
    <>
      {/* Hero façon single blimp : méta + titre géant à gauche, pochette carrée à droite */}
      <section className="artist-hero">
        <div className="artist-hero-text">
          <p className="artist-hero-meta">Le Label Records</p>
          <Hero compact title={artiste.name} />
        </div>
        <div className="artist-hero-cover">
          <Cover label={artiste.name} dithered image={covers[`artist:${artiste.id}`] || (artistSorties.length ? covers[artistSorties[0].id] || null : null)} />
        </div>
      </section>

      <section className="_row" aria-labelledby="artist-info">
        <h2 id="artist-info" className="artist-info-title">Artist Info</h2>
        <dl className="artist-meta">
          <div>
            <dt>artist</dt>
            <dd>{artiste.name}</dd>
          </div>
          <div>
            <dt>genre</dt>
            <dd>{artiste.genre}</dd>
          </div>
          <div>
            <dt>ville</dt>
            <dd>{artiste.ville}</dd>
          </div>
          {links.length > 0 && (
            <div>
              <dt>écouter</dt>
              <dd>
                {links.map(([key, url]) => (
                  <span key={key}>
                    <a href={url} target="_blank" rel="noopener noreferrer">
                      {key === 'clip' ? 'Clip' : key.charAt(0).toUpperCase() + key.slice(1)}
                    </a>
                    <br />
                  </span>
                ))}
              </dd>
            </div>
          )}
        </dl>
      </section>

      <section className="_row" aria-labelledby={`bio-${artiste.id}`}>
        <h2 id={`bio-${artiste.id}`}>Bio</h2>
        <p className="__row textsize-regular-lh-small artist-bio">{artiste.bio}</p>
      </section>

      {artistSorties.length > 0 && (
        <section className="_row" aria-labelledby={`sorties-${artiste.id}`}>
          <h2 id={`sorties-${artiste.id}`}>Sorties</h2>
          <div className="flex-container _row">
            {artistSorties.map((s) => (
              <ReleaseCard key={s.id} release={s} cols="col-33 col-50-sp" />
            ))}
          </div>
        </section>
      )}

      {/* Section « relative » façon blimp : gros titre display + liens autres artistes */}
      <section className="_row artist-related" aria-labelledby="artist-related">
        <h2 id="artist-related" className="artist-related-title">Autres<br />artistes</h2>
        <ul role="list">
          {others.map((a) => (
            <li key={a.id}>
              <Link to={`/artiste/${a.id}`} className="artist-related-link">{a.name} →</Link>
            </li>
          ))}
        </ul>
      </section>

      <p className="_row"><Link className="button" to="/catalogue">← Tous les artistes</Link></p>
    </>
  )
}
