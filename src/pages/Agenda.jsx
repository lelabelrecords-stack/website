import { useState } from 'react'
import { usePageMeta, useJsonLd } from '../seo.js'
import { news, evenements, artistes, covers, formatDate, upcomingEvents, pastEvents, eventLinkLabel, byDateDesc } from '../data.js'
import Hero from '../components/ui/Hero.jsx'
import Lead from '../components/ui/Lead.jsx'
import Tab from '../components/ui/Tab.jsx'
import Label from '../components/ui/Label.jsx'
import Button from '../components/ui/Button.jsx'
import Cover from '../components/ui/Cover.jsx'

const isRadioItem = (n) =>
  /label\u00b2|\u00e9pisode|radio/i.test(`${n.title} ${n.text}`) || /rayvox|raje|radioalliance/i.test(n.link || '')


// artiste mentionné dans le titre -> son visuel (sinon pochette tramée avec le titre)
const artistOf = (item) =>
  artistes.find((a) => (item.title || '').toLowerCase().includes(a.name.toLowerCase()))


// actu liée à un épisode radio « Le Label² #N » -> sa cover
const radioCoverOf = (item) => {
  const m = `${item.title || ''} ${item.text || ''}`.match(/label²\s*#?\s*(\d+)/i)
  return m ? covers[`radio:${m[1]}`] || null : null
}

const FILTERS = [
  { id: 'tous', label: 'Tous' },
  { id: 'concerts', label: 'Concerts' },
  { id: 'actus', label: 'Sorties & actus' },
  { id: 'radio', label: 'Radio' }
]

export default function Agenda() {
  usePageMeta('Agenda & Actus — Le Label Records', 'Concerts, festivals, sorties et actualités du Le Label Records à Nîmes et en Occitanie, par date.', '/agenda')
  const [filter, setFilter] = useState('tous')

  const upcoming = upcomingEvents(evenements)
  const past = pastEvents(evenements)
  useJsonLd({
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Agenda du Le Label Records',
    // schema.org Event exige startDate : on n'émet en JSON-LD que les événements datés
    // (les "à venir" sans date restent affichés sur la page, mais hors données structurées)
    itemListElement: upcoming.filter((e) => e.date).map((e, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'Event',
        name: e.title,
        startDate: e.date,
        endDate: e.dateEnd || undefined,
        location: { '@type': 'Place', name: e.lieu, address: { '@type': 'PostalAddress', addressLocality: e.ville, addressCountry: 'FR' } },
        organizer: { '@type': 'MusicGroup', name: 'Le Label Records', url: 'https://le-label.org' },
        url: e.link || 'https://le-label.org/agenda'
      }
    }))
  })

  const feed = [
    ...[...news].sort(byDateDesc).map((n) => ({ kind: 'news', date: n.date, item: n })),
    ...upcoming.map((e) => ({ kind: 'event', date: e.date, item: e }))
  ].sort((a, b) => {
    if (!a.date && !b.date) return 0
    if (!a.date) return 1
    if (!b.date) return -1
    return b.date.localeCompare(a.date)
  })

  const filtered = feed.filter((f) => {
    if (filter === 'tous') return true
    if (filter === 'concerts') return f.kind === 'event'
    if (filter === 'radio') return f.kind === 'news' && isRadioItem(f.item)
    return f.kind === 'news' && !isRadioItem(f.item)
  })

  const renderItem = ({ kind, date, item }) => {
    const artist = artistOf(item)
    return (
      <li className="agenda-card" key={`${kind}-${item.title}-${date || 'tba'}`}>
        <article className="agenda-card-inner">
          <header className="agenda-card-header">
            <p className="agenda-card-meta">
              {formatDate(date) || 'À venir'} — <Label>{kind === 'news' ? 'Actu' : item.type}</Label>
            </p>
            <h3 className="agenda-card-title">{item.title}</h3>
          </header>
          <footer className="agenda-card-footer">
            <p className="agenda-card-desc textsize-small">
              {kind === 'news' ? item.text : `${item.lieu}, ${item.ville}`}
            </p>
            {item.link && (
              <p className="agenda-card-link">
                <Button
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={kind === 'news'
                    ? `Lire l'actu « ${item.title} » (s'ouvre dans un nouvel onglet)`
                    : `${eventLinkLabel(item)} — ${item.title} (s'ouvre dans un nouvel onglet)`}
                >
                  {kind === 'news' ? `Lire l'actu « ${item.title} »` : eventLinkLabel(item)}
                </Button>
              </p>
            )}
            <Cover label={artist ? artist.name : item.title} image={(artist ? covers[`artist:${artist.id}`] : null) || radioCoverOf(item)} />
          </footer>
        </article>
      </li>
    )
  }

  return (
    <>
      <Hero compact title="Agenda & Actus" />
      <Lead className="_row">Dates de concerts, sorties à venir et vie du label, par ordre chronologique.</Lead>

      <div className="tabs _row" role="tablist" aria-label="Filtrer l'agenda">
        {FILTERS.map((f) => (
          <Tab key={f.id} selected={filter === f.id} controls="agenda-feed" onClick={() => setFilter(f.id)}>
            {f.label}
          </Tab>
        ))}
      </div>
      {/* h2 masqué pour l'ordre des titres (H1 → H2 → H3 des items) ; pas de role="tabpanel" sur le <ul> (role interdit, casse la sémantique de liste) */}
      <h2 className="visually-hidden">À venir</h2>
      <ul className="agenda-grid _row" id="agenda-feed" role="list">
        {filtered.map(renderItem)}
      </ul>

      {past.length > 0 && (
        <>
          <h2 className="_row">Passés</h2>
          <ul className="agenda-grid agenda-grid--past _row" role="list">
            {past.map((e) => (
              <li className="agenda-card agenda-card--mini" key={`past-${e.title}-${e.date || 'tba'}`}>
                <article className="agenda-card-inner">
                  <header className="agenda-card-header">
                    <p className="agenda-card-meta">{formatDate(e.date)} — <Label>{e.type}</Label></p>
                    <h3 className="agenda-card-title">{e.title}</h3>
                    <p className="agenda-card-desc textsize-small">{e.lieu}, {e.ville}</p>
                  </header>
                </article>
              </li>
            ))}
          </ul>
        </>
      )}
    </>
  )
}
