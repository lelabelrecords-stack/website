import { MemoryRouter } from 'react-router-dom'
import Footer from './Footer.jsx'

export default {
  title: 'Le Label Records/Composants/Footer',
  component: Footer,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <MemoryRouter>
        <Story />
      </MemoryRouter>
    )
  ],
  parameters: {
    docs: {
      description: {
        component:
          'Footer « card » façon MAD, inversé (fond `var(--bg)`, liens et filet en `var(--accent)`) : layout 2 colonnes (marque à gauche, contact/adresse à droite), barre du bas sur toute la largeur (mentions légales, design system, © + note éco). Compact : ~186 px de haut sur desktop.'
      }
    }
  }
}

export const Defaut = {
  render: () => <Footer />
}
