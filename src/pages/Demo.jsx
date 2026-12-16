import { Link } from 'react-router-dom'
import { usePageMeta } from '../seo.js'
import Hero from '../components/ui/Hero.jsx'
import Lead from '../components/ui/Lead.jsx'
import DemoForm from '../components/DemoForm.jsx'

// /le-label/demo — dépôt de démo sans mailto : formulaire obligatoire complet,
// dépôt direct en stockage UE (Worker + R2), mail de confirmation à l'émetteur.
export default function Demo() {
  usePageMeta(
    'Envoyer une démo — Le Label Records',
    'Déposez votre démo (teaser + lien + fichier) directement sur notre espace sécurisé — aucun mail avec pièce jointe, stockage UE, confirmation par e-mail.',
    '/le-label/demo'
  )
  return (
    <>
      <Hero compact title="Envoyer une démo" />
      <Lead className="_row">
        Tous les champs sont obligatoires. Un mail de confirmation vous est envoyé dès réception du dépôt.
      </Lead>
      <section className="_row" aria-label="Formulaire de dépôt de démo">
        <DemoForm />
      </section>
      <p className="_row"><Link className="button" to="/le-label">← Retour à la page Le Label</Link></p>
    </>
  )
}
