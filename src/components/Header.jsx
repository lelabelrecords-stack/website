import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ICONS } from './icons.jsx'

// 4 piliers de la nouvelle architecture de l'information
// icon: null = entrée texte seule (comme la marque "Mad" chez mad.ac)
const LINKS = [
  { to: '/', label: 'Accueil', end: true, icon: null },
  { to: '/catalogue', label: 'Artists', icon: 'catalogue' },
  { to: '/agenda', label: 'Agenda & Actus', icon: 'agenda' },
  { to: '/radio', label: 'Le Label²', icon: 'radio' },
  { to: '/le-label', label: 'Le Label', icon: 'label' }
]

export default function Header() {
  const location = useLocation()
  const isHome = location.pathname === '/'
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [theme, setTheme] = useState(() =>
    typeof document !== 'undefined' && document.documentElement.dataset.theme === 'mono' ? 'mono' : 'rouge'
  )
  const navRef = useRef(null)
  const toggleRef = useRef(null)

  const target = theme === 'rouge' ? { name: 'mono', hex: '#343434' } : { name: 'rouge', hex: '#DB0000' }

  useEffect(() => {
    let ticking = false
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        // seuil fixe : ne lit aucune métrique de layout (évite le FOUC / "layout forcé avant chargement")
        setScrolled(window.scrollY > 120)
        ticking = false
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    navRef.current?.querySelector('a')?.focus()
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    const main = document.getElementById('main-container')
    const footer = document.getElementById('footer')
    main?.setAttribute('inert', '')
    footer?.setAttribute('inert', '')
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      main?.removeAttribute('inert')
      footer?.removeAttribute('inert')
      toggleRef.current?.focus()
    }
  }, [open])

  const toggleTheme = () => {
    const next = target.name
    setTheme(next)
    if (next === 'mono') {
      document.documentElement.dataset.theme = 'mono'
    } else {
      delete document.documentElement.dataset.theme
    }
    try {
      localStorage.setItem('theme', next)
    } catch (e) { /* navigation privée : on ignore */ }
  }

  return (
    <header id="header" className={[scrolled ? 'is-scrolled' : '', isHome ? 'header--home' : ''].join(' ').trim() || undefined}>
      {/* Marque + titre visibles sur les pages internes uniquement (pas sur la home) */}
      {!isHome && (
        <Link to="/" className="header-brand" aria-label="Le Label Records — retour à l'accueil">
          <span className="logo-svg header-logo" aria-hidden="true"></span>
          <span className="header-brand-name">Le Label Records</span>
        </Link>
      )}
      {/* Fil d'ariane façon mad.ac : boutons icône 20px + label, page active en plein,
          visible sur desktop (caché sous $sp, où le menu plein écran suffit) */}
      <nav className="breadcrumb-nav" aria-label="Fil d'ariane">
        <ul role="list">
          {LINKS.map((l) => (
            <li key={l.to}>
              <NavLink
                to={l.to}
                end={l.end}
                className={({ isActive }) => `button nav-btn${isActive ? ' active' : ''}`}
              >
                {l.icon && (
                  <span className="nav-btn-icon" aria-hidden="true">{ICONS[l.icon]}</span>
                )}
                <span>{l.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      <nav
        ref={navRef}
        className={`site-nav${open ? ' is-open' : ''}`}
        aria-label="Menu de navigation"
        {...(open ? { role: 'dialog', 'aria-modal': 'true' } : {})}
      >
        <ul id="site-nav-list">
          {LINKS.map((l) => (
            <li key={l.to}>
              <NavLink to={l.to} end={l.end} onClick={() => setOpen(false)} className="button">
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      <div className="header-actions">
        <button
          type="button"
          className="button theme-toggle"
          onClick={toggleTheme}
          aria-pressed={theme === 'mono'}
          aria-label={`Passer en mono — thème ${target.name} (${target.hex})`} // doit contenir le texte visible
          title={`${target.name} ${target.hex}`}
          style={{ '--toggle-target': target.hex }}
        >
          <span className="swatch" aria-hidden="true"></span>
          {theme === 'rouge' ? 'Passer en mono' : 'Passer en rouge'}
        </button>
        <button
          ref={toggleRef}
          type="button"
          className="button nav-toggle"
          aria-expanded={open}
          aria-controls="site-nav-list"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? 'Fermer' : 'Menu'}
        </button>
      </div>
    </header>
  )
}
