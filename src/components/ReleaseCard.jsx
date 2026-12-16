import { artistes, covers, formatDate } from '../data.js'
import AudioPlayer from './AudioPlayer.jsx'
import Cover from './ui/Cover.jsx'
import Button from './ui/Button.jsx'
import Label from './ui/Label.jsx'

export default function ReleaseCard({ release, cols = 'col-25 col-33-pc-small col-50-sp' }) {
  const { title, artist, date, type, note, links } = release
  const mainLink = links.listen || links.bandcamp || links.clip
  const artistObj = artistes.find((a) => a.name === artist)
  // Extrait audio 30 s si dispo (lien_preview), sinon lien d'écoute / Bandcamp
  const previewSrc = links.preview || links.listen
  // CTA harmonisés : sortie à venir -> « Précommander », sortie dispo -> « Écouter »
  const isUpcoming = date && new Date(`${date}T12:00:00`) > new Date()
  const bandcampLabel = isUpcoming ? 'Précommander' : 'Écouter sur Bandcamp'

  return (
    <article className={`${cols} release`}>
      <Cover
        label={artist}
        href={mainLink}
        image={covers[release.id] || (artistObj ? covers[`artist:${artistObj.id}`] || null : null)} // cover de la sortie, sinon cover de l'artiste
        ariaLabel={`${artist} \u2014 ${title} : \u00e9couter`}
      />
      <div className="__row textsize-regular-lh-small">
        <p className="____row release-title"><strong>{title}</strong> / {artist}</p>
        <p className="____row textsize-small">
          {[type, formatDate(date) || 'À venir'].filter(Boolean).join(' — ')}
          {artistObj?.genre && <> — <Label>{artistObj.genre}</Label></>}
        </p>
        {note && <p className="____row">{note}</p>}
        <ul className="____row release-links">
          {previewSrc && (
            <li>
              <AudioPlayer
                src={previewSrc}
                label={`${title} (extrait)`}
                externalLabel={`\u00c9couter ${title} \u2014 ${artist}`}
                href={mainLink}
              />
            </li>
          )}
          {links.clip && (
            <li><Button href={links.clip} target="_blank" rel="noopener noreferrer">Clip</Button></li>
          )}
          {links.bandcamp && (
            <li><Button href={links.bandcamp} target="_blank" rel="noopener noreferrer">{bandcampLabel}</Button></li>
          )}
        </ul>
      </div>
    </article>
  )
}
