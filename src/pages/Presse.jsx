import { usePageMeta } from '../seo.js'
import { config, artistes } from '../data.js'
import Hero from '../components/ui/Hero.jsx'
import Lead from '../components/ui/Lead.jsx'
import Label from '../components/ui/Label.jsx'
import Button from '../components/ui/Button.jsx'

// Espace pro / presse : biographies, contacts booking, ressources téléchargeables
export default function Presse() {
  usePageMeta('Espace pro & presse — Le Label Records', 'Dossier de presse du Le Label Records : biographies des artistes, contacts booking et presse, ressources pour programmateurs et journalistes.', '/presse')
  return (
    <>
      <Hero compact title="Espace pro & presse" />
      <Lead className="_row">
        Ressources pour les programmateurs de salles et les journalistes : biographies,
        contacts de booking et extraits de presse.
      </Lead>

      <section aria-labelledby="presse-booking" className="_row">
        <h2 id="presse-booking">Booking &amp; presse</h2>
        <p className="_row">
          <Button href={`mailto:${config.email}?subject=${encodeURIComponent('Booking / presse — Le Label Records')}`}>
            Contacter le label pour un booking ou une demande presse
          </Button>
        </p>
        <p className="__row textsize-small">{config.email} · {config.address}</p>
      </section>

      <section aria-labelledby="presse-artistes" className="_row">
        <h2 id="presse-artistes">Biographies des artistes</h2>
        {artistes.map((a) => (
          <article key={a.id} className="_row presse-bio">
            <h3>{a.name} <Label>{a.genre}</Label> <Label>{a.ville}</Label></h3>
            <p>{a.bio}</p>
            {a.presse && a.presse.length > 0 && (
              <ul className="__row">
                {a.presse.map((p) => (
                  <li key={p.source} className="textsize-small">
                    « {p.quote} » — <cite>{p.source}</cite>
                  </li>
                ))}
              </ul>
            )}
            <ul className="__row release-links">
              {Object.entries(a.links).map(([key, url]) => (
                <li key={key}>
                  <a href={url} target="_blank" rel="noopener noreferrer">
                    {key.charAt(0).toUpperCase() + key.slice(1)}
                  </a>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      <section aria-labelledby="presse-ressekit" className="_row">
        <h2 id="presse-pressekit">Dossier de presse</h2>
        <p className="_row textsize-regular-lh-small">
          Cette page fait office de dossier de presse léger (aucune image lourde, page dédiée
          plutôt que PDF lourd). Cartes de visite numériques de l'équipe :
        </p>
        <ul className="__row release-links">
          <li><a href="/vcard/christophe-bonnici">vCard — Christophe Bonnici</a></li>
          <li><a href="/vcard/roxane-gire">vCard — Roxane Gire</a></li>
        </ul>
      </section>

      <section aria-labelledby="presse-logos" className="_row">
        <h2 id="presse-logos">Logos à télécharger</h2>
        <p className="_row textsize-regular-lh-small">
          Le logo contour en nos deux couleurs officielles — <strong>rouge #DB0000</strong> et
          <strong>mono #343434</strong> — en SVG (vectoriel, toute taille) et PNG (512 / 1024 px).
          Fond transparent. Merci de ne pas déformer ni changer la couleur.
        </p>
        <ul className="__row release-links">
          <li><a href="/assets/brand/logo-rouge.svg" download="le-label-records-logo-rouge.svg">SVG — rouge #DB0000</a></li>
          <li><a href="/assets/brand/logo-mono.svg" download="le-label-records-logo-mono.svg">SVG — mono #343434</a></li>
          <li><a href="/assets/brand/logo-rouge-512.png" download="le-label-records-logo-rouge-512.png">PNG 512 — rouge</a></li>
          <li><a href="/assets/brand/logo-rouge-1024.png" download="le-label-records-logo-rouge-1024.png">PNG 1024 — rouge</a></li>
          <li><a href="/assets/brand/logo-mono-512.png" download="le-label-records-logo-mono-512.png">PNG 512 — mono</a></li>
          <li><a href="/assets/brand/logo-mono-1024.png" download="le-label-records-logo-mono-1024.png">PNG 1024 — mono</a></li>
        </ul>
      </section>
    </>
  )
}
