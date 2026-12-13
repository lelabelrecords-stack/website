import { useState } from 'react'
import { usePageMeta, useJsonLd } from '../seo.js'
import { artistes, sorties, evenements, upcomingEvents, formatDate, byDateDesc } from '../data.js'
import ReleaseCard from '../components/ReleaseCard.jsx'
import Hero from '../components/ui/Hero.jsx'
import Lead from '../components/ui/Lead.jsx'
import Tab from '../components/ui/Tab.jsx'
import Label from '../components/ui/Label.jsx'
import Button from '../components/ui/Button.jsx'

function releasesOf(artist) {
  return sorties.filter((s) => artist.sorties.includes(s.id))
}

function concertsOf(artist) {
  return upcomingEvents(evenements).filter((e) =>
    e.title.toLowerCase().includes(artist.name.toLowerCase())
  )
}

export default function Catalogue() {
  usePageMeta('Catalogue — Le Label Records', 'Le catalogue du Le Label Records : artistes, singles, EP et LP de Montevideo, KØRROBOR et Teknotrokids, écoutables sur Bandcamp.')
  const [view, setView] = useState('artistes')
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

      <div className="tabs _row" role="tablist" aria-label="Mode d'affichage du catalogue">
        <Tab selected={view === 'artistes'} controls="catalogue-panel" onClick={() => setView('artistes')}>
          Vue par artiste
        </Tab>
        <Tab selected={view === 'date'} controls="catalogue-panel" onClick={() => setView('date')}>
          Vue chronologique
        </Tab>
      </div>

      {view === 'artistes' ? (
        <div id="catalogue-panel" role="tabpanel" aria-label="Vue par artiste">
          {artistes.map((a) => {
            const rel = releasesOf(a)
            const concerts = concertsOf(a)
            return (
              <section key={a.id} aria-labelledby={`artiste-${a.id}`} className="_row catalogue-artist">
                <h3 id={`artiste-${a.id}`}>{a.name}</h3>
                <p className="__row">
                  <Label>{a.genre}</Label>{' '}
                  <Label>{a.ville}</Label>
                </p>
                <p className="_row catalogue-bio">{a.bio}</p>
                {rel.length > 0 && (
                  <p className="__row textsize-small">
                    Sorties : {rel.map((r) => r.title).join(', ')}
                  </p>
                )}
                {concerts.length > 0 && (
                  <p className="__row textsize-small">
                    Prochaines dates : {concerts.map((c) => `${formatDate(c.date) || 'à venir'} — ${c.lieu}, ${c.ville}`).join(' · ')}
                  </p>
                )}
                <ul className="__row release-links">
                  {Object.entries(a.links).map(([key, url]) => (
                    <li key={key}>
                      <Button href={url} target="_blank" rel="noopener noreferrer">
                        {key === 'artiste' ? 'Page artiste' : key.charAt(0).toUpperCase() + key.slice(1)}
                      </Button>
                    </li>
                  ))}
                </ul>
                {rel.length > 0 && (
                  <ul className="_row release-mini-list">
                    {rel.map((r) => (
                      <li key={r.id} className="release-mini">
                        <a
                          className="hover-image release-mini-cover"
                          href={r.links?.bandcamp || r.links?.listen || r.links?.clip}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${r.artist} — ${r.title} : écouter`}
                        >
                          <span className="image-container is-product cover--red is-dithered">
                            <span className="image-label">{r.artist}</span>
                          </span>
                        </a>
                        <div className="release-mini-body">
                          <p className="release-title"><strong>{r.title}</strong> / {r.artist}</p>
                          <p className="textsize-small">
                            {r.type} — {formatDate(r.date) || 'à venir'}
                          </p>
                          {r.note && <p className="textsize-small">{r.note}</p>}
                          <ul className="release-links">
                            {(r.links?.preview || r.links?.listen) && (
                              <li><Button href={r.links.preview || r.links.listen} target="_blank" rel="noopener noreferrer">Écouter</Button></li>
                            )}
                            {r.links?.clip && (
                              <li><Button href={r.links.clip} target="_blank" rel="noopener noreferrer">Clip</Button></li>
                            )}
                            {r.links?.bandcamp && (
                              <li><Button href={r.links.bandcamp} target="_blank" rel="noopener noreferrer">Bandcamp</Button></li>
                            )}
                          </ul>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
                {a.presse && a.presse.length > 0 && (
                  <div className="flex-container _row presse">
                    {a.presse.map((p) => (
                      <blockquote className="col-50 col-100-sp" key={p.source}>
                        <p>« {p.quote} »</p>
                        <cite>— {p.source}</cite>
                      </blockquote>
                    ))}
                  </div>
                )}
              </section>
            )
          })}
        </div>
      ) : (
        <div className="flex-container _row" id="catalogue-panel" role="tabpanel" aria-label="Vue chronologique">
          {sorted.map((s) => (
            <ReleaseCard key={s.id} release={s} />
          ))}
        </div>
      )}
    </>
  )
}
