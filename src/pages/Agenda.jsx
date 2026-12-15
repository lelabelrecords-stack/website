import { useState } from 'react'
import { usePageMeta, useJsonLd } from '../seo.js'
import { news, evenements, formatDate, upcomingEvents, pastEvents, eventLinkLabel, byDateDesc } from '../data.js'
import Hero from '../components/ui/Hero.jsx'
import Lead from '../components/ui/Lead.jsx'
import Tab from '../components/ui/Tab.jsx'
import Label from '../components/ui/Label.jsx'
import ListItem from '../components/ui/ListItem.jsx'
import Button from '../components/ui/Button.jsx'

const isRadioItem = (n) =>
  /label\u00b2|\u00e9pisode|radio/i.test(`${n.title} ${n.text}`) || /rayvox|raje|radioalliance/i.test(n.link || '')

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

  const renderItem = ({ kind, date, item }) => (
    <ListItem className="col-33 col-100-sp" key={`${kind}-${item.title}-${date || 'tba'}`}>
      <p className="list-date">
        {formatDate(date) || 'À venir'} — <Label>{kind === 'news' ? 'Actu' : item.type}</Label>{' '}
        {item.link && (
          <Button href={item.link} target="_blank" rel="noopener noreferrer">
            {kind === 'news' ? `Lire l'actu « ${item.title} »` : eventLinkLabel(item)}
          </Button>
        )}
      </p>
      <h3 className="__row">{item.title}</h3>
      <p className="__row textsize-regular-lh-small">
        {kind === 'news' ? item.text : `${item.lieu}, ${item.ville}`}
      </p>
    </ListItem>
  )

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
      <ul className="flex-container _row feed-list" id="agenda-feed">
        {filtered.map(renderItem)}
      </ul>

      {past.length > 0 && (
        <>
          <h2 className="_row">Passés</h2>
          <ul className="flex-container _row">
            {past.map((e) => (
              <ListItem className="col-33 col-100-sp" key={`past-${e.title}-${e.date || 'tba'}`}>
                <p className="list-date">{formatDate(e.date)}</p>
                <h3 className="__row">{e.title}</h3>
                <p className="__row textsize-regular-lh-small">{e.lieu}, {e.ville} — <Label>{e.type}</Label></p>
              </ListItem>
            ))}
          </ul>
        </>
      )}
    </>
  )
}
