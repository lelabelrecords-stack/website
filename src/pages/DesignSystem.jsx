import { useEffect, useState } from 'react'
import { usePageMeta } from '../seo.js'
import Hero from '../components/ui/Hero.jsx'
import Lead from '../components/ui/Lead.jsx'
import Button from '../components/ui/Button.jsx'
import Label from '../components/ui/Label.jsx'
import Tab from '../components/ui/Tab.jsx'
import Cover from '../components/ui/Cover.jsx'
import Logo from '../components/ui/Logo.jsx'
import { ICONS } from '../components/icons.jsx'
import ListItem from '../components/ui/ListItem.jsx'
import BusinessCard from '../components/ui/BusinessCard.jsx'
import vcards from '../../data/vcards.json'
import { config } from '../data.js'

function PropsTable({ rows }) {
  return (
    <table className="ds-table __row">
      <caption className="ds-block-label">Spécifications</caption>
      <thead>
        <tr><th scope="col">Prop</th><th scope="col">Type</th><th scope="col">Rôle</th></tr>
      </thead>
      <tbody>
        {rows.map(([p, t, r]) => (
          <tr key={p}><td><code>{p}</code></td><td>{t}</td><td>{r}</td></tr>
        ))}
      </tbody>
    </table>
  )
}

function Regles({ faire, eviter }) {
  return (
    <div className="ds-rules __row">
      <div className="ds-rule ds-rule--do">
        <p className="ds-block-label">À faire</p>
        <p>{faire}</p>
      </div>
      <div className="ds-rule ds-rule--dont">
        <p className="ds-block-label">À éviter</p>
        <p>{eviter}</p>
      </div>
    </div>
  )
}

function Code({ children }) {
  return (
    <div className="__row">
      <p className="ds-block-label">Exemple</p>
      <pre className="ds-code"><code>{children}</code></pre>
    </div>
  )
}

const TOC = [
  ['ds-principes', 'Principes'],
  ['ds-couleur', 'Couleur'],
  ['ds-typo', 'Typographie'],
  ['ds-grille', 'Grille & espacements'],
  ['ds-mobile', 'Déclinaison mobile (≤ 767px)'],
  ['ds-visuels', 'Visuels'],
  ['ds-marque', 'Marque (logo)'],
  ['ds-icones', 'Iconographie'],
  ['ds-motion', 'Motion'],
  ['ds-tokens', 'Tokens (référence)'],
  ['ds-composants', 'Composants'],
  ['ds-etats', 'États & interactions'],
  ['ds-patterns', 'Patterns'],
  ['ds-cartes', 'Anatomie des cartes'],
  ['ds-forms', 'Formulaires'],
  ['ds-voix', 'Voix & contenu'],
  ['ds-a11y', 'Accessibilité'],
  ['ds-eco', 'Écoconception & perf'],
  ['ds-fichiers', 'Fichiers, nommage & kit média'],
  ['ds-storybook', 'Vitrine Storybook'],
  ['ds-guide', 'Ajouter un composant']
]

