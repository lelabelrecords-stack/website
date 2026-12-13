import { usePageMeta } from '../seo.js'
import { config } from '../data.js'
import Hero from '../components/ui/Hero.jsx'
import Lead from '../components/ui/Lead.jsx'
import Button from '../components/ui/Button.jsx'

// Pilier « Le Label » : à propos + contact + accès presse regroupés
export default function LeLabel() {
  usePageMeta('Le Label — Le Label Records', 'Le Label Records, label indépendant à Nîmes : ligne éditoriale, accompagnement des artistes, contact et espace presse.')
  return (
    <>
      <Hero compact title="Le Label" />

      <section aria-labelledby="lelabel-qui" className="_row">
        <h2 id="lelabel-qui">Qui sommes-nous</h2>
        <Lead>{config.baseline}</Lead>
        <p className="_row">{config.description}</p>
      </section>

      <section aria-labelledby="lelabel-ligne" className="_row">
        <h2 id="lelabel-ligne">Accompagnement</h2>
        <p className="_row">
          On accompagne chaque groupe de près et sur la durée, avec des humains : un interlocuteur
          direct, des temps de travail commun pour préparer les sorties et la scène, des concerts
          qu'on organise avec les artistes, et une visibilité à la radio et dans la presse.
          On avance avec eux, pas à leur place — on partage les décisions, les contacts et les moyens.
        </p>
      </section>

      <section aria-labelledby="lelabel-presse" className="_row">
        <h2 id="lelabel-presse">Espace pro / presse</h2>
        <p className="_row">
          Programmateurs, journalistes : retrouvez biographies, fiches techniques et contacts de
          booking sur notre page dédiée.
        </p>
        <p className="__row">
          <Button to="/presse">Ouvrir l'espace pro &amp; presse</Button>
        </p>
      </section>

      <section aria-labelledby="lelabel-contact" className="_row">
        <h2 id="lelabel-contact">Contact</h2>
        <p className="_row">
          <Button href={`mailto:${config.email}`}>Écrire au label</Button>{' '}
          <Button
            href={`mailto:${config.demo_submission_email}?subject=${encodeURIComponent('Démo — Le Label Records')}`}
          >
            Envoyer une démo
          </Button>
        </p>
        <p className="__row textsize-small">{config.email} · démos : {config.demo_submission_email}</p>
        <p className="__row textsize-small">
          Envoyez un lien d'écoute (Bandcamp, SoundCloud, Drive…), pas de pièce jointe :
          c'est plus écolo et plus rapide à écouter.
        </p>
        <p className="__row">{config.address}</p>
        <ul className="__row release-links">
          {Object.entries(config.social).map(([key, url]) => (
            <li key={key}>
              <a href={url} target="_blank" rel="noopener noreferrer">
                {key.charAt(0).toUpperCase() + key.slice(1)}
              </a>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
