import { useEffect, useRef, useState } from 'react'
import Button from './ui/Button.jsx'

const AUDIO_EXT = /\.(mp3|ogg|opus|m4a|wav)(\?|#|$)/i

/**
 * Lecteur audio ultra-léger et éco-conçu :
 * - aucun chargement avant le clic (preload="none", src posée seulement à la lecture)
 * - <audio> natif quand la source est un fichier audio (ex. extrait 30 s MP3/OGG compressé)
 * - sinon, repli sur le lien externe (ex. page de l'épisode sur Rayvox)
 */
export default function AudioPlayer({ src, label, externalLabel, href, className = '' }) {
  const [playing, setPlaying] = useState(false)
  const [started, setStarted] = useState(false)
  const audioRef = useRef(null)

  const isAudioFile = AUDIO_EXT.test(src || '')

  useEffect(() => {
    const el = audioRef.current
    if (!el) return
    const onEnd = () => setPlaying(false)
    el.addEventListener('ended', onEnd)
    el.addEventListener('pause', onEnd)
    return () => {
      el.removeEventListener('ended', onEnd)
      el.removeEventListener('pause', onEnd)
    }
  }, [started])

  if (!isAudioFile) {
    // Pas de fichier audio : bouton explicite vers la plateforme d'écoute
    return (
      <Button href={href || src} target="_blank" rel="noopener noreferrer" className={className}>
        {externalLabel || `Écouter ${label ? `— ${label}` : ''}`}
      </Button>
    )
  }

  const toggle = () => {
    const el = audioRef.current
    if (!el) return
    if (playing) {
      el.pause()
      setPlaying(false)
    } else {
      if (!started) {
        el.src = src // chargement différé au premier clic uniquement
        setStarted(true)
      }
      el.play()
      setPlaying(true)
    }
  }

  return (
    <span className={`audio-player${className ? ` ${className}` : ''}`}>
      <button
        type="button"
        className="button audio-play"
        onClick={toggle}
        aria-pressed={playing}
        aria-label={playing ? `Mettre en pause ${label || ''}` : `Lecture ${label ? `— ${label}` : ''}`}
      >
        {playing ? 'Pause' : 'Lecture'}
      </button>
      {started && <audio ref={audioRef} preload="none" aria-label={label} />}
    </span>
  )
}
