import { useEffect } from 'react'
import Logo from './Logo.jsx'
import logoRougeUrl from '../../../public/assets/logo-contour-rouge.svg?url'
import logoBlancUrl from '../../../public/assets/logo-contour-rouge-blanc.svg?url'

export default {
  title: 'Le Label Records/Composants/Logo',
  component: Logo,
  tags: ['autodocs'],
  argTypes: {
    className: { control: 'text', description: 'Taille (ex. header-logo) ou variante .logo-svg--on-accent (blanc sur fond accent)' },
    label: { control: 'text', description: 'aria-label (role="img")' }
  }
}

export const Defaut = {
  args: { label: 'Le Label Records' },
  render: (args) => <div style={{ maxWidth: 160 }}><Logo {...args} /></div>
}

export const ThemeMono = {
  render: () => {
    useEffect(() => {
      document.documentElement.dataset.theme = 'mono'
      return () => { delete document.documentElement.dataset.theme }
    }, [])
    return <div style={{ maxWidth: 160 }}><Logo label="Le Label Records — thème #343434" /></div>
  }
}

export const SurFondAccent = {
  render: () => (
    <div style={{ maxWidth: 160, backgroundColor: 'var(--accent)', padding: '1rem' }}>
      <Logo className="logo-svg--on-accent" label="Le Label Records — blanc sur fond accent" />
    </div>
  )
}

export const Telechargement = {
  render: () => (
    <div>
      <p>Deux couleurs officielles uniquement : <strong>rouge #DB0000</strong> et <strong>mono #343434</strong> (kit média complet sur <code>/presse</code>, dossier <code>/assets/brand/</code>).</p>
      <ul>
        <li><a href="/assets/brand/logo-rouge.svg" download="le-label-records-logo-rouge.svg">SVG — rouge #DB0000</a></li>
        <li><a href="/assets/brand/logo-mono.svg" download="le-label-records-logo-mono.svg">SVG — mono #343434</a></li>
        <li><a href="/assets/brand/logo-rouge-512.png" download="le-label-records-logo-rouge-512.png">PNG 512 — rouge</a> · <a href="/assets/brand/logo-rouge-1024.png" download="le-label-records-logo-rouge-1024.png">PNG 1024 — rouge</a></li>
        <li><a href="/assets/brand/logo-mono-512.png" download="le-label-records-logo-mono-512.png">PNG 512 — mono</a> · <a href="/assets/brand/logo-mono-1024.png" download="le-label-records-logo-mono-1024.png">PNG 1024 — mono</a></li>
      </ul>
      <p className="textsize-small">En interne, le logo reste un masque CSS (<code>.logo-svg</code>, suit <code>var(--accent)</code>) : <a href={logoRougeUrl} download="logo-contour-rouge.svg">logo-contour-rouge.svg</a> (source masque) · <a href={logoBlancUrl} download="logo-contour-rouge-blanc.svg">logo-contour-rouge-blanc.svg</a> (variante blanche pour fond accent).</p>
    </div>
  )
}
