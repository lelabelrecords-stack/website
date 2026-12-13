import { formatDate } from '../data.js'
import Button from './ui/Button.jsx'

// Ligne compacte : petite vignette carrée + titre/meta/liens en ligne
export default function ReleaseMini({ release }) {
  const r = release
  const mainLink = r.links?.bandcamp || r.links?.listen || r.links?.clip
  return (
    <li className="release-mini">
      <a
        className="hover-image release-mini-cover"
        href={mainLink}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${r.artist} — ${r.title} : écouter`}
      >
        <span className="image-container is-product cover--red is-dithered">
          <span className="image-label">{r.artist}</span>
        </span>
      </a>
      <div className="release-mini-body">
        <p className="release-title"><strong>{r.title}</strong> / {r.artist}</p>
        <p className="textsize-small">{r.type} — {formatDate(r.date) || 'à venir'}</p>
        {r.note && <p className="textsize-small">{r.note}</p>}
        <ul className="release-links">
          {(r.links?.preview || r.links?.listen) && (
            <li><Button href={r.links.preview || r.links.listen} target="_blank" rel="noopener noreferrer">Écouter</Button></li>
          )}
          {r.links?.clip && (
            <li><Button href={r.links.clip} target="_blank" rel="noopener noreferrer">Clip</Button></li>
          )}
          {r.links?.bandcamp && (
            <li><Button href={r.links.bandcamp} target="_blank" rel="noopener noreferrer">Bandcamp</Button></li>
          )}
        </ul>
      </div>
    </li>
  )
}
