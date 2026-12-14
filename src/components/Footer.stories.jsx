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
          'Footer = **card mobile façon mad.ac**, inversé (fond `var(--bg)`, liens/logo en `var(--accent)`) : bloc média logo centré en haut, nom + baseline + description, grille 2 colonnes (contact | adresse + réseaux), barre du bas en spread (liens à gauche, © + note éco à droite). Card centrée, max-width 40rem.'
      }
    }
  }
}

export const Defaut = {
  render: () => <Footer />
}
