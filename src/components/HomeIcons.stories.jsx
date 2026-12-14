import { useEffect } from 'react'
import HomeIcons from './HomeIcons.jsx'

// Note : PAS de MemoryRouter ici, .storybook/preview.js en fournit déjà un global
// (un Router dans un Router = erreur react-router)

export default {
  title: 'Le Label Records/Composants/HomeIcons',
  component: HomeIcons,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Story />
      </div>
    )
  ],
  parameters: {
    docs: {
      description: {
        component:
          'Nav iconique de la home (inspiration mad.ac) : 4 liens Catalogue / Agenda & Actus / Le Label² / Le Label. Au hover, l’icône **explose en particules** (échantillonnage des pixels du SVG, canvas plein écran) et réapparaît au leave. `prefers-reduced-motion` désactive l’explosion. Aucun soulignement au hover, aucun décalage de layout (transform uniquement).'
      }
    }
  }
}

export const Defaut = {
  render: () => <HomeIcons />
}

export const ThemeMono = {
  render: () => {
    // le thème mono se pose via data-theme sur <html> (voir theme.js)
    useEffect(() => {
      document.documentElement.dataset.theme = 'mono'
      return () => { delete document.documentElement.dataset.theme }
    }, [])
    return <HomeIcons />
  }
}
