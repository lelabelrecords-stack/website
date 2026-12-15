import { useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { config } from '../data.js'
import Logo from './ui/Logo.jsx'

// Footer = PETITE CARTE déplaçable façon mad.ac (<card-container style="touch-action: none">)
// Drag au pointer (souris + tactile), légère inclinaison pendant le drag,
// double-clic pour revenir au centre. La carte reste où on la lâche (clampée au viewport).
export default function Footer() {
  const year = new Date().getFullYear()
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  const [expanded, setExpanded] = useState(false) // carte compacte par défaut : seul le descriptif, le reste au clic
  const cardRef = useRef(null)
  const drag = useRef(null) // { startX, startY, baseTx, baseTy, rect }

  // Listeners sur window pendant le drag : sinon pointermove n'atteint plus la carte
  // quand le pointer en sort. Seuil de 5px pour ne pas voler les clics sur les liens.
  const onPointerDown = (e) => {
    const card = cardRef.current
    if (!card || e.button !== 0) return
    const r = card.getBoundingClientRect()
    const m = card.style.transform.match(/translate\((-?[\d.]+)px,\s*(-?[\d.]+)px\)/)
    const baseTx = m ? parseFloat(m[1]) : 0
    const baseTy = m ? parseFloat(m[2]) : 0
    const d = {
      startX: e.clientX,
      startY: e.clientY,
      baseTx,
      baseTy,
      active: false,
      // position de REPOS (sans le translate courant) pour le clamp viewport
      rect: { left: r.left - baseTx, top: r.top - baseTy, width: r.width, height: r.height }
    }
    drag.current = d

    const move = (ev) => {
      if (!d.active) {
        if (Math.hypot(ev.clientX - d.startX, ev.clientY - d.startY) < 5) return
        d.active = true
        card.classList.add('is-dragging')
      }
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const tx = d.baseTx + (ev.clientX - d.startX)
      const ty = d.baseTy + (ev.clientY - d.startY)
      // clamp : la carte reste entièrement dans le viewport
      const maxX = window.innerWidth - 8 - d.rect.width
      const maxY = window.innerHeight - 8 - d.rect.height
      const cx = Math.min(Math.max(d.rect.left + tx, 8), maxX) - d.rect.left
      const cy = Math.min(Math.max(d.rect.top + ty, 8), maxY) - d.rect.top
      const tilt = reduced ? 0 : Math.max(-6, Math.min(6, (ev.clientX - d.startX) * 0.06))
      card.style.transform = `translate(${cx}px, ${cy}px) rotate(${tilt}deg)`
    }
    const up = () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
      window.removeEventListener('pointercancel', up)
      drag.current = null
      card.classList.remove('is-dragging')
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
    window.addEventListener('pointercancel', up)
  }

  const reset = () => {
    const card = cardRef.current
    if (card) card.style.transform = ''
  }

  return (
    <footer id="footer" className={isHome ? 'footer--home' : ''}>
      <div
        ref={cardRef}
        className={`footer-card${isHome ? ' footer-card--home' : ''}${expanded ? ' is-expanded' : ''}`}
        onPointerDown={onPointerDown}
        onDoubleClick={reset}
        title="Carte déplaçable — double-clic pour la recentrer"
      >
        <div className="footer-media">
          <Logo className="footer-logo" label="Le Label Records" />
        </div>

        <div className="footer-id">
          <p className="footer-name">{config.label_name}</p>
          <p className="footer-desc textsize-small">{config.description}</p>
          <button
            type="button"
            className="button footer-toggle"
            aria-expanded={expanded}
            onClick={() => setExpanded((v) => !v)}
          >
            {expanded ? '− Réduire' : '+ Contacts & infos'}
          </button>
        </div>

        {expanded && (
        <>
        <div className="footer-grid">
          <div>
            <p><strong>Contact général</strong></p>
            <p><a href={`mailto:${config.email}`}>{config.email}</a></p>
            <p><strong>Démos</strong></p>
            <p><a href={`mailto:${config.demo_submission_email}`}>{config.demo_submission_email}</a></p>
            <p><strong>Espace pro / presse</strong></p>
            <p><Link to="/presse">Dossier de presse</Link></p>
          </div>
          <div>
            <p><strong>Adresse</strong></p>
            <p>{config.address}</p>
            <p><strong>Réseaux</strong></p>
            <p>
              {Object.entries(config.social).map(([key, url], i) => (
                <span key={key}>
                  {i > 0 && <br />}
                  <a href={url} target="_blank" rel="noopener noreferrer">
                    {key.charAt(0).toUpperCase() + key.slice(1)}
                  </a>
                </span>
              ))}
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <ul role="list">
            <li><Link to="/mentions-legales">Mentions légales</Link></li>
            <li><a href={config.design_system_url} target="_blank" rel="noopener noreferrer">Design system</a></li>
          </ul>
          <p>© {year} {config.label_name}</p>
        </div>
        </>
        )}
      </div>
    </footer>
  )
}
