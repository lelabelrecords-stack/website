import { Link, Navigate, useParams } from 'react-router-dom'
import { artistes, sorties, byDateDesc } from '../data.js'
import { usePageMeta, useJsonLd } from '../seo.js'
import Hero from '../components/ui/Hero.jsx'
import Lead from '../components/ui/Lead.jsx'
import ReleaseCard from '../components/ReleaseCard.jsx'

// Page artiste (1 artiste = 1 page), inspirée de blimp.gr/themusic :
// grand nom en hero, grille de méta (genre / ville / écouter), longue bio, sorties de l'artiste.
// Mais avec notre identité : rouge #DB0000 sur blanc, capitales 900, 0 arrondi.
export default function Artiste() {
  const { id } = useParams()
  const artiste = artistes.find((a) => a.id === id)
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
      <Hero compact title={artiste.name} />
      <Lead className="_row">{artiste.genre} — {artiste.ville}</Lead>

      <section className="_row" aria-label="Infos artiste">
        <h2>Infos</h2>
        <dl className="artist-meta">
          <div>
            <dt>Genre</dt>
            <dd>{artiste.genre}</dd>
          </div>
          <div>
            <dt>Ville</dt>
            <dd>{artiste.ville}</dd>
          </div>
          {links.length > 0 && (
            <div>
              <dt>Écouter</dt>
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

      <p className="_row"><Link className="button" to="/catalogue">← Tout le catalogue</Link></p>
    </>
  )
}
