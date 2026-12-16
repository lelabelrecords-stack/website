import Marquee from './Marquee.jsx'

export default {
  title: 'Le Label Records/Composants/Marquee (archivé)',
  component: Marquee,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: '**Archivé** : plus rendu sur le site depuis la refonte home (2026-12) — conservé pour référence (28s linéaire, pause au survol/focus, arrêté en reduced-motion).' } } },
  argTypes: {
    text: { control: 'text', description: 'Contenu (aria-hidden, pause au survol, arrêt si reduced-motion)' }
  }
}

export const Defaut = { args: { text: 'KØRROBOR · Montevideo · Le Label² · Nîmes' } }
