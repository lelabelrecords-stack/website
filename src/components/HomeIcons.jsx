import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ICONS } from './icons.jsx'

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

    // Échantillonne les pixels opaques du SVG de l'icône (rendu offscreen)
    // et renvoie leurs positions en coordonnées viewport + la couleur résolue
    const sampleIcon = (icon) => {
      const svg = icon.querySelector('svg')
      if (!svg) return Promise.resolve(null)
      const rect = icon.getBoundingClientRect()
      const size = Math.max(rect.width, rect.height) || 80
      const scale = 2 // sur-échantillonnage pour des particules plus denses
      const color = getComputedStyle(icon).color || '#db0000'
      const clone = svg.cloneNode(true)
      clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg')
      clone.setAttribute('width', String(size * scale))
      clone.setAttribute('height', String(size * scale))
      clone.setAttribute('style', `color:${color}`) // currentColor résolue pour le rendu image
      // data: (pas blob:) car la CSP est img-src 'self' data:
      const url = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(clone.outerHTML)
      return new Promise((resolve) => {
        const img = new Image()
        img.onload = () => {
          const off = document.createElement('canvas')
          off.width = size * scale
          off.height = size * scale
          const octx = off.getContext('2d')
          octx.drawImage(img, 0, 0)
          const data = octx.getImageData(0, 0, off.width, off.height).data
          const pts = []
          const step = 3
          for (let y = 0; y < off.height; y += step) {
            for (let x = 0; x < off.width; x += step) {
              if (data[(y * off.width + x) * 4 + 3] > 40) {
                pts.push({ x: rect.left + x / scale, y: rect.top + y / scale })
              }
            }
          }
          resolve({ pts, color })
        }
        img.onerror = () => resolve(null)
        img.src = url
      })
    }

    // L'icône "explose" : ses propres pixels deviennent des particules qui s'écartent
    const burst = async (el) => {
      if (reduced) return
      // .icons-icon est un ENFANT du lien : querySelector (closest remonte aux ancêtres et renverrait null)
      const icon = el.querySelector('.icons-icon') || el.closest('.icons-icon')
      if (!icon) return
      el.classList.add('is-bursting') // l'icône disparaît pendant l'explosion
      const sampled = await sampleIcon(icon)
      if (!sampled || !sampled.pts.length) return
      const r = icon.getBoundingClientRect()
      const cx = r.left + r.width / 2
      const cy = r.top + r.height / 2
      for (const pt of sampled.pts) {
        if (Math.random() < 0.55) continue // densité des particules
        const angle = Math.atan2(pt.y - cy, pt.x - cx) + (Math.random() - 0.5) * 1.1
        const speed = 0.25 + Math.random() * 2.4
        particles.push({
          x: pt.x, y: pt.y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.25,
          life: 1,
          decay: 0.004 + Math.random() * 0.008,
          size: 1 + Math.random() * 2.2,
          color: sampled.color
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

  const onLeave = (e) => {
    if (fxRef.current?._timer) {
      clearInterval(fxRef.current._timer)
      fxRef.current._timer = null
    }
    e.currentTarget.classList.remove('is-bursting') // l'icône réapparaît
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
