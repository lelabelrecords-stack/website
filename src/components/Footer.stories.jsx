import Footer from './Footer.jsx'

// Note : PAS de MemoryRouter ici, .storybook/preview.js en fournit déjà un global
// (un Router dans un Router = erreur react-router)

export default {
  title: 'Le Label Records/Composants/Footer',
  component: Footer,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Footer = **petite carte déplaçable façon mad.ac** : compacte par défaut (logo, nom, descriptif + bouton « Contacts & infos »), dépliable au clic pour révéler la grille contact/adresse + barre du bas. Draggable au pointer (souris/tactile), double-clic pour recentrer. Sur la home : fixed en bas à droite, visible dès le chargement.'
      }
    }
  }
}

export const Defaut = {
  render: () => <Footer />
}
