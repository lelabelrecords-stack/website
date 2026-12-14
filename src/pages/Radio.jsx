import { usePageMeta } from '../seo.js'
import { config } from '../data.js'
import Hero from '../components/ui/Hero.jsx'
import Lead from '../components/ui/Lead.jsx'
import ListItem from '../components/ui/ListItem.jsx'
import Button from '../components/ui/Button.jsx'
import AudioPlayer from '../components/AudioPlayer.jsx'

export default function Radio() {
  usePageMeta('Le Label² — Le Label Records', "L'émission radio du Le Label Records : un label indépendant, une heure, les morceaux qui le définissent. Sur Rayvox, Raje et Radio Alliance +.", '/radio')
  const { radio } = config

  return (
    <>
      <Hero compact title={radio.name} />
      <Lead className="_row">{radio.tagline}</Lead>

      <section aria-labelledby="radio-slots" className="_row">
        <h2 id="radio-slots">À l'antenne</h2>
        <ul className="flex-container _row">
          {radio.slots.map((slot) => (
            <ListItem key={slot.label} className="col-33 col-100-sp">
              <h3><strong>{slot.label}</strong></h3>
              <p className="__row textsize-regular-lh-small">{slot.detail}</p>
              <p className="__row">
                <Button href={slot.link} target="_blank" rel="noopener noreferrer">Écouter sur {slot.label}</Button>
              </p>
            </ListItem>
          ))}
        </ul>
      </section>

      <section aria-labelledby="radio-episodes" className="_row">
        <h2 id="radio-episodes">Épisodes</h2>
        <ul className="flex-container _row">
          {radio.episodes.map((ep) => (
            <ListItem key={ep.n} className="col-33 col-100-sp">
              <p className="list-date">Épisode #{ep.n}</p>
              <h3 className="__row">{ep.label}</h3>
              <p className="__row textsize-regular-lh-small">{ep.place}</p>
              {ep.link && (
                <p className="__row textsize-small">
                  <AudioPlayer
                    src={ep.link}
                    label={`épisode #${ep.n} ${ep.label}`}
                    externalLabel={`Écouter l'épisode #${ep.n} — ${ep.label}`}
                    href={ep.link}
                  />
                </p>
              )}
            </ListItem>
          ))}
        </ul>
      </section>
    </>
  )
}
