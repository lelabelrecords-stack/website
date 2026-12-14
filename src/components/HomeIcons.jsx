import { useEffect, useRef } from 'react'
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

// Rangée d'icônes façon MAD + burst radial de particules au hover (canvas vanilla, éphémère)
export default function HomeIcons() {
  const navRef = useRef(null)
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let particles = []
    let raf = null

    const resize = () => {
      canvas.width = window.innerWidth * devicePixelRatio
      canvas.height = window.innerHeight * devicePixelRatio
      ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)

    const accent = () =>
      getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#db0000'

    const burst = (cx, cy) => {
      const color = accent()
      for (let i = 0; i < 70; i++) {
        const angle = Math.random() * Math.PI * 2 // angles irréguliers
        const speed = 0.4 + Math.random() * 3.4 // plus lent
        particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.4, // légère poussée vers le haut
          life: 1,
          decay: 0.004 + Math.random() * 0.008, // vie ~2x plus longue
          size: 1 + Math.random() * 2.4,
          color
        })
      }
      if (!raf) tick()
    }

    const tick = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)
      particles = particles.filter((p) => p.life > 0)
      for (const p of particles) {
        p.x += p.vx
        p.y += p.vy
        p.vy += 0.03 // gravité plus douce
        p.vx *= 0.992
        p.vy *= 0.992
        p.life -= p.decay
        ctx.globalAlpha = Math.max(p.life, 0)
        ctx.fillStyle = p.color
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.globalAlpha = 1
      raf = particles.length ? requestAnimationFrame(tick) : null
      if (!particles.length) ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)
    }

    // Le burst se répète tant que la souris reste sur l'icône (comme le radial de mad.ac)
    window.__iconBurst = (el) => {
      if (reduced) return
      const icon = el.closest('.icons-icon')
      if (!icon) return
      const r = icon.getBoundingClientRect()
      burst(r.left + r.width / 2, r.top + r.height / 2)
    }
    window.__iconBurstStop = () => {
      if (window.__iconBurstTimer) {
        clearInterval(window.__iconBurstTimer)
        window.__iconBurstTimer = null
      }
    }

    return () => {
      window.removeEventListener('resize', resize)
      window.__iconBurstStop()
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <>
      <canvas ref={canvasRef} className="icons-burst" aria-hidden="true" />
      <nav className="icons" aria-label="Accès rapide" ref={navRef}>
        <ul className="icons-list" role="list">
          {ITEMS.map((item) => (
            <li className="icons-item" key={item.to}>
              <Link
                className="icons-link"
                to={item.to}
                onMouseEnter={(e) => {
                  window.__iconBurst(e.currentTarget)
                  window.__iconBurstTimer = setInterval(() => window.__iconBurst(e.currentTarget), 420)
                }}
                onMouseLeave={() => window.__iconBurstStop()}
              >
                <span className="icons-icon">{ICONS[item.icon]}</span>
                <span className="icons-label">{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  )
}