export default function DesignSystem() {
  usePageMeta('Design system — Le Label Records', 'Design system interne du site Le Label Records.', '/design-system')
  const [tab, setTab] = useState('actus')

  useEffect(() => {
    const robots = document.querySelector('meta[name="robots"]')
    if (robots) robots.setAttribute('content', 'noindex, nofollow')
  }, [])

  return (
    <>
      <Hero title="Design system" sub="Bible graphique & charte du label — visible uniquement en dev (npm run dev), non embarquée en prod : la vitrine publique vit sur Storybook." />
      <p className="_row textsize-regular-lh-small">
        <strong>Le Label Records</strong> : label indépendant à Nîmes, co-dirigé par Christophe et Roxane —
        cette page est la bible graphique du label (logo, couleurs, typo, composants, patterns, voix, fichiers) et le contrat interne pour que le site reste cohérent, accessible (WCAG AA) et économe (SVG + covers webp auto-hébergées, 1 police inlinée, 0 traceur)
        au fil des ajouts. Une seule source de vérité : tokens → partials → primitives ui/ → Storybook.
      </p>

      <div className="ds-layout _row">
        <aside className="ds-toc">
          <nav aria-label="Sommaire du design system">
            <p className="ds-toc-title">Sommaire</p>
            <ol className="ds-toc-list" role="list">
              {TOC.map(([id, label], i) => (
                <li key={id}>
                  <a href={`#${id}`}><span className="ds-toc-num">{String(i + 1).padStart(2, '0')}</span>{label}</a>
                </li>
              ))}
            </ol>
          </nav>
        </aside>
        <div className="ds-content">

      <section aria-labelledby="ds-principes" id="ds-principes" className="_row">
        <h2 id="ds-principes">Principes</h2>
        <ul className="_row">
          <ListItem><strong>Clarté</strong> — un seul <code>h1</code> par page, texte en couleur d'accent sur fond uni, chaque élément a un rôle évident.</ListItem>
          <ListItem><strong>Cohérence</strong> — tout passe par les tokens et les primitives <code>ui/</code> ; aucune valeur en dur dans une page.</ListItem>
          <ListItem><strong>Hiérarchie</strong> — la typographie fait le tri, niveaux h1→h4 sans saut : hero 900 géant (h1), h2 900 capitales ($fs-h2), h3 900 $fs-h3 1.125rem, h4 700, lead 900 fluide, corps 400, métadonnées small.</ListItem>
          <ListItem><strong>Accessibilité</strong> — WCAG AA : contraste mesuré, focus visible, clavier complet, ARIA sémantique, reduced-motion.</ListItem>
          <ListItem><strong>Écoconception</strong> — logo en SVG masque CSS, covers webp auto-hébergées (CSP <code>img-src 'self' data:</code>), 1 police inlinée, 0 traceur, poids mini, compression edge.</ListItem>
        </ul>
      </section>

      <section aria-labelledby="ds-couleur" id="ds-couleur" className="_row">
        <h2 id="ds-couleur">Couleur</h2>
        <div className="flex-container _row">
          <div className="col-25 col-50-sp">
            <div className="ds-swatch ds-swatch--accent" />
            <p className="____row textsize-small">--accent (défaut) <code>#DB0000</code></p>
          </div>
          <div className="col-25 col-50-sp">
            <div className="ds-swatch ds-swatch--mono" />
            <p className="____row textsize-small">--accent thème mono <code>#343434</code> (<code>html[data-theme='mono']</code>)</p>
          </div>
          <div className="col-25 col-50-sp">
            <div className="ds-swatch ds-swatch--bg" />
            <p className="____row textsize-small">--bg <code>#FFFFFF</code></p>
          </div>
          <div className="col-25 col-50-sp">
            <div className="ds-swatch" style={{ backgroundColor: 'var(--accent)', color: 'var(--on-accent)', lineHeight: '4rem', textAlign: 'center' }}>Aa</div>
            <p className="____row textsize-small">--on-accent <code>#FFFFFF</code> (texte sur fond plein)</p>
          </div>
        </div>
        <PropsTable
          rows={[
            ['Contraste accent/bg', '5.23:1', 'Passe AA texte normal (≥ 4.5:1)'],
            ['Contraste mono/bg', '12.45:1', 'Passe AAA'],
            ['Contraste on-accent/accent', '5.23:1 / 12.45:1', 'Texte sur bouton rempli / footer'],
            ['Thème', 'data-theme + localStorage', 'Bouton « Passer en mono / rouge » dans le header (pastille = couleur cible), anti-FOUC via theme.js']
          ]}
        />
        <Regles
          faire="utiliser uniquement var(--accent), var(--bg), var(--on-accent) — le thème suit partout, y compris le logo (masque CSS)."
          eviter="aucun code hex en dur dans un composant ou une page (les swatches de cette page sont la seule exception)."
        />
      </section>

      <section aria-labelledby="ds-typo" id="ds-typo" className="_row">
        <h2 id="ds-typo">Typographie</h2>
        <p className="_row textsize-small">
          Une seule police : <strong>Archivo Variable</strong> (graisses 100–900, 1 woff2 latin inliné en data URI dans le CSS).
          Base 12px (14px ≥ 1700px). Le display utilise la graisse 900 (<code>$font-black</code>).
        </p>
        <PropsTable
          rows={[
            ['$fs-hero', 'clamp(3.5rem, 15vw, 13rem)', 'h1.hero-title — 1 par page, via <Hero>'],
            ['$fs-lead', 'clamp(1.25rem, 2.6vw, 2rem)', 'chapô, via <Lead> (graisse 900, lh 1.15)'],
            ['$fs-h2', 'clamp(1.25rem, 2.6vw, 2rem)', 'h2 — titre de section : graisse 900 $font-black, capitales, lh 1.1 (mise en évidence 100 % typographique, sans filet)'],
            ['$fs-h3', '1.125rem', 'h3 — sous-section : graisse 900 $font-black, lh 1.15, sans capitales (reste sous le h2) ; h4 = 700 au niveau du corps'],
            ['$fs-card-title', '1.125rem', 'intitulé des cartes produit (.release-title : 900, capitales)'],
            ['$fs-image-label', 'clamp(0.9rem, 1.8vw, 1.4rem)', 'pastille Cover (.image-label : 900, capitales, ellipsis si trop long)'],
            ['$fs-regular', '1rem', 'corps de texte (lh $lh-regular 1.667)'],
            ['$fs-small', '0.83333rem', 'métadonnées, lh $lh-small 1.25 (0.66667rem / 1.08333 ≤ 767px via .textsize-small)']
          ]}
        />
        <p className="hero-title _row">Hero title</p>
        <Lead className="__row">Exemple de lead — graisse 900, taille fluide.</Lead>
        <h2 className="__row">h2 — titre de section (900, capitales)</h2>
        <h3 className="__row">h3 — sous-section (900, 1.25rem)</h3>
        <h4 className="__row">h4 — dernier niveau de titre (700, 1rem)</h4>
        <p className="__row">Paragraphe standard (Archivo 400, 1rem / 1.667).</p>
        <p className="__row textsize-regular-lh-small">textsize-regular-lh-small (1rem / 1.25).</p>
        <p className="__row textsize-small">textsize-small (0.83333rem / 1.25, 0.66667rem / 1.08333 ≤ 767px).</p>
        <Regles
          faire="choisir la taille dans l'échelle $fs-* et la graisse selon le rôle (900 = display uniquement)."
          eviter="aucune taille hors échelle, aucun font-size en dur, aucune deuxième police, aucun saut de niveau h1→h2→h3→h4."
        />
      </section>

      <section aria-labelledby="ds-grille" id="ds-grille" className="_row">
        <h2 id="ds-grille">Grille &amp; espacements</h2>
        <div className="flex-container _row">
          {[25, 25, 25, 25].map((c, i) => (
            <div key={i} className={`col-${c} col-50-sp`}>
              <div className="ds-box">col-{c}</div>
            </div>
          ))}
        </div>
        <PropsTable
          rows={[
            ['Gouttière $gut', '25px (12.5px ≤ 767px)', 'padding des .col-*, marge négative du .flex-container'],
            ['Colonnes', '.col-10…100', 'largeur en % + suffixes -pc-small (≤1280), -tablet (≤1023), -sp (≤767), -pc-large (≥1700)'],
            ['Breakpoints', '$sp 767 · $tablet 1023 · $pc-small 1280 · $pc-large 1700', 'toujours via les tokens, jamais de media query en dur'],
            ['Spacers $spaces', '.row 50 · ._row 25 · .__row 12.5 · .___row 8.3 · .____row 6.25 · ._____row 5 px', 'rythme vertical unique (padding-top)'],
            ['Séparation des blocs', 'jamais de <hr>', 'aucun filet horizontal : l\'espacement vertical suffit, via la classe spacer posée sur le bloc suivant (ex. section._row)']
          ]}
        />
        <Regles
          faire="espacer exclusivement avec les classes de $spaces posées sur le bloc suivant (section._row…), poser la grille avec .flex-container + .col-*."
          eviter="aucun margin/padding custom en px, aucun <hr> du tout (ni filet ni espaceur), aucune grille parallèle."
        />
      </section>

      <section aria-labelledby="ds-mobile" id="ds-mobile" className="_row">
        <h2 id="ds-mobile">Déclinaison mobile (≤ 767px, $sp)</h2>
        <p className="_row textsize-small">Récapitulatif de tout ce qui change réellement en mobile — ce n'est pas juste une mise à l'échelle :</p>
        <ul className="_row">
          <ListItem><strong>Grille</strong> : gouttière <strong>12.5px</strong> (25px desktop) ; toutes les grilles de cartes (<code>.artist-grid</code>, <code>.agenda-grid</code>, <code>.agenda-grid--past</code>) passent en <strong>1 colonne</strong>, gap conservé à 2.5rem ; <code>.artist-meta</code> en 1 colonne.</ListItem>
          <ListItem><strong>Typographie</strong> : <code>.textsize-small</code> passe à <strong>0.66667rem / 1.08333</strong> ; le wordmark home passe à <code>clamp(2.5rem, 13vw, 13rem)</code> avec <strong>2rem de marge latérale</strong> (3rem desktop) pour ne plus toucher les bords.</ListItem>
          <ListItem><strong>Header</strong> : padding <code>1rem 2.08333rem</code> ; <strong>fil d'ariane masqué</strong> (affiché seulement ≥ 768px) — navigation via le menu plein écran ; nom de la marque masqué (<code>.header-brand-name</code>), logo seul.</ListItem>
          <ListItem><strong>Accueil</strong> : les 4 icônes passent en <strong>grille 2×2</strong>, icônes <strong>112px</strong> (140px desktop), centrées, gap <code>2rem 1rem</code>.</ListItem>
          <ListItem><strong>Footer home</strong> : carte fixed toujours en bas à droite mais <strong>right 1rem / bottom 1rem</strong> (2.5rem / 1.5rem desktop) ; description masquée tant que « + Contacts &amp; infos » n'est pas déplié.</ListItem>
          <ListItem><strong>Interactions</strong> : le hover n'existe pas au tactile — chaque effet hover a son équivalent tap/focus (<code>:focus-visible</code>) ; le burst de particules reste actif au toucher tant que reduced-motion est désactivé.</ListItem>
          <ListItem><strong>Règle</strong> : toujours tester chaque nouvelle page en 375px de large (iPhone SE) — une règle cassée en mobile est une règle cassée, point.</ListItem>
        </ul>
      </section>

      <section aria-labelledby="ds-visuels" id="ds-visuels" className="_row">
        <h2 id="ds-visuels">Visuels</h2>
        <ul className="_row">
          <ListItem><strong>Logo</strong> : masque CSS (<code>.logo-svg</code>, suit var(--accent)) — 0 image.</ListItem>
          <ListItem><strong>Covers réelles</strong> : si une image existe (<code>data/covers.json</code> → <code>image</code> sur <code>Cover</code>, auto-hébergée, CSP <code>img-src 'self'</code>), elle est rendue en <strong>duotone accent</strong> (grayscale + voile multiply) ; <strong>au survol/focus, l'image originale réapparaît</strong> (grayscale + voile levés, transition 0.3s, désactivé en reduced-motion). Sinon fallback tramé bichromie (<code>.cover--red.is-dithered</code>, 0 poids).</ListItem>
          <ListItem><strong>Proportions</strong> : <code>.image-container</code> = 3:2 (bannière), <code>.is-product</code> = <strong>1:1 carré</strong> (carte produit). Contour 1px <code>.cover--red</code>, rempli au survol/focus (<code>.hover-image</code>).</ListItem>
          <ListItem><strong>Badge lien externe sur cover</strong> : <code>.hover-image[target='_blank']::after</code> absolu bas-droite, transparent, flèche 3em <code>#f9f4f4</code> + text-shadow (lisible sur le duotone), hors flux (ne bloque pas le contenu). aria-label « s'ouvre dans un nouvel onglet ».</ListItem>
          <ListItem><strong>Pastille</strong> : <code>.image-label</code> centrée sur le visuel = nom de l'artiste, en display (<code>$fs-image-label</code> clamp(1–1.75rem), graisse 900, capitales), ellipsis si dépassement (max-width 92 %).</ListItem>
          <ListItem><strong>SVG</strong> : minifiés (svgo), auto-hébergés, <code>stroke: currentColor</code> quand ils servent de masque.</ListItem>
        </ul>
        <Regles
          faire="tout visuel est un composant (Cover, Logo) ou un SVG vectoriel auto-hébergé."
          eviter="aucun asset externe (CSP img-src 'self' data:) : seules les covers webp de /assets/covers/ sont des <img>, jamais de JPG/PNG embarqué, aucun <img> sans alternative textuelle équivalente."
        />
      </section>

      <section aria-labelledby="ds-marque" id="ds-marque" className="_row">
        <h2 id="ds-marque">Marque (logo)</h2>
        <ul className="_row">
          <ListItem><strong>Charte graphique = ce DS</strong> : couleurs, typo, grille et logo y sont documentés ; les sources du logo se téléchargent ici.</ListItem>
          <ListItem><strong>Kit média — 2 couleurs officielles uniquement</strong> (rouge <code>#DB0000</code>, mono <code>#343434</code>), SVG + PNG 512/1024, fond transparent, aussi sur <code>/presse</code> : <a href="/assets/brand/logo-rouge.svg" download>SVG rouge</a> · <a href="/assets/brand/logo-mono.svg" download>SVG mono</a> · <a href="/assets/brand/logo-rouge-1024.png" download>PNG 1024 rouge</a> · <a href="/assets/brand/logo-mono-1024.png" download>PNG 1024 mono</a> (512 aussi).</ListItem>
          <ListItem><strong>Sources internes</strong> (masque CSS du site) : <a href="/assets/logo-contour-rouge.svg" download>logo-contour-rouge.svg</a> (<code>stroke: currentColor</code> → suit <code>var(--accent)</code>) · <a href="/assets/logo-contour-rouge-blanc.svg" download>logo-contour-rouge-blanc.svg</a> (blanc <code>#fff</code>, pour fond plein accent).</ListItem>
          <ListItem><strong>Variantes</strong> : rouge <code>#DB0000</code> sur blanc (défaut) · mono <code>#343434</code> (thème <code>data-theme</code>) · blanc sur fond accent (<code>.logo-svg--on-accent</code>). Dans le site, <code>&lt;Logo&gt;</code> suit <code>var(--accent)</code> via masque CSS.</ListItem>
          <ListItem><strong>Ratio</strong> : <code>viewBox 571.799 × 763.875</code>, toujours conservé (<code>aspect-ratio</code> dans logo.scss) — jamais de déformation.</ListItem>
          <ListItem><strong>Éco</strong> : le site n'embarque que du SVG + les covers webp. Les PNG du kit média ne sont téléchargés que sur demande (jamais chargés par les pages).</ListItem>
        </ul>
        <div className="flex-container _row">
          <div className="col-25 col-50-sp">
            <div className="ds-box"><div style={{ maxWidth: '6.66667rem', margin: '0 auto' }}><Logo /></div></div>
            <p className="____row textsize-small">Rouge sur blanc (défaut)</p>
          </div>
          <div className="col-25 col-50-sp">
            <div className="ds-box" style={{ backgroundColor: 'var(--accent)' }}><div style={{ maxWidth: '6.66667rem', margin: '0 auto' }}><Logo className="logo-svg--on-accent" label="Le Label Records — blanc sur fond accent" /></div></div>
            <p className="____row textsize-small">Blanc sur fond accent (.logo-svg--on-accent)</p>
          </div>
        </div>
        <Regles
          faire="dans le site : <Logo> uniquement. En externe (presse, partenaires) : télécharger le kit /assets/brand/ (2 couleurs × SVG/PNG), sur fond uni, ratio conservé."
          eviter="aucune recoloration hors var(--accent)/#fff, aucune déformation, ombre, arrondi, rotation ou contour modifié — aucun PNG/JPG embarqué dans les pages (les PNG du kit /assets/brand/ ne servent qu'au téléchargement)."
        />
        <h3 className="_row">Règles d'usage (charte)</h3>
        <ul className="_row">
          <ListItem><strong>Espace de protection</strong> : toujours réserver autour du logo un espace vide au moins égal au quart (25 %) de sa hauteur, de tous les côtés — aucun texte, filet ou visuel ne touche ce cadre.</ListItem>
          <ListItem><strong>Taille minimale</strong> : 24px de haut à l'écran (taille du logo header) ; 15 mm en print. En dessous, utiliser la version compacte si besoin, jamais une version déformée.</ListItem>
          <ListItem><strong>Fond</strong> : uniquement blanc <code>#FFFFFF</code> (rouge) ou fond plein accent (blanc, <code>.logo-svg--on-accent</code>). Jamais sur photo, dégradé ou couleur intermédiaire — si le fond est incertain, poser un à-plat blanc derrière.</ListItem>
          <ListItem><strong>Interdits</strong> : recolorier, étirer/compresser, incliner, ombrer, entourer, ajouter un effet, changer le contour, associer à un autre visuel dans le même cadre, l'utiliser comme favicon simplifié ou puce de liste.</ListItem>
          <ListItem><strong>Favicon & réseaux sociaux</strong> : <code>/favicon.svg</code>, <code>/apple-touch-icon.svg|png</code>, <code>/assets/og-image.svg|png</code> — versions officiels du logo, fournis tels quels, jamais recadrés.</ListItem>
        </ul>
      </section>

      <section aria-labelledby="ds-icones" id="ds-icones" className="_row">
        <h2 id="ds-icones">Iconographie</h2>
        <p className="_row textsize-small">
          4 icônes maison, viewBox <strong>80×80</strong>, formes géométriques pleines en <code>currentColor</code> (elles suivent le thème rouge/mono automatiquement) :
        </p>
        <div className="flex-container __row">
          {[['catalogue', 'Artists (45 tours)'], ['agenda', 'Agenda & Actus (étincelle)'], ['radio', 'Le Label² (ondes)'], ['label', 'Le Label (document)']].map(([k, name]) => (
            <div key={k} className="col-25 col-50-sp">
              <div className="ds-box" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <span style={{ width: '3rem', height: '3rem', display: 'inline-flex', color: 'var(--accent)' }}>{ICONS[k]}</span>
                <span className="textsize-small">{name}<br /><code>icons.jsx → '{k}'</code></span>
              </div>
            </div>
          ))}
        </div>
        <ul className="_row">
          <ListItem><strong>Source unique</strong> : <code>src/components/icons.jsx</code> (export <code>ICONS</code>) — utilisées par la home (<code>HomeIcons</code>, 140px desktop / grille 2×2 de 112px mobile) et le fil d'ariane du header (20px).</ListItem>
          <ListItem><strong>Accessibilité</strong> : toujours <code>aria-hidden="true"</code> quand un libellé texte visible accompagne l'icône ; sinon <code>role="img"</code> + <code>aria-label</code>.</ListItem>
          <ListItem><strong>Badge lien externe</strong> : ↗ (U+2197 + U+FE0E pour le glyphe monochrome) — inline après le texte des liens, coin bas-droite 3em sur les covers.</ListItem>
          <ListItem><strong>Nouvelle icône</strong> : même grille 80×80, forme pleine <code>currentColor</code>, pas de dégradé ni de contour double — elle hérite automatiquement du burst de particules.</ListItem>
        </ul>
      </section>

      <section aria-labelledby="ds-motion" id="ds-motion" className="_row">
        <h2 id="ds-motion">Motion</h2>
        <ul className="_row">
          <ListItem><strong>$dur = 0.2s</strong> : unique durée de transition de base (skip-link, hover boutons).</ListItem>
          <ListItem><strong>Covers</strong> : l'image originale réapparaît au survol/focus en <strong>0.3s</strong> (duotone : grayscale + voile multiply levés), désactivé en reduced-motion.</ListItem>
          <ListItem><strong>HomeIcons</strong> : burst radial de particules (canvas fixe éphémère, couleur <code>var(--accent)</code>) au survol de chaque icône, répété ~ toutes les 420 ms tant que le survol dure — désactivé si <code>prefers-reduced-motion</code>.</ListItem>
          <ListItem><strong>Carte footer (home)</strong> : déplaçable au pointer (drag), double-clic pour recentrer.</ListItem>
          <ListItem><strong>Scroll</strong> : <code>scroll-behavior: smooth</code>, désactivé si reduced-motion ; règle globale qui neutralise toutes les animations sous reduced-motion.</ListItem>
        </ul>
        <Regles
          faire="toute animation passe par $dur ou une keyframe documentée, et respecte reduced-motion."
          eviter="aucune transition/animation ad hoc, aucun effet qui ne peut pas être désactivé."
        />
      </section>

      <section aria-labelledby="ds-tokens" id="ds-tokens" className="_row">
        <h2 id="ds-tokens">Tokens — référence complète</h2>
        <p className="_row textsize-small">Source unique : <code>src/styles/tokens.scss</code>. Toute valeur répétée y naît, nulle part ailleurs.</p>
        <PropsTable
          rows={[
            ['--accent / --bg / --on-accent', 'CSS vars', '#DB0000 / #FFFFFF / #FFFFFF — thème mono #343434 via html[data-theme]'],
            ['$font / $font-black', 'font-family', 'Archivo (fallback système) / Archivo Variable 900 pour le display'],
            ['$sp / $tablet / $pc-small / $pc-large', 'breakpoints', '767 / 1023 / 1280 / 1700 px'],
            ['$gut', '25px (12.5px ≤ $sp)', 'gouttière de la grille'],
            ['$cols', 'liste 10…100', 'génère .col-10…100 + suffixes de breakpoints'],
            ['$spaces', 'map 6 paliers', 'génère .row (50px) … ._____row (5px) en padding-top'],
            ['$fs-hero / $fs-h2 / $fs-h3 / $fs-lead / $fs-regular / $fs-card-title / $fs-image-label / $fs-small', 'clamp / rem', 'échelle typographique (voir Typographie)'],
            ['$lh-regular / $lh-small', 'rem', '1.667rem / 1.25rem'],
            ['$bw', '1px', 'unique épaisseur de filet (cadres : Cover, boutons, pastille) — aucun <hr>, aucun filet de liste ; focus-visible : outline 2px + offset 2px'],
            ['$radius', '0', 'aucun arrondi, partout'],
            ['$z-header / $z-menu / $z-actions / $z-skip', '40 / 50 / 60 / 100', 'ordre des couches'],
            ['$dur', '0.2s', 'unique durée de transition']
          ]}
        />
      </section>

      <section aria-labelledby="ds-composants" id="ds-composants" className="_row">
        <h2 id="ds-composants">Composants (ui/)</h2>
        <p className="_row textsize-small">Chaque composant a un partial SCSS dédié (<code>styles/components/*.scss</code>) et une story Storybook.</p>

        <h3 className="_row">Hero</h3>
        <PropsTable rows={[
          ['title', 'node', 'contenu du seul h1.hero-title de la page'],
          ['sub', 'node (optionnel)', 'sous-titre hero-sub'],
          ['actions', 'node (optionnel)', 'CTA du hero, rendus dans .hero-actions (ex. accueil : « Voir les sorties », « Écouter le dernier épisode » en <Button>)']
        ]} />
        <Regles faire="un <Hero> par page, en premier dans #main ; sur l'accueil, des CTA via actions." eviter="jamais de deuxième h1, jamais de h1 hors <Hero>." />
        <Code>{'<Hero title="Sorties" />\n<Hero title={<>Le Label<br />Records</>} sub="Label indépendant — Nîmes, France" actions={<>\n  <Button to="/sorties">Voir les sorties</Button>\n  <Button href="https://…" target="_blank" rel="noopener noreferrer">Écouter le dernier épisode</Button>\n</>} />'}</Code>

        <h3 className="_row">Lead</h3>
        <PropsTable rows={[
          ['className', 'string', 'souvent un spacer (ex. _row)'],
          ['children', 'node', 'chapô de la page/section']
        ]} />
        <p className="__row"><Lead>Exemple vivant de Lead.</Lead></p>
        <Code>{'<Lead className="_row">Le roster du label.</Lead>'}</Code>

        <h3 className="_row">Button</h3>
        <p className="__row">
          <Button href="https://lelabelrecords.bandcamp.com/" target="_blank" rel="noopener noreferrer">Bandcamp</Button>{' '}
          <Button to="/contact">Contact</Button>
        </p>
        <PropsTable rows={[
          ['to', 'string', 'lien interne (Link)'],
          ['href', 'string', 'lien externe — avec target="_blank" rel="noopener noreferrer"'],
          ['className', 'string', 'variante (ex. dans .list-date)']
        ]} />
        <p className="__row textsize-small">
          États : contour 1px → rempli au survol/focus ; actif = rempli via <code>aria-current</code> / <code>aria-selected</code>.
          Cible ≈ 32px de haut (≥ 24px WCAG 2.5.8). Couleurs 100 % var(--*).
          Tout lien externe (<code>target="_blank"</code>) affiche automatiquement <strong>↗</strong> : en ligne après le texte pour un lien inline (règle globale <code>a[target='_blank']::after</code> dans base.scss), et dans le <strong>coin interne supérieur droit</strong> sur un <code>&lt;Button&gt;</code> (<code>.button[target='_blank']::after</code> positionné absolu dans button.scss, <code>line-height: 1</code>). Variante texte forcée <code>'\2197\FE0E'</code> (U+FE0E) : glyphe monochrome garanti, jamais de rendu emoji couleur sur mobile.
        </p>
        <Regles
          faire="toute action/lien de navigation passe par <Button> — y compris dans .release-links des cartes produit."
          eviter={'aucune ancre <code>className="button"</code> écrite à la main, aucun border-radius.'}
        />
        <Code>{'<Button to="/contact">Contact</Button>\n<Button href="https://lelabelrecords.bandcamp.com/" target="_blank" rel="noopener noreferrer">Bandcamp</Button>'}</Code>

        <h3 className="_row">Label</h3>
        <p className="__row"><Label>concert</Label> <Label filled>release</Label></p>
        <PropsTable rows={[
          ['filled', 'bool', 'version pleine (fond accent)'],
          ['children', 'node', 'texte de l\'étiquette — rendu précédé d\'un # automatique']
        ]} />
        <Regles faire="pour les catégories/étiquettes ; inline-block + vertical-align: middle, donc toujours aligné avec un <Button> inline sur la même ligne (ex. .list-date)." eviter="jamais comme bouton cliquable (pas de onClick sur un Label)." />

        <h3 className="_row">Tab</h3>
        <div className="tabs __row" role="tablist" aria-label="Démo onglets">
          <Tab selected={tab === 'actus'} controls="ds-panel" onClick={() => setTab('actus')}>Actus</Tab>
          <Tab selected={tab === 'events'} controls="ds-panel" onClick={() => setTab('events')}>Événements</Tab>
        </div>
        <p className="__row textsize-small" id="ds-panel" role="tabpanel">
          Onglet actif : <strong>{tab}</strong> — naviguez au clavier avec les flèches ← → ↑ ↓ (roving tabindex dans la primitive).
        </p>
        <Code>{'<div className="tabs" role="tablist" aria-label="Catégories">\n  <Tab selected={t === \'actus\'} controls="panel" onClick={() => setT(\'actus\')}>Actus</Tab>\n</div>'}</Code>
        <PropsTable rows={[
          ['selected', 'bool', 'aria-selected + tabIndex 0 (les autres -1)'],
          ['onClick', 'fn', 'sélection (activation automatique aussi via les flèches)'],
          ['controls', 'id', 'aria-controls → id du tabpanel']
        ]} />

        <h3 className="_row">ListItem</h3>
        <ul className="__row">
          <ListItem>Exemple d'élément de liste — croisillon « + » en tête, 1.5em 900 (<code>.list-item > :first-child::before</code>), aucun filet : le padding et le marqueur séparent les éléments (règle « sans limite visuelle ») ; en colonne, la gouttière .col-* est préservée (padding vertical en longhands, jamais de shorthand).</ListItem>
        </ul>
        <PropsTable rows={[['className', 'string', 'grille ex. col-50 col-100-sp']]} />
        <Code>{'<ul className="_row">\n  <ListItem className="col-50 col-100-sp">…</ListItem>\n</ul>'}</Code>

        <h3 className="_row">BusinessCard (carte de visite)</h3>
        <div className="__row" style={{ display: 'flex', flexWrap: 'wrap', gap: '25px' }}>
          {vcards.people.map((person) => (
            <BusinessCard key={person.slug} person={person} />
          ))}
        </div>
        <PropsTable rows={[
          ['person', 'objet', 'entrée de data/vcards.json : slug, first, last, fn, title, email, tel, telE164, url, qr — photo /vcard/<slug>.jpg, vCard /vcard/<slug>.vcf, QR /vcard/<slug>-qr.svg']
        ]} />
        <p className="__row textsize-small">
          Carte de visite digitale du label : contour 1px, photo carrée, nom en display, rôle, verbatim, contacts (email, tél, adresse, émission Le Label² sur Rayvox / Raje Radio / Radio Alliance+).
          CTA unique « Ajouter à mes contacts » = téléchargement du .vcf statique servi sur <code>/vcard/</code> (UTF-8 via <code>_headers</code>, <code>PHOTO</code> embarquée en base64 brut RFC 6350).
          Les pages statiques <code>/vcard/</code> (index + 2 cartes, copiées depuis le dépôt <code>vcard</code>) reprennent la même mise en page en HTML autonome.
          Chaque carte embarque aussi son <strong>QR code</strong> rouge #DB0000 (<code>/vcard/&lt;slug&gt;-qr.svg</code>) pointant vers <code>https://le-label.org/vcard/&lt;slug&gt;</code>.
        </p>
        <Regles
          faire="une carte par personne, CTA unique « Ajouter à mes contacts » vers /vcard/<slug>.vcf, plus le QR code /vcard/<slug>-qr.svg (rouge #DB0000) vers le-label.org/vcard/<slug>."
          eviter={'pas de second bouton « télécharger » (doublon), pas de lien de pied de carte, pas de génération côté client (le .vcf statique embarque déjà la photo).'}
        />
        <Code>{'<BusinessCard person={vcards.people[0]} />\n<BusinessCard person={vcards.people[1]} />'}</Code>

        <h3 className="_row">Cover (carte produit)</h3>
        <div className="flex-container __row">
          <div className="col-25 col-50-sp">
            <Cover label="Montevideo" href="https://lelabelrecords.bandcamp.com/" ariaLabel="Vision / Montevideo — écouter" />
            <p className="____row release-title"><strong>Vision</strong> / Montevideo</p>
            <p className="____row textsize-small">EP · 16 octobre 2026</p>
          </div>
          <div className="col-25 col-50-sp">
            <Cover label="KØRROBOR" />
            <p className="____row release-title"><strong>EP1</strong> / KØRROBOR</p>
            <p className="____row textsize-small">EP · 18 décembre 2026</p>
          </div>
        </div>
        <PropsTable rows={[
          ['label', 'string', 'pastille centrée = nom de l\'artiste (regroupe les sorties d\'un même artiste ; le type EP/Single/LP est en métadonnée, ligne « type · date »)'],
          ['href', 'string (optionnel)', 'rend la carte cliquable (hover fill)'],
          ['ariaLabel', 'string', 'obligatoire si href (la carte n\'a pas de texte visible)'],
          ['image', 'string (optionnel)', 'chemin local /assets/covers/… (voir data/covers.json) → rendu duotone, original au hover ; sinon fallback tramé']
        ]} />
        <Code>{'<Cover label="Montevideo" href="https://…" ariaLabel="Vision / Montevideo — écouter" />\n<Cover label="KØRROBOR" />'}</Code>

        <h3 className="_row">Logo</h3>
        <div className="__row" style={{ maxWidth: '8.33333rem' }}><Logo /></div>
        <PropsTable rows={[
          ['className', 'string', 'taille (ex. header-logo)'],
          ['label', 'string', 'aria-label (role="img")']
        ]} />
        <Code>{'<Logo />\n<Logo className="header-logo" />'}</Code>

        <h3 className="_row">HomeIcons (nav icônes de l'accueil)</h3>
        <p className="__row textsize-small">
          4 liens-icônes SVG inline (Accueil en texte seul, Artists, Agenda &amp; Actus, Le Label², Le Label — /catalogue s'appelle
          <strong>Artists</strong>), rangée à espacement égal (140px desktop, grille 2×2 de 112px centrée sur mobile),
          <strong>burst de particules</strong> au survol (canvas fixe z-90, <code>aria-hidden="true"</code>, pointer-events none).
        </p>
        <Code>{'<HomeIcons /> — src/components/HomeIcons.jsx (accueil uniquement)'}</Code>

        <h3 className="_row">DemoForm (formulaire de démo /le-label/demo)</h3>
        <PropsTable rows={[
          ['endpoint', 'string', "VITE_DEMO_FORM_URL || https://demo.le-label.org (Worker Cloudflare → stockage R2 UE + e-mail de confirmation Brevo)"],
          ['—', '—', "tous les champs obligatoires (artiste, e-mail, teaser ≥ 50 car., lien, fichier ≤ 50 Mo), labels explicites + required, statut aria-live, honeypot anti-spam, messages succès/erreur avec référence"]
        ]} />
        <Code>{'<DemoForm /> — src/components/DemoForm.jsx'}</Code>

        <h3 className="_row">Header</h3>
        <p className="__row textsize-small">
          Sticky, <strong>sans border-bottom</strong> (toutes pages). Deux navigations : <strong>fil d'ariane en ligne</strong>
          (<code>.breadcrumb-nav</code> : boutons icône 20px + libellé, page active remplie avec <code>aria-current="page"</code>,
          visible sur desktop, caché ≤ $sp où le menu plein écran suffit) et <strong>menu plein écran</strong> sur mobile
          (bouton <code>Menu</code> → <code>.site-nav.is-open</code>, dialog modal <code>role="dialog" aria-modal="true"</code>,
          page et footer <code>inert</code>, Échap ferme, focus sur le 1<sup>er</sup> lien puis rendu au bouton).
          <strong>Marque absente sur la home</strong> : <code>.header-brand</code> (logo + « Le Label Records ») n'est rendue
          que sur les pages internes (<code>!isHome</code> + classe <code>header--home</code> dans <code>Header.jsx</code>) ;
          seuil de scroll fixe <code>scrollY &gt; 120</code> (classe <code>is-scrolled</code>, aucune lecture de métriques de layout).
          Bouton thème « Passer en mono / rouge » à droite : pastille = couleur cible (<code>--toggle-target</code>),
          <code>aria-pressed</code>, aria-label contenant le texte visible ; au survol/focus, fond = couleur cible et texte = <code>var(--on-accent)</code>.
        </p>

        <h3 className="_row">Footer</h3>
        <p className="__row textsize-small"><strong>Inversé</strong> : fond <code>var(--bg)</code>, filet supérieur accent, liens en <code>var(--accent)</code> — plus de fond plein rouge. <strong>Compact</strong> : padding 2.08333rem (1.5rem ≤ 767px), deux colonnes équilibrées — nav en lignes resserrées à gauche, infos à droite (<code>.footer-info</code> : nom — baseline / adresse · email / liens externes depuis <code>config.social</code> + « Design system ↗ »), puis <code>.footer-bottom</code> (© + mention éco). <strong>Sur la home uniquement</strong> : la carte (<code>.footer-card--home</code>) est <strong>fixed en bas à droite</strong> (right 2.5rem / bottom 1.5rem ; mobile right 1rem / bottom 1rem), déplaçable au pointer (drag), double-clic pour recentrer ; la description reste masquée tant que « + Contacts &amp; infos » n'est pas déplié (<code>aria-expanded</code>, <code>.is-expanded</code>). Focus ring adapté (<code>#footer :focus-visible</code>). Masqué à l’impression (<code>print.css</code>).</p>
      </section>

      <section aria-labelledby="ds-etats" id="ds-etats" className="_row">
        <h2 id="ds-etats">États &amp; interactions (tous les composants)</h2>
        <PropsTable
          rows={[
            ['Repos', 'Button = contour 1px var(--accent), texte accent ; lien inline = texte souligné au survol uniquement', 'état par défaut, jamais de remplissage permanent hors page active'],
            ['Survol / focus-visible', 'fond plein var(--accent), texte var(--on-accent) ; focus = outline 2px + offset 2px en plus', 'les deux états ont le même rendu de fond (souris = clavier)'],
            ['Actif / courant', 'rempli permanent : <code>aria-current="page"</code> (nav), <code>aria-selected</code> (onglet), <code>aria-pressed="true"</code> (toggle thème)', 'toujours exposé en ARIA, jamais par la couleur seule'],
            ['Désactivé', 'opacité réduite + <code>disabled</code> / <code>aria-disabled</code>, non focusable', 'jamais de bouton sans destination (une actu sans lien = pas de bouton)'],
            ['Cover / visuel', 'repos = duotone accent (grayscale + voile multiply) ; survol/focus = image originale (0.3s) ; lien externe = badge ↗ bas-droite', 'le voile ne bloque jamais le contenu (hors flux, position absolue)'],
            ['Cibles tactiles', 'boutons ≈ 32px de haut (≥ 24px WCAG 2.5.8)', 'jamais plus petit, même en ligne de métadonnées']
          ]}
        />
        <Regles
          faire="tester chaque composant au clavier (Tab, Entrée, Échap) et au survol ; tout état doit exister visuellement ET en ARIA."
          eviter="aucun changement d'état invisible au clavier, aucune cible < 24px, aucun hover-only sur mobile (remplacé par le tap)."
        />
      </section>

      <section aria-labelledby="ds-patterns" id="ds-patterns" className="_row">
        <h2 id="ds-patterns">Patterns</h2>
        <ul className="_row">
          <ListItem><strong>Page type</strong> : <code>&lt;Hero&gt;</code> → <code>&lt;Lead&gt;</code> → sections <code>h2</code> séparées par l’espacement seul : classe spacer sur la section suivante (ex. <code>&lt;section className="_row"&gt;</code>) — jamais de <code>&lt;hr&gt;</code>.</ListItem>
          <ListItem><strong>Navigation</strong> : bouton Menu → dialog plein écran (voir Header) ; page active = remplie (<code>aria-current="page"</code>).</ListItem>
          <ListItem><strong>Fil d'actus</strong> : <code>ListItem</code> en 3 colonnes (<code>col-33 col-100-sp</code>), ligne <code>.list-date</code> en <strong>italique</strong> = date — <code>&lt;Label&gt;</code> — <code>&lt;Button&gt;</code> inline (Label et Button restent droits) Onglets = uniquement les catégories non vides (jamais d’onglet sans élément). Jamais d’événement passé dans le fil (helper <code>upcomingEvents</code>) et jamais de bouton sans lien (actu sans <code>link</code> = pas de bouton).</ListItem>
          <ListItem><strong>Carte produit / artiste / actu</strong> : <code>Cover</code> <strong>1:1</strong> carré + filet <code>border-top</code> posé <strong>sur le visuel</strong> (<code>.release &gt; .hover-image</code> / <code>.agenda-card-header</code>), titre 900 capitales, méta, liens en <code>&lt;Button&gt;</code> ; espacement entre cartes <code>2.5rem</code> (gap grille / margin-bottom), bloc texte collé au visuel (<code>padding-top: .25rem</code>).</ListItem>
          <ListItem><strong>Page artiste</strong> (<code>/artiste/:id</code>) : hero méta + h1 <code>clamp(3rem, 9vw, 8rem)</code> + cover 380px (même taille que la carte artiste), « Artist Info » (dl 3 col), bio, sorties, « Autres artistes » en h2.</ListItem>
          <ListItem><strong>Agenda</strong> : mod grid <code>.agenda-grid</code> 3 col (1 col mobile), mêmes cartes ; « Passés » = <code>.agenda-grid--past</code> 4 col, petites cartes <strong>sans visuel</strong>.</ListItem>
          <ListItem><strong>Dépôt de démo</strong> (<code>/le-label/demo</code>) : formulaire 100 % obligatoire (artiste, e-mail, teaser ≥ 50 car., lien, fichier ≤ 50 Mo), labels + required + <code>aria-live</code> statut + honeypot ; envoi vers Worker Cloudflare (R2 UE, mail de confirmation Brevo).</ListItem>
                    <ListItem><strong>Accueil (2026-12)</strong> : hero wordmark géant (marge 3rem desktop / 2rem mobile, 13vw mobile) + nav 4 icônes (140px desktop, 2×2 112px mobile, espacement égal, explosion de particules au hover — désactivée en reduced-motion) + carte footer déplaçable compacte (fixed bottom-RIGHT home).</ListItem>
          <ListItem><strong>Accueil (archive)</strong> : <code>&lt;Hero&gt;</code> avec <code>actions</code> (CTA) → fil d'actus (onglets, <code>flex-wrap</code> donc jamais de débordement mobile) → section « Sorties » titrée en h2 visible (<code>aria-labelledby="home-sorties"</code>) + 3 dernières sorties → bloc radio en 3 colonnes (<code>col-33</code>). La marque du header est masquée sur l’accueil (le hero porte déjà le wordmark).</ListItem>
          <ListItem><strong>Événements</strong> : sections « Prochains » / « Passés » (<code>upcomingEvents</code> / <code>pastEvents</code>) ; libellé de lien explicite via <code>eventLinkLabel</code> (« Billetterie » pour un concert, « Infos » sinon, <code>linkLabel</code> pour surcharger).</ListItem>
          <ListItem><strong>Radio</strong> : antennes en 3 colonnes (<code>flex-container</code> + <code>col-33 col-100-sp</code>, comme le bloc radio de l’accueil), bouton « Écouter sur &lt;diffuseur&gt; » par antenne ; les épisodes sont des cartes <code>.agenda-grid</code> (même pattern que l’agenda) avec cover <code>covers['radio:N']</code> + <code>AudioPlayer</code> (bouton « Écouter l’épisode » / lien externe).</ListItem>
          <ListItem><strong>Liens externes</strong> : <code>target="_blank"</code> + <code>rel="noopener noreferrer"</code> + ↗ automatique.</ListItem>
        </ul>
      </section>

      <section aria-labelledby="ds-cartes" id="ds-cartes" className="_row">
        <h2 id="ds-cartes">Anatomie des cartes</h2>
        <ul className="_row">
          <ListItem><strong>Carte artiste</strong> (<code>.artist-card</code>, /catalogue) : header avec <code>border-top</code> 1px accent + titre h2 900 capitales (<code>.artist-card-title</code>), genre en méta, puis <code>Cover</code> 1:1 (duotone, original au hover).</ListItem>
          <ListItem><strong>Carte agenda / actu / épisode</strong> (<code>.agenda-card</code>) : header <code>border-top</code> + méta (date · type) + titre h3 ; footer = description + lien <code>&lt;Button&gt;</code> + <code>Cover</code> 1:1 (visuel artiste ou <code>radio:N</code>). Événements passés = <code>.agenda-card--mini</code>, sans visuel, grille 4 col.</ListItem>
          <ListItem><strong>Carte sortie</strong> (<code>.release</code>) : le <code>border-top</code> est posé sur le lien cover (<code>.release &gt; .hover-image</code>, jamais sur l'article — il fait alors la largeur du visuel, pas de la gouttière) ; bloc texte collé au visuel (<code>padding-top: .25rem</code>), titre <code>.release-title</code> « <strong>type</strong> / artiste », méta « type — date — #genre », description, <code>.release-links</code> en <code>&lt;Button&gt;</code> ; espacement entre cartes <strong>2.5rem</strong>.</ListItem>
          <ListItem><strong>Grilles</strong> : <code>.artist-grid</code> et <code>.agenda-grid</code> en 3 colonnes (1 col ≤ 767px), <code>gap: 2.5rem</code> — les filets ne se touchent jamais.</ListItem>
        </ul>
      </section>

      <section aria-labelledby="ds-forms" id="ds-forms" className="_row">
        <h2 id="ds-forms">Formulaires</h2>
        <ul className="_row">
          <ListItem><strong>Labels visibles et explicites</strong> pour chaque champ, liés via <code>htmlFor</code>/<code>id</code> — jamais de placeholder faisant office de label.</ListItem>
          <ListItem><strong>Champs obligatoires</strong> : <code>required</code> + indication « (obligatoire) » dans le label + <code>aria-describedby</code> pour les contraintes (ex. « teaser : 50 caractères min. », « fichier : 50 Mo max »).</ListItem>
          <ListItem><strong>Statut</strong> : région <code>aria-live="polite"</code> annonçant envoi en cours, succès (avec référence de dépôt) ou erreur explicite, champ par champ si besoin (<code>aria-invalid</code> + message relié).</ListItem>
          <ListItem><strong>Anti-spam</strong> : honeypot caché (<code>aria-hidden</code>, jamais rempli par un humain).</ListItem>
          <ListItem><strong>Référence</strong> : <code>&lt;DemoForm /&gt;</code> sur <code>/le-label/demo</code> — tous champs obligatoires (artiste, e-mail, teaser ≥ 50 car., lien, fichier ≤ 50 Mo), envoi vers le Worker Cloudflare (<code>VITE_DEMO_FORM_URL</code> || demo.le-label.org) : stockage R2 UE + e-mail de confirmation Brevo à l'émetteur.</ListItem>
          <ListItem><strong>Focus</strong> : premier champ en erreur reçoit le focus après une soumission invalide ; focus jamais supprimé (outline 2px + offset 2px).</ListItem>
        </ul>
      </section>

      <section aria-labelledby="ds-voix" id="ds-voix" className="_row">
        <h2 id="ds-voix">Voix &amp; contenu</h2>
        <ul className="_row">
          <ListItem><strong>Ton</strong> : direct, humain, sans jargon marketing — on parle aux artistes et au public comme en vrai.</ListItem>
          <ListItem><strong>Intitulés d'action explicites</strong> : « Voir les sorties », « Écouter sur Rayvox », « Billetterie », « Passer en mono », « Envoyer une démo » — jamais « cliquez ici », jamais « Lien ».</ListItem>
          <ListItem><strong>Jamais de bouton sans destination</strong> : une actu sans lien n'a pas de bouton.</ListItem>
          <ListItem><strong>Catégories</strong> : toujours préfixées d'un # (rendu par <code>&lt;Label&gt;</code>), jamais déguisées en boutons.</ListItem>
          <ListItem><strong>Dates</strong> : format fr-FR, « À venir » sans date ; tri chronologique inverse, les sans-date en dernier.</ListItem>
          <ListItem><strong>Contenu éditable</strong> : tout vient des JSON de <code>data/</code> (filtrés par <code>visible()</code>), jamais en dur dans les pages.</ListItem>
          <ListItem><strong>Liens descriptifs</strong> : le texte du lien dit l'action, jamais d'URL nue.</ListItem>
          <ListItem><strong>Liens externes explicites</strong> : badge ↗ + « (s'ouvre dans un nouvel onglet) » en aria-label / sr-only (<code>Button</code> ajoute le sr-only automatiquement) ; libellés du type « Lire l'actu « … » ».</ListItem>
          <ListItem><strong>Jamais de lien vers le site lui-même</strong> : un lien interne sans plus-value est retiré (champ lien vidé dans Notion + data).</ListItem>
        </ul>
      </section>

      <section aria-labelledby="ds-a11y" id="ds-a11y" className="_row">
        <h2 id="ds-a11y">Accessibilité (checklist WCAG AA)</h2>
        <ul className="_row">
          <ListItem>Landmarks : <code>header / nav aria-label / main#main / footer</code> (pas d'aside) + skip-link « Aller au contenu » vers <code>#main tabIndex={-1}</code>.</ListItem>
          <ListItem>1 seul <code>h1.hero-title</code> par page ; sections nommées (<code>aria-labelledby</code>). ; hiérarchie h1→h4 respectée, sans saut de niveau.</ListItem>
          <ListItem><code>:focus-visible</code> partout (outline 2px + offset 2px, couleur adaptée dans le footer) ; cibles ≥ 24px.</ListItem>
          <ListItem>Contraste : accent/bg 5.23:1 (AA), mono/bg 12.45:1 (AAA).</ListItem>
          <ListItem>Clavier complet : menu (focus 1<sup>er</sup> lien, Échap, retour du focus, <code>inert</code> derrière), onglets (roving tabindex + flèches), tous les liens atteignables.</ListItem>
          <ListItem>États exposés uniquement en ARIA : <code>aria-current / aria-selected / aria-pressed / aria-expanded / aria-modal</code>.</ListItem>
          <ListItem><code>prefers-reduced-motion</code> respecté globalement (animations, scroll, burst de particules, transition 0.3s des covers).</ListItem>
          <ListItem>Contenus décoratifs masqués : canvas de particules <code>aria-hidden</code>, logo <code>aria-hidden</code> (nom visible à côté).</ListItem>
          <ListItem>Liens externes : ↗ automatique sur <code>target="_blank"</code> + « (s'ouvre dans un nouvel onglet) » en aria-label / sr-only ; sur les covers, badge ↗ coin bas-droite (fond transparent, #f9f4f4 + text-shadow pour le contraste sur le duotone).</ListItem>
          <ListItem>0 cookie / 0 traceur ; préférence de thème en localStorage uniquement.</ListItem>
          <ListItem>Formulaires : labels explicites, champs obligatoires (<code>required</code>), <code>aria-describedby</code>, statut <code>aria-live</code>, honeypot, message succès/erreur avec référence.</ListItem>
          <ListItem>Audit <strong>axe-core 2026-12-16</strong> : 0 violation sur les 9 pages (dernier correctif : aria-label du toggle thème aligné sur son texte visible). Panneau <strong>a11y (axe)</strong> dans Storybook sur chaque story.</ListItem>
        </ul>
      </section>

      <section aria-labelledby="ds-eco" id="ds-eco" className="_row">
        <h2 id="ds-eco">Écoconception &amp; perf</h2>
        <ul className="_row">
          <ListItem><strong>Visuels 100 % auto-hébergés</strong> : logo SVG en masque CSS (suit le thème) ; covers réelles en webp compressé dans <code>public/assets/covers/</code> (CSP <code>img-src 'self' data:</code>, <code>loading="lazy"</code>, rendu duotone en CSS donc un seul asset) ; fallback tramé bichromie 0 poids ; SVG minifiés (svgo).</ListItem>
          <ListItem><strong>1 seule police</strong> : Archivo Variable latin, inlinée en data URI dans le CSS au build (<code>assetsInlineLimit: 64 Ko</code>) — aucune requête font, donc aucune ressource « compressible » à signaler (RWEB_0076). Garde-fou CI : <code>scripts/budget.mjs</code> échoue si un fichier <code>.woff2/.woff/.ttf/.otf/.eot</code> est présent dans <code>dist/</code>.</ListItem>
          <ListItem><strong>Zéro traceur / cookie / mesure d'audience</strong> ; le choix de thème reste en localStorage côté client.</ListItem>
          <ListItem><strong>Tout est auto-hébergé</strong> (CSS, JS, police, SVG) : aucune requête externe au runtime.</ListItem>
          <ListItem><strong>Compression</strong> (RWEB_0076) : gzip/brotli automatique à l'edge Cloudflare Pages sur tout le texte (HTML, CSS, JS, SVG, XML, txt) ; assets minifiés par Vite ; jamais de fichier police servi séparément (data URI).</ListItem>
          <ListItem><strong>Impression</strong> (RWEB_0031) : <code>public/print.css</code> lié par <code>&lt;link rel="stylesheet" media="print"&gt;</code> dans <code>index.html</code> — masque header, footer, barre latérale, menu plein écran, boutons et images ; contenu en noir sur blanc, sans fond (économie d'encre).</ListItem>
          <ListItem><strong>Budget de poids</strong> (build prod) : Budgets 2026-12-16 (build prod) : JS 96,0 Ko gzip (limite 100), CSS 40,6 Ko gzip (limite 45, police incluse), HTML 1,1 Ko (limite 4), dist 516,3 Ko brut (limite 520) — <code>npm run test:budget</code>.</ListItem>
          <ListItem><strong>Sécurité</strong> : <code>_headers</code> — CSP strict, HSTS, nosniff, frame-ancestors 'none' ; <code>security.txt</code> (RFC 9116) ; <code>npm audit</code> bloquant en CI (0 vulnérabilité).</ListItem>
          <ListItem><strong>CI bloquante</strong> : budgets de poids (<code>scripts/budget.mjs</code>), tests Storybook (addon-vitest + play), Lighthouse + budgets (<code>lighthouse-budget.json</code> : 0 font externe, 0 third-party).</ListItem>
        </ul>
      </section>

      <section aria-labelledby="ds-fichiers" id="ds-fichiers" className="_row">
        <h2 id="ds-fichiers">Fichiers, nommage &amp; kit média</h2>
        <ul className="_row">
          <ListItem><strong>Arborescence assets</strong> (tout est auto-hébergé, CSP <code>img-src 'self' data:</code>) : <code>/assets/brand/</code> (kit logo 2 couleurs), <code>/assets/covers/</code> (covers webp), <code>/assets/logo-contour-rouge.svg</code> + <code>-blanc.svg</code> (masques CSS du site), <code>/favicon.svg</code>, <code>/apple-touch-icon.svg|png</code>, <code>/assets/og-image.svg|png</code>.</ListItem>
          <ListItem><strong>Covers</strong> : clé dans <code>data/covers.json</code> (<code>sortie-slug</code>, <code>artist:slug</code>, <code>radio:N</code>) → fichier <code>/assets/covers/&lt;clé&gt;.webp</code> (compressé, carré 1:1 recommandé). Le JSON est édité à la main — les covers ne passent PAS par Notion.</ListItem>
          <ListItem><strong>Nommage</strong> : kebab-case partout (<code>k0rrobor.webp</code>, <code>logo-rouge-1024.png</code>, slugs d'artistes/sorties) ; un slug = une clé covers.json = une page <code>/artiste/&lt;slug&gt;</code>.</ListItem>
          <ListItem><strong>Kit média externe</strong> : téléchargeable sur <code>/presse</code> et depuis la section Marque — 2 couleurs officielles uniquement (<code>#DB0000</code> / <code>#343434</code>), SVG + PNG 512/1024, fond transparent. Ne jamais hotlinker les assets du site : les télécharger.</ListItem>
          <ListItem><strong>Ajout d'un asset</strong> : webp/svg optimisé (sharp/svgo), poids mini, <code>loading="lazy"</code>, puis build + <code>npm run test:budget</code> (le budget ignore les sous-dossiers de <code>dist/assets</code> mais compte le total).</ListItem>
        </ul>
      </section>

      <section aria-labelledby="ds-storybook" id="ds-storybook" className="_row">
        <h2 id="ds-storybook">Vitrine Storybook</h2>
        <p className="_row textsize-regular-lh-small">
          Les primitives <code>ui/</code> sont servies en stories isolées (Storybook 10 + addon a11y + pages docs auto)
          sur GitHub Pages, hors du domaine principal (noindex) :
          <a href={config.design_system_url} target="_blank" rel="noopener noreferrer">lelabelrecords-stack.github.io/website</a>
          — référencée depuis le pied de page du site, au même niveau que les liens externes (ligne <code>.footer-info</code>, URL dans <code>config.design_system_url</code>).
          Toute la vitrine est aux couleurs de la charte : manager via `.storybook/manager.js` (`create()` de `storybook/theming/create` : primaire <code>#DB0000</code>, secondaire <code>#343434</code>, fonds blancs, filet <code>#DB0000</code>, marque « Le Label Records — Design system » + <code>/assets/brand/logo-mono.svg</code>) renforcé par `.storybook/manager-head.html` (sidebar blanche, liens mono, sélection rouge, barre blanche filetée) ; pages docs via `parameters.docs.theme` + `.storybook/preview-head.html` (titres/liens/code/tableaux en rouge sur blanc, favicon `/favicon.svg`, fond canvas blanc via `backgrounds`).
          Local : <code>npm run storybook</code> → http://localhost:6006 · build :
          <code>npm run build-storybook</code> → <code>storybook-static/</code> (déployé par
          <code>.github/workflows/storybook-pages.yml</code>).
        </p>
      </section>

      <section aria-labelledby="ds-guide" id="ds-guide" className="_row">
        <h2 id="ds-guide">Ajouter un composant</h2>
        <ol className="_row">
          <ListItem>1. Token dans <code>tokens.scss</code> si valeur réutilisable (couleur, taille, espace, z-index…).</ListItem>
          <ListItem>2. Partial <code>src/styles/components/x.scss</code> + <code>@use</code> dans <code>main.scss</code>.</ListItem>
          <ListItem>3. Primitive <code>src/components/ui/X.jsx</code> (props explicites, états ARIA, aucune classe magique).</ListItem>
          <ListItem>4. Story dans <code>src/components/ui/&lt;X&gt;.stories.jsx</code> (ou <code>src/stories/</code> pour les pages) + documentation dans cette page (rôle, props, états, a11y, règles).</ListItem>
          <ListItem>5. Vérifier : <code>npm run build</code> (le DS ne doit PAS apparaître dans le bundle prod) + <code>npm run build-storybook</code> + rendu SSR des routes (1 <code>h1.hero-title</code> par page).</ListItem>
        </ol>
      </section>
        </div>
      </div>
    </>
  )
}
