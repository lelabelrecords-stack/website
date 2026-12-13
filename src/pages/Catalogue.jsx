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
      <Hero title="Catalogue" />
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
              <section key={a.id} aria-labelledby={`artiste-${a.id}`} className="_row">
                <div className="flex-container _row">
                  <div className="col-33 col-50-tablet col-100-sp">
                    <h3 id={`artiste-${a.id}`}>{a.name}</h3>
                    <p className="__row">
                      <Label>{a.genre}</Label>{' '}
                      <Label>{a.ville}</Label>
                    </p>
                  </div>
                  <div className="col-66 col-50-tablet col-100-sp">
                    <p>{a.bio}</p>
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
                  </div>
                </div>
                {rel.length > 0 && (
                  <div className="flex-container _row">
                    {rel.map((r) => <ReleaseCard key={r.id} release={r} cols="col-50 col-100-sp" />)}
                  </div>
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
