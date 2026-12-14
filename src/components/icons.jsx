// Icônes 80x80 partagées (home + fil d'ariane header), style minimaliste façon mad.ac
// Icônes 80x80 en SVG inline, style minimaliste "création" façon mad.ac :
// formes géométriques pleines en currentColor (s'adapte au thème rouge/mono)
// L'animation d'explosion échantillonne ces SVG : toute nouvelle forme est automatiquement "explosable".
export const ICONS = {
  // Catalogue = 45 tours : disque plein avec trou EXCENTRÉ (fill-rule evenodd) + sillon
  catalogue: (
    <svg viewBox="0 0 80 80" width="80" height="80" aria-hidden="true">
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M40 8a32 32 0 1 1 0 64 32 32 0 0 1 0-64ZM48 25a7 7 0 1 0 0 14 7 7 0 0 0 0-14Z"
      />
      <circle cx="40" cy="40" r="21" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.45" />
    </svg>
  ),
  // Agenda & Actus = étincelle 4 branches à côtés courbes (concaves), pleine
  agenda: (
    <svg viewBox="0 0 80 80" width="80" height="80" aria-hidden="true">
      <path
        fill="currentColor"
        d="M40 10C44 29 51 36 70 40 51 44 44 51 40 70 36 51 29 44 10 40 29 36 36 29 40 10Z"
      />
    </svg>
  ),
  // Le Label² (radio) = signal émis depuis un coin : carré plein + 3 quarts de cercle
  radio: (
    <svg viewBox="0 0 80 80" width="80" height="80" aria-hidden="true">
      <rect x="20" y="48" width="9" height="9" fill="currentColor" />
      <g fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round">
        <path d="M24.5 37a17 17 0 0 1 17 17" />
        <path d="M24.5 26a28 28 0 0 1 28 28" />
        <path d="M24.5 15a39 39 0 0 1 39 39" />
      </g>
    </svg>
  ),
  // Le Label = sticker carré à coin plié (pli rempli en haut à droite)
  label: (
    <svg viewBox="0 0 80 80" width="80" height="80" aria-hidden="true">
      <path
        d="M16 16h32l16 16v32H16Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <path d="M48 16l16 16H48Z" fill="currentColor" />
    </svg>
  )
}
