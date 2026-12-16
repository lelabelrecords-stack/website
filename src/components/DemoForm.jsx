import { useState } from 'react'

// Formulaire de dépôt de démo — 100 % champs obligatoires, accessible (labels, required,
// aria-describedby, région de statut aria-live), honeypot anti-spam.
// Envoi vers le Worker Cloudflare (VITE_DEMO_FORM_URL) qui stocke en R2 (UE) et envoie
// un mail de confirmation à l'émetteur.
const ENDPOINT = import.meta.env.VITE_DEMO_FORM_URL || 'https://demo.le-label.org'
const MAX_FILE_MB = 50

export default function DemoForm() {
  const [status, setStatus] = useState({ state: 'idle', message: '' }) // idle | sending | ok | error
  const [ref, setRef] = useState('')

  const onSubmit = async (e) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    if (data.get('website')) return // honeypot rempli = bot
    setStatus({ state: 'sending', message: 'Envoi du dépôt en cours…' })
    try {
      const res = await fetch(ENDPOINT, { method: 'POST', body: data })
      const json = await res.json().catch(() => ({}))
      if (res.ok && json.ok) {
        setRef(json.ref || '')
        setStatus({
          state: 'ok',
          message: `Dépôt bien reçu (référence ${json.ref || '—'}). Un mail de confirmation vient de vous être envoyé. Merci !`
        })
        form.reset()
      } else {
        setStatus({
          state: 'error',
          message: `Le dépôt n'a pas abouti : ${json.error || 'erreur inconnue'}. Réessayez, ou écrivez à demos@le-label.org.`
        })
      }
    } catch {
      setStatus({
        state: 'error',
        message: "Le dépôt n'a pas abouti (problème réseau). Réessayez, ou écrivez à demos@le-label.org."
      })
    }
  }

  const busy = status.state === 'sending'

  return (
    <form className="demo-form" onSubmit={onSubmit} noValidate={false}>
      <p className="__row textsize-small">
        Tous les champs sont obligatoires. Taille max du fichier : {MAX_FILE_MB} Mo.
        Aucun mail avec pièce jointe : le fichier est déposé directement sur notre espace sécurisé (UE).
      </p>

      <div className="__row">
        <label htmlFor="demo-artiste">Nom de l’artiste / du projet *</label>
        <input id="demo-artiste" name="artiste" type="text" required autoComplete="off" />
      </div>

      <div className="__row">
        <label htmlFor="demo-email">E-mail de contact *</label>
        <input id="demo-email" name="email" type="email" required autoComplete="email" />
      </div>

      <div className="__row">
        <label htmlFor="demo-teaser">
          Teaser de présentation du projet * <span aria-hidden="true">(50 caractères min.)</span>
        </label>
        <textarea
          id="demo-teaser"
          name="teaser"
          required
          minLength={50}
          rows={5}
          aria-describedby="demo-teaser-hint"
          placeholder="En deux ou trois phrases : qui êtes-vous, quel son, quelle histoire ?"
        />
        <p id="demo-teaser-hint" className="textsize-small">Présentez votre projet en quelques lignes — c’est la première chose qu’on lit.</p>
      </div>

      <div className="__row">
        <label htmlFor="demo-lien">Lien d’écoute (Bandcamp, SoundCloud, WeTransfer…) *</label>
        <input id="demo-lien" name="lien" type="url" required placeholder="https://…" />
      </div>

      <div className="__row">
        <label htmlFor="demo-fichier">Fichier audio (mp3, wav, flac…) *</label>
        <input
          id="demo-fichier"
          name="fichier"
          type="file"
          required
          accept="audio/*,.mp3,.wav,.flac,.ogg,.m4a"
          aria-describedby="demo-fichier-hint"
        />
        <p id="demo-fichier-hint" className="textsize-small">Max {MAX_FILE_MB} Mo. Le fichier est stocké chez nous (juridiction UE) et supprimé automatiquement après 30 jours.</p>
      </div>

      {/* honeypot anti-spam : invisible pour les humains */}
      <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px' }}>
        <label htmlFor="demo-website">Site web</label>
        <input id="demo-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <p className="__row">
        <button type="submit" className="button" disabled={busy} aria-busy={busy}>
          {busy ? 'Envoi en cours…' : 'Déposer ma démo'}
        </button>
      </p>

      <p
        role="status"
        aria-live="polite"
        className={`__row demo-status demo-status--${status.state}`}
      >
        {status.message}
        {status.state === 'ok' && ref && <br />}
        {status.state === 'ok' && ref && <small>Référence de dépôt : <strong>{ref}</strong> (conservez-la).</small>}
      </p>
    </form>
  )
}
