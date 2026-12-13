import { useState } from 'react'
import { config, artistes, news, sorties, evenements, formatDate, upcomingEvents, eventLinkLabel } from '../data.js'
import ReleaseCard from '../components/ReleaseCard.jsx'
import AudioPlayer from '../components/AudioPlayer.jsx'
import Hero from '../components/ui/Hero.jsx'
import Marquee from '../components/ui/Marquee.jsx'
import Cover from '../components/ui/Cover.jsx'
import Logo from '../components/ui/Logo.jsx'
import Tab from '../components/ui/Tab.jsx'
import Label from '../components/ui/Label.jsx'
import Button from '../components/ui/Button.jsx'
import ListItem from '../components/ui/ListItem.jsx'

const isRadioItem = (n) =>
  /label\u00b2|\u00e9pisode|radio/i.test(`${n.title} ${n.text}`) || /rayvox|raje|radioalliance/i.test(n.link || '')

const FILTERS = [
  { id: 'tous', label: 'Tous' },
  { id: 'concerts', label: 'Concerts' },
  { id: 'actus', label: 'Sorties & actus' },
  { id: 'radio', label: 'Radio' }
]

export default function Home() {
  const [filter, setFilter] = useState('tous')

  // Fil d'actus fusionné : news + prochains événements, chrono décroissant
  const feed = [
    ...news.map((n) => ({ kind: 'news', date: n.date, item: n })),
    ...upcomingEvents(evenements).map((e) => ({ kind: 'event', date: e.date, item: e }))
  ].map((f) => ({
    ...f,
    cta: !f.item.link
      ? null
      : {
          href: f.item.link,
          label: f.kind === 'news'
            ? `Lire l'actu \u00ab ${f.item.title} \u00bb`
            : eventLinkLabel(f.item)
        }
  })).sort((a, b) => {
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

  const marqueeText = [
    ...artistes.map((a) => a.name),
    ...[...sorties].sort((a, b) => (b.date || '').localeCompare(a.date || '')).map((sr) => `${sr.artist} — ${sr.title}`)
  ].join(' · ')

  const sortedReleases = [...sorties].sort((a, b) => {
    if (!a.date && !b.date) return 0
    if (!a.date) return 1
    if (!b.date) return -1
    return b.date.localeCompare(a.date)
  })
  const lastRelease = sortedReleases[0]
  const lastEpisode = [...config.radio.episodes].sort((a, b) => b.n - a.n)[0]

  return (
    <>
      {/* 1. Hero : titre, localisation, 2 CTA + visuel de la dernière sortie */}
      <div className="flex-container _row home-hero">
        <div className="col-66 col-100-sp">
          <Hero
            withLogo
            title={<><Logo className="hero-logo" /><span>Le Label<br />Records</span></>}
            actions={(
              <>
                <Button to="/catalogue">Écouter le catalogue</Button>
                <Button to="/radio">Dernière émission radio</Button>
              </>
            )}
          />
        </div>
        {lastRelease && (
          <div className="col-33 col-100-sp home-hero-cover">
            <Cover
              label={lastRelease.artist}
              href={lastRelease.links?.bandcamp || lastRelease.links?.listen}
              ariaLabel={`Dernière sortie : ${lastRelease.title} de ${lastRelease.artist}`}
            />
            <p className="textsize-small">
              Dernière sortie : <strong>{lastRelease.title}</strong> / {lastRelease.artist}
            </p>
          </div>
        )}
      </div>

      {/* Bandeau défilant 100 % CSS, sous le hero (désactivé si prefers-reduced-motion) */}
      <Marquee text={marqueeText} />

      {/* 2. Sorties récentes */}
      <section aria-labelledby="home-sorties" className="_row">
        <h2 id="home-sorties">Sorties récentes</h2>
        <div className="flex-container _row">
          {sortedReleases.slice(0, 3).map((s) => (
            <ReleaseCard key={s.id} release={s} cols="col-33 col-50-sp" />
          ))}
        </div>
        <p className="_row"><Button to="/catalogue">Tout le catalogue</Button></p>
      </section>

      {/* 2bis. Prochains concerts — encart billetterie */}
      {upcomingEvents(evenements).filter((e) => e.type === 'concert' || e.type === 'release').length > 0 && (
        <section aria-labelledby="home-concerts" className="_row">
          <h2 id="home-concerts">Prochains concerts</h2>
          <ul className="flex-container _row feed-list">
            {upcomingEvents(evenements)
              .filter((e) => e.type === 'concert' || e.type === 'release')
              .slice(0, 3)
              .map((e) => (
                <ListItem className="col-33 col-100-sp" key={`concert-${e.title}-${e.date || 'tba'}`}>
                  <p className="list-date">
                    {formatDate(e.date) || 'À venir'} — <Label>{e.type}</Label>{' '}
                    {e.link && (
                      <Button href={e.link} target="_blank" rel="noopener noreferrer">{eventLinkLabel(e)}</Button>
                    )}
                  </p>
                  <h3 className="___row">{e.title}</h3>
                  <p className="___row textsize-regular-lh-small">{e.lieu}, {e.ville}</p>
                </ListItem>
              ))}
          </ul>
          <p className="_row"><Button to="/agenda">Tout l'agenda</Button></p>
        </section>
      )}

      {/* 3. Agenda & Actualités fusionnés */}
      <section aria-labelledby="home-agenda" className="_row">
        <h2 id="home-agenda">Agenda & Actus</h2>
        <div className="tabs _row" role="tablist" aria-label="Filtrer le fil">
          {FILTERS.map((f) => (
            <Tab key={f.id} selected={filter === f.id} controls="home-feed" onClick={() => setFilter(f.id)}>
              {f.label}
            </Tab>
          ))}
        </div>
        <ul className="flex-container _row feed-list" id="home-feed" role="tabpanel" aria-label="Agenda et actualités">
          {filtered.map(({ kind, date, item, cta }) => (
            <ListItem className="col-33 col-100-sp" key={`${kind}-${item.title}-${date || 'tba'}`}>
              <p className="list-date">
                {formatDate(date) || 'À venir'} — <Label>{kind === 'news' ? 'Actu' : item.type}</Label>{' '}
                {cta && (
                  <Button href={cta.href} target="_blank" rel="noopener noreferrer">{cta.label}</Button>
                )}
              </p>
              <h3 className="___row">{item.title}</h3>
              <p className="___row textsize-regular-lh-small">
                {kind === 'news' ? item.text : `${item.lieu}, ${item.ville}`}
              </p>
            </ListItem>
          ))}
        </ul>
        <p className="_row"><Button to="/agenda">Tout l'agenda</Button></p>
      </section>

      {/* 4. Radio : antennes + lecteur sur le dernier épisode */}
      <section aria-labelledby="home-radio" className="_row">
        <h2 id="home-radio">{config.radio.name} — à la radio</h2>
        <p className="_row textsize-regular-lh-small">{config.radio.tagline}</p>
        <ul className="flex-container _row">
          {config.radio.slots.map((slot) => (
            <ListItem key={slot.label} className="col-33 col-100-sp">
              <h3><strong>{slot.label}</strong></h3>
              <p className="__row textsize-regular-lh-small">{slot.detail}</p>
              <p className="__row">
                <Button href={slot.link} target="_blank" rel="noopener noreferrer">
                  Écouter sur {slot.label}
                </Button>
              </p>
            </ListItem>
          ))}
        </ul>
        {lastEpisode && (
          <div className="_row home-last-episode">
            <h3>Dernier épisode : #{lastEpisode.n} — {lastEpisode.label}</h3>
            <p className="__row textsize-regular-lh-small">{lastEpisode.place}</p>
            <p className="__row">
              <AudioPlayer
                src={lastEpisode.link}
                label={`épisode #${lastEpisode.n} ${lastEpisode.label}`}
                externalLabel={`Écouter l'épisode #${lastEpisode.n} — ${lastEpisode.label}`}
                href={lastEpisode.link}
              />
            </p>
          </div>
        )}
        <p className="_row"><Button to="/radio">Tous les épisodes</Button></p>
      </section>

      {/* 5. Newsletter minimaliste, sans traceur : simple lien e-mail */}
      <section aria-labelledby="home-newsletter" className="_row">
        <h2 id="home-newsletter">Newsletter</h2>
        <p className="_row textsize-regular-lh-small">
          Sorties, dates de concerts et épisodes Le Label², une fois par mois, directement dans
          votre boîte mail. Zéro traceur, zéro algorithme.
        </p>
        <p className="_row">
          <Button
            href="https://4de07f2e.sibforms.com/serve/MUIFAIJqV06stRBmib-i1cg5ojoQK2Isbcj0MVqNkh_y3v30u9KO4T5LRp5M4GBb8rsdVDY0SsiLNGiVcKR-6J_WqKY0pHVMK_vXLC5dKscf_99zY5jy4KR6Vif04caiil-k7K8i-_7y5aGTwelHo0hyiJ2OJ4bQn3LD6rJD65kUIu8Lq9MFC4Xk3JKDedsFJBWEd3paajD14Hz9wQ=="
            target="_blank"
            rel="noopener noreferrer"
          >
            S'inscrire à la newsletter
          </Button>
        </p>
      </section>
    </>
  )
}
