// Pochette : si une vraie cover existe (image auto-hébergée, voir data/covers.json),
// on l'affiche en niveaux de gris + voile couleur d'accent (mix-blend multiply)
// → duotone rouge #DB0000 / noir (ou #343434 en thème mono), cohérent avec le DS.
// Sinon fallback 100 % vectoriel / tramé (dithering bichromie), aucun fichier lourd.
export default function Cover({ label, href, ariaLabel, dithered = true, image = null }) {
  const visual = image ? (
    <div className="image-container is-product cover-img-wrap">
      <img src={image} alt="" loading="lazy" decoding="async" className="cover-img" />
      <span className="cover-tint" aria-hidden="true"></span>
    </div>
  ) : (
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
        aria-label={ariaLabel ? `${ariaLabel} (s'ouvre dans un nouvel onglet)` : undefined}
      >
        {visual}
      </a>
    )
  }
  return visual
}
