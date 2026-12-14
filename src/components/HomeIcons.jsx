import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'

// Icônes 80x80 en SVG inline, style minimaliste "création" façon mad.ac :
// formes géométriques pleines en currentColor (s'adapte au thème rouge/mono)
const ICONS = {
  // Catalogue = vinyle plein avec trou central (fill-rule evenodd) + sillon
  catalogue: (
    <svg viewBox="0 0 80 80" width="80" height="80" aria-hidden="true">
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M40 8a32 32 0 1 1 0 64 32 32 0 0 1 0-64Zm0 24a8 8 0 1 0 0 16 8 8 0 0 0 0-16Z"
      />
      <circle cx="40" cy="40" r="20" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.45" />
    </svg>
  ),
  // Agenda & Actus = étincelle / astérisque à 6 branches, caps rondes
  agenda: (
    <svg viewBox="0 0 80 80" width="80" height="80" aria-hidden="true">
      <g stroke="currentColor" strokeWidth="6" strokeLinecap="round">
        <line x1="18" y1="40" x2="62" y2="40" />
        <line x1="29" y1="20.95" x2="51" y2="59.05" />
        <line x1="29" y1="59.05" x2="51" y2="20.95" />
      </g>
    </svg>
  ),
  // Le Label² (radio) = point plein + deux ondes concentriques
  radio: (
    <svg viewBox="0 0 80 80" width="80" height="80" aria-hidden="true">
      <circle cx="40" cy="52" r="6" fill="currentColor" />
      <path d="M27 43 a18.5 18.5 0 0 1 26 0" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      <path d="M18 34 a30 30 0 0 1 44 0" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
    </svg>
  ),
  // Le Label = étiquette (tag) à coin coupé avec trou
  label: (
    <svg viewBox="0 0 80 80" width="80" height="80" aria-hidden="true">
      <path
        d="M22 14h26l14 14v38H22Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <circle cx="40" cy="25" r="4" fill="currentColor" />
    </svg>
  )
}

const ITEMS = [
  { to: '/catalogue', icon: 'catalogue', label: 'Catalogue' },
  { to: '/agenda', icon: 'agenda', label: 'Agenda & Actus' },
  { to: '/radio', icon: 'radio', label: 'Le Label²' },
  { to: '/le-label', icon: 'label', label: 'Le Label' }
]

// Rangée d'icônes façon MAD + burst radial de particules au hover (canvas vanilla éphémère)
export default function HomeIcons() {
  const canvasRef = useRef(null)
  const fxRef = useRef(null) // { burst(el), stop() } posés par l'effect

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let particles = []
    let raf = null
    let timer = null

    const resize = () => {
      canvas.width = window.innerWidth * devicePixelRatio
      canvas.height = window.innerHeight * devicePixelRatio
      ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)

    const burst = (el) => {
      if (reduced) return
      // .icons-icon est un ENFANT du lien : querySelector (closest remonte aux ancêtres et renverrait null)
      const icon = el.querySelector('.icons-icon') || el.closest('.icons-icon')
      if (!icon) return
      const r = icon.getBoundingClientRect()
      const cx = r.left + r.width / 2
      const cy = r.top + r.height / 2
      const color = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#db0000'
      for (let i = 0; i < 70; i++) {
        const angle = Math.random() * Math.PI * 2
        const speed = 0.4 + Math.random() * 3.4
        particles.push({
          x: cx, y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.4,
          life: 1,
          decay: 0.004 + Math.random() * 0.008,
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
        p.vy += 0.03
        p.vx *= 0.992
        p.vy *= 0.992
        p.life -= p.decay
        if (p.life <= 0) continue // jamais de rayon négatif dans arc()
        ctx.globalAlpha = p.life
        ctx.fillStyle = p.color
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.globalAlpha = 1
      raf = particles.length ? requestAnimationFrame(tick) : null
      if (!particles.length) ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)
    }

    const stop = () => {
      if (timer) {
        clearInterval(timer)
        timer = null
      }
    }

    fxRef.current = { burst, stop }

    return () => {
      window.removeEventListener('resize', resize)
      stop()
      if (raf) cancelAnimationFrame(raf)
      fxRef.current = null
    }
  }, [])

  const onEnter = (e) => {
    const el = e.currentTarget // capturé maintenant (valide dans l'intervalle)
    fxRef.current?.burst(el)
    fxRef.current?.stop()
    timerHack(el)
  }
  // intervalle de répétition posé ici pour garder `el` valide
  const timerHack = (el) => {
    if (fxRef.current?._timer) clearInterval(fxRef.current._timer)
    fxRef.current._timer = setInterval(() => fxRef.current?.burst(el), 420)
  }

  const onLeave = () => {
    if (fxRef.current?._timer) {
      clearInterval(fxRef.current._timer)
      fxRef.current._timer = null
    }
  }

  return (
    <>
      <canvas ref={canvasRef} className="icons-burst" aria-hidden="true" />
      <nav className="icons" aria-label="Accès rapide">
        <ul className="icons-list" role="list">
          {ITEMS.map((item) => (
            <li className="icons-item" key={item.to}>
              <Link
                className="icons-link"
                to={item.to}
                onMouseEnter={onEnter}
                onMouseLeave={onLeave}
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
