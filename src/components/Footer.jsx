import { Link } from 'react-router-dom'
import { config } from '../data.js'
import Logo from './ui/Logo.jsx'

// Footer = card façon mad.ac (mobile card) :
// bloc visuel logo en haut, nom + baseline + description, grille 2 colonnes
// (contact | adresse + réseaux), barre du bas en spread (liens à gauche, © à droite)
export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer id="footer">
      <div className="footer-card">
        <div className="footer-media">
          <Logo className="footer-logo" label="Le Label Records" />
        </div>

        <div className="footer-id">
          <p className="footer-name">{config.label_name}</p>
          <p className="footer-baseline">{config.baseline}</p>
          <p className="footer-desc textsize-small">{config.description}</p>
        </div>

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
          <p>© {year} {config.label_name} — Site écoconçu : aucun traceur, aucune image lourde, polices auto-hébergées.</p>
        </div>
      </div>
    </footer>
  )
}
