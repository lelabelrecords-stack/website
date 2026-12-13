// Pochette 100 % vectorielle / tramée (dithering bichromie) : aucun fichier image lourd.
export default function Cover({ label, href, ariaLabel, dithered = true }) {
  const visual = (
    <div className={`image-container is-product cover--red${dithered ? ' is-dithered' : ''}`}>
      <span className="image-label">{label}</span>
    </div>
  )

  if (href) {
    return (
      <a
        className="hover-image display-block"
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={ariaLabel}
      >
        {visual}
      </a>
    )
  }
  return visual
}
