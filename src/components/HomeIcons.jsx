import { Link } from 'react-router-dom'

// Icônes 80x80 en SVG inline, contour 1px currentColor (s'adapte au thème rouge/mono)
const ICONS = {
  catalogue: (
    <svg viewBox="0 0 80 80" width="80" height="80" aria-hidden="true">
      <circle cx="40" cy="40" r="30" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="40" cy="40" r="18" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="40" cy="40" r="4" fill="currentColor" />
    </svg>
  ),
  agenda: (
    <svg viewBox="0 0 80 80" width="80" height="80" aria-hidden="true">
      <rect x="14" y="20" width="52" height="46" fill="none" stroke="currentColor" strokeWidth="2" />
      <line x1="14" y1="34" x2="66" y2="34" stroke="currentColor" strokeWidth="2" />
      <line x1="26" y1="12" x2="26" y2="26" stroke="currentColor" strokeWidth="2" />
      <line x1="54" y1="12" x2="54" y2="26" stroke="currentColor" strokeWidth="2" />
      <line x1="26" y1="46" x2="40" y2="46" stroke="currentColor" strokeWidth="2" />
      <line x1="26" y1="56" x2="48" y2="56" stroke="currentColor" strokeWidth="2" />
    </svg>
  ),
  radio: (
    <svg viewBox="0 0 80 80" width="80" height="80" aria-hidden="true">
      <circle cx="40" cy="52" r="5" fill="currentColor" />
      <path d="M28 44 a17 17 0 0 1 24 0" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M20 36 a28 28 0 0 1 40 0" fill="none" stroke="currentColor" strokeWidth="2" />
      <line x1="40" y1="57" x2="40" y2="70" stroke="currentColor" strokeWidth="2" />
    </svg>
  ),
  label: (
    <svg viewBox="0 0 80 80" width="80" height="80" aria-hidden="true">
      <rect x="14" y="14" width="52" height="52" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M30 24 v32 h22" fill="none" stroke="currentColor" strokeWidth="6" />
    </svg>
  )
}

const ITEMS = [
  { to: '/catalogue', icon: 'catalogue', label: 'Catalogue' },
  { to: '/agenda', icon: 'agenda', label: 'Agenda & Actus' },
  { to: '/radio', icon: 'radio', label: 'Le Label²' },
  { to: '/le-label', icon: 'label', label: 'Le Label' }
]

// Rangée d'icônes façon MAD (home) : icône 80px + label, hover = scale/rotate GPU
export default function HomeIcons() {
  return (
    <nav className="icons" aria-label="Accès rapide">
      <ul className="icons-list" role="list">
        {ITEMS.map((item) => (
          <li className="icons-item" key={item.to}>
            <Link className="icons-link" to={item.to}>
              <span className="icons-icon">{ICONS[item.icon]}</span>
              <span className="icons-label">{item.label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
