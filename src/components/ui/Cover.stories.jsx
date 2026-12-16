import Cover from './Cover.jsx'

export default {
  title: 'Le Label Records/Composants/Cover',
  component: Cover,
  tags: ['autodocs'],
  argTypes: {
    label: { control: 'text', description: 'Pastille centrée = nom de l\'artiste, en display ($fs-image-label, 900 capitales) — le type EP/Single/LP reste en métadonnée « type · date »' },
    href: { control: 'text', description: 'Rend la carte cliquable (rempli au survol)' },
    ariaLabel: { control: 'text', description: 'Obligatoire si href' },
    image: { control: 'text', description: 'Chemin local /assets/covers/… (voir data/covers.json) → rendu duotone accent (grayscale + voile multiply), image originale au survol/focus ; sinon fallback tramé' }
  }
}

export const AvecLien = {
  args: { label: 'Montevideo', href: 'https://lelabelrecords.bandcamp.com/', ariaLabel: 'Vision / Montevideo — écouter' },
  render: (args) => (
    <div style={{ maxWidth: 240 }}>
      <Cover {...args} />
      <p className="____row release-title"><strong>Vision</strong> / Montevideo</p>
      <p className="____row textsize-small">EP · 16 octobre 2026</p>
    </div>
  )
}
export const SansLien = {
  args: { label: 'KØRROBOR' },
  render: (args) => (
    <div style={{ maxWidth: 240 }}>
      <Cover {...args} />
      <p className="____row release-title"><strong>EP1</strong> / KØRROBOR</p>
      <p className="____row textsize-small">EP · 18 décembre 2026</p>
    </div>
  )
}

export const AvecImageReelle = {
  args: { label: 'Montevideo', image: '/assets/covers/vision.webp', href: 'https://lelabelrecords.bandcamp.com/', ariaLabel: "Vision / Montevideo — écouter (s'ouvre dans un nouvel onglet)" },
  render: (args) => (
    <div style={{ maxWidth: 240 }}>
      <Cover {...args} />
      <p className="____row release-title"><strong>Vision</strong> / Montevideo</p>
      <p className="____row textsize-small">EP · 16 octobre 2026 — cover réelle duotone, originale au survol</p>
    </div>
  )
}
