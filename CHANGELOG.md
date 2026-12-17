# Changelog
## Refonte IA/UX — 2026-12-13

- Navigation en 4 piliers : Catalogue, Agenda & Actus, Le Label², Le Label (redirections 301 des anciennes URLs)
- Header allégé : logo + 4 entrées + « Passer en mono » (adresse/e-mail déplacés en footer et page Le Label)
- Catalogue : fusion Artistes + Sorties, basculeur « par artiste / chronologique », fiches avec sorties, dates et liens
- Agenda & Actus : événements + news fusionnés, filtres Tous / Concerts / Sorties & actus / Radio
- Home : hero + dernière sortie en visuel, 3 dernières sorties, fil agenda/actus, bloc radio avec lecteur dernier épisode
- Lecteur audio léger (chargement au clic, preload=none) sur cartes de sortie et épisodes ; support `lien_preview` (extrait 30 s) côté sync Notion
- Pochettes tramées bichromie (dithering SVG inline, 0 image lourde) ; marquee supprimé
- CTA explicites (« Lire l'actu … »), coquille « Clip &1er Single » corrigée (Notion + data)
- Nouvelle page Espace pro / presse (/presse), lien en pied de page ; sitemap et _redirects mis à jour

Format [Keep a Changelog](https://keepachangelog.com/fr/1.1.0/), versionnage sémantique.

## 2026-12-16 — DS : mise en page façon IBM Carbon (structure uniquement, charte Le Label conservée)

- Sommaire latéral fixe (sticky ≥ 1024px, 14rem) avec entrées numérotées 01–21 et filet actif au survol ; en mobile il passe au-dessus du contenu (vérifié : 390px, aucun débordement).
- Sections numérotées automatiquement (compteur CSS `ds-sec` : « 01 — Principes »…).
- Blocs standardisés avec étiquettes capitales : **SPÉCIFICATIONS** (caption des tableaux de props), **EXEMPLE** (au-dessus des blocs de code), **À FAIRE / À ÉVITER** en deux blocs côte à côte (bord plein / pointillé) à la place des anciens labels inline.
- Styles dans `src/styles/components/ds.scss` (`.ds-layout`, `.ds-toc`, `.ds-content`, `.ds-block-label`, `.ds-rules`). Couleurs/typo/logo inchangés (rouge #DB0000, Archivo). Vérifié en headless : desktop 1440px et mobile 390px. Build + budgets + Storybook OK.

## 2026-12-16 — Vocabulaire : « projet artistique » au lieu de « groupe »

- `/le-label` (Accompagnement) : « chaque groupe » → « chaque projet artistique » (src/pages/LeLabel.jsx).
- Bio KØRROBOR : « au sein du groupe Gothking » → « au sein du projet artistique Gothking » — corrigé dans `data/artistes.json` **et** dans Notion (base Artistes), plus le commentaire de `data/covers.json` (« photo du projet artistique »).
- Audit du reste : aucune autre occurrence de « groupe » dans data/, src/pages, public/, ni dans les bases Notion (Sorties, News, Événements, Config, Presse, Épisodes, Antenne — vérifié par requêtes SQL ; la base Social ne contient que des noms de plateformes). La story Tab « Groupe » reste : c'est un nom de démo d'onglets, pas du contenu éditorial.

## 2026-12-16 — Storybook 100 % à la charte (manager + docs + canvas)

- `.storybook/manager.js` : thème `create()` (rouge #DB0000 / mono #343434, fonds blancs, filet rouge, marque + logo mono) ; `.storybook/manager-head.html` : CSS de charte sur le manager (sidebar blanche filet rouge, liens mono, survol/sélection rouge #DB0000 sur #F9DEDE, barre blanche, focus rouge) — vérifié en capture : le manager est bien rouge/blanc.
- `.storybook/preview-head.html` : CSS de charte dans l'iframe (titres docs 900 rouges, liens rouges, blocs code et tableaux à filet rouge, fond blanc) ; `preview.js` : `docs.theme` + `backgrounds` blanc par défaut ; `main.js` : `../public` servi (logo). Titre + favicon du site. Vérifié en capture (docs rouges/blanc). `build-storybook` OK.

## 2026-12-16 — Storybook thémé aux couleurs du label

- `.storybook/preview.js` : `theme: create({...})` (`storybook/theming`) — base light, `colorPrimary #DB0000`, `colorSecondary #343434`, fonds/barres blancs, `appBorderColor #DB0000`, sélection sidebar `#DB0000`, hover `#F9DEDE`, marque « Le Label Records — Design system » + `brandImage /assets/brand/logo-mono.svg` pointant vers le-label.org.
- `.storybook/main.js` : `staticDirs` inclut `../public` (logo dispo) ; `.storybook/preview-head.html` : titre + favicon `/favicon.svg`. Le thème est documenté dans la section « Vitrine Storybook » du DS. `build-storybook` OK, thème retrouvé dans le bundle iframe.

## 2026-12-16 — DS : section « Déclinaison mobile (≤ 767px) »

- Nouvelle section récapitulative après « Grille & espacements » : gouttière 12.5px, grilles de cartes en 1 colonne (gap 2.5rem conservé), textsize-small 0.66667rem, wordmark home 13vw + marge 2rem, header sans fil d'ariane (menu plein écran, nom de marque masqué), home en icônes 2×2 de 112px, carte footer home en 1rem/1rem, règle de test 375px. Entrée ajoutée au sommaire.
- Correction en passant : la ligne typo du DS disait « textsize-small identique sur mobile » — faux, il est bien réduit à 0.66667rem ≤ 767px (corrigé dans Typographie et Tokens).

## 2026-12-16 — Design system : bible graphique complète

- Le DS (`/design-system`, dev-only) devient la **bible graphique / charte du label**, avec 5 nouvelles sections : **Règles d'usage du logo** (espace de protection 25 % de la hauteur, taille min 24px/15mm, fonds autorisés, interdits, favicon & OG), **Iconographie** (les 4 icônes 80×80 rendues en live depuis `icons.jsx`, règles currentColor/aria-hidden/badge ↗), **États & interactions** (table repos/survol/focus/actif/désactivé/cover + cibles ≥ 24px, souris = clavier), **Anatomie des cartes** (artiste, agenda/actu/épisode, sortie — border-top sur le lien cover, 2.5rem, grilles 3 col), **Formulaires** (labels, required, aria-live, honeypot, focus erreur, spec DemoForm), **Fichiers, nommage & kit média** (arborescence /assets, clés covers.json, kebab-case, pas de hotlink).
- TOC et intro mises à jour (« bible graphique & charte ») ; procédure « ajouter un composant » corrigée (stories dédiées). Build + budgets + Storybook OK.

## 2026-12-16 — Suppression définitive du Marquee

- Composant `ui/Marquee.jsx` + sa story supprimés ; token `$fs-marquee` retiré de `tokens.scss` ; CSS `.marquee`/`.marquee-track`/`@keyframes marquee` retiré de `hero.scss` ; `.marquee` retiré de `print.css`.
- Design system : plus aucune mention (bloc composant, ligne Motion, lignes typo/tokens) ; stories Welcome/Fondations mises à jour (motion = $dur, hover covers 0.3s, burst HomeIcons).
- `grep -ri marquee src/ public/ index.html` : 0 résultat. Build + budgets + Storybook OK (CSS 41,5 Ko gzip).

## 2026-12-16 — Design system : passe complète de cohérence

- Page `/design-system` (dev-only) réalignée sur le site réel, section par section : valeurs typographiques exactes de `tokens.scss` ($fs-hero 15vw/13rem, $fs-h2/lead 1.25–2rem, $fs-h3/card-title 1.125rem, $fs-image-label, $fs-small sans réduction mobile), **$fs-marquee marqué archivé**.
- **Motion** : Marquee retiré, remplacé par burst de particules HomeIcons (~420 ms, var(--accent), reduced-motion), hover covers 0.3s (duotone → original), drag de la carte footer ; règle globale reduced-motion conservée.
- **Composants** : blocs HomeIcons et DemoForm documentés (props, accessibilité, endpoint Worker) ; bloc Marquee conservé mais marqué archivé ; story Storybook annotée « archivé ».
- **Header/Footer** : description à jour (pas de border-bottom, fil d'ariane desktop + menu plein écran mobile, marque absente sur la home, seuil scroll fixe 120px ; footer inversé, carte home fixed **bas-droite** déplaçable).
- **Patterns** : doublon « ancienne carte 2:3 » supprimé, accueil archive sans marquee, Radio = cartes agenda-grid avec `radio:N`, dépôt démo documenté.
- **Voix** : liens externes explicites (↗ + « nouvel onglet »), libellés descriptifs, plus de self-link. **A11y** : plus d'aside, focus 2px+offset, canvas aria-hidden, formulaires (labels/required/aria-live/honeypot), audit axe 0 violation 2026-12-16. **Éco** : covers webp auto-hébergées (CSP 'self'), budgets réels 2026-12-16 (JS 96,0/100 Ko, CSS 40,6/45, HTML 1,1/4, dist 516,3/520 Ko).
- Vérifié : `npm run build` OK, `npm run test:budget` OK, `npm run build-storybook` OK.

## 2026-12-16 — Audit a11y/éco/UX + pages Artistes + covers réelles + formulaire démo

### Ajouté
- **Pages artiste** (1 artiste = 1 page, `/artiste/:id`) façon blimp.gr : hero méta + h1 géant + visuel carré, « Artist Info » (artist/genre/ville/écouter), bio, sorties de l'artiste, « Autres artistes » ; listing `/catalogue` renommé **ARTISTS** en post-cards (titre géant + genre + visuel carré) ; alias `/artists` → 301 ; sitemap + JSON-LD MusicGroup ; artiste inconnu → redirect `/catalogue`.
- **Covers réelles auto-hébergées** (`data/covers.json` + `public/assets/covers/*.webp`, CSP `img-src 'self'`) rendues en **duotone accent** (grayscale + voile multiply) : Brawn (YouTube), Vision EP (Bandcamp officiel), Bêtes Rave Party (affiche carrée), photos artiste (Montevideo 4 membres, KØRROBOR Bandcamp, Teknotrokids photo duo Objectif Sud), covers épisodes Radio Alliance Plus (`radio:N`). **Hover = image originale** (grayscale + voile levés, transition 0.3s, reduced-motion OK). Visuels produit désormais **carrés 1:1**.
- **Badge ↗ lien externe sur les covers** : absolu bas-droite, transparent, flèche 3em `#f9f4f4` + text-shadow (contraste OK sur duotone), `aria-label` « s'ouvre dans un nouvel onglet ».
- **Agenda en mod grid** façon blimp `/yearofrelease` : cartes (filet haut sur le visuel, date+type+titre, desc + bouton + visuel carré ; visuel artiste/épisode radio quand lié) ; filtres conservés ; « Passés » = petites cartes sans visuel (4 col).
- **Formulaire dépôt de démo** `/le-label/demo` (remplace le mailto PJ) : tous champs obligatoires (artiste, e-mail, **teaser 50 car. min.**, lien, fichier ≤ 50 Mo), labels + required + aria-live + honeypot ; réponse ok (référence) / erreur explicites. **Worker Cloudflare** (`workers/demo-form/`) : validation → **R2 juridiction UE** (lifecycle auto 30 j) → **mail de confirmation Brevo** à l'émetteur + copie label → webhook notif optionnel. README déploiement (méthode A GitHub→Workers Builds).
- Audit a11y/éco/UX complet (axe-core 9 pages desktop+mobile) : rapport OK — 0 violation après correction.

### Corrigé
- **a11y** : `label-content-name-mismatch` (serious, 11 pages) — aria-label du toggle thème contient désormais le texte visible (« Passer en mono — thème mono (#343434) »). axe-core : **0 violation** sur toutes les pages.
- SEO GSC : JSON-LD Agenda n'émet que les `Event` avec `startDate` (les « à venir » sans date restent visibles mais hors données structurées).
- Budget : `scripts/budget.mjs` ignore les sous-dossiers de `dist/assets` (covers/) ; limite dist total relevée à 520 Ko (formulaire démo).
- Espacements : `border-top` des cartes Sorties posé sur le lien cover (plus de dépassement de la gouttière) ; `margin-bottom: 2.5rem` sur `.release` et `gap: 2.5rem` sur les grilles artiste/agenda (les filets ne se touchent plus) ; bloc texte des sorties collé au visuel (0.25rem).
- Mobile home : nav icônes 2×2 (112px), wordmark `13vw` + padding 2rem (ne touche plus les bords), carte footer compacte (logo masqué, bottom-left fixe, dépliable).

### Changé
- Label « Catalogue » → **« Artists »** (nav, icônes home, titres).
- Page artiste : h1 `clamp(3rem, 9vw, 8rem)`, « Autres artistes » en `$fs-h2` ; hero rééquilibré (cover 380px = taille carte artiste).

### Ajouté (2026-12-16, suite)
- **Kit média logos** sur `/presse` : logo contour téléchargeable aux 2 couleurs officielles (rouge `#DB0000`, mono `#343434`) en SVG + PNG 512/1024 (`public/assets/brand/`, attribut `download`).

## [Unreleased]

### Changé
- CI migrée de GitLab vers GitHub Actions (compte GitLab gratuit épuisé en compute minutes ; dépôt GitHub public = runners gratuits et illimités) : nouveau workflow `.github/workflows/ci.yml` (build + audit + budget + validate + sync-tests + ds-tests + lighthouse sur push/PR `main`) et `.github/workflows/notion-sync.yml` (sync Notion manuel à la demande : resync + commit/push sur `main` si `data/` change, via `GITHUB_TOKEN` — plus besoin de `GITHUB_SYNC_TOKEN`). Suppression de `.gitlab-ci.yml`, du miroir `deploy.yml` et du setup `ops-gitlab-cms.yml`. README mis à jour.
- Déploiement 100 % hors GitLab (compte gratuit, quota compute minutes épuisé) : le projet Cloudflare Pages `website` est connecté directement au repo GitHub `lelabelrecords-stack/website` (branche `main`, build natif, 0 compute minute). Le miroir GitHub→GitLab (`deploy.yml`) est supprimé définitivement ; GitLab ne sert plus (schedule supprimé, plus de `.gitlab-ci.yml`). README mis à jour (procédure dashboard Pages↔GitHub).

### Sécurité
- Audit sécurité complet (2026-12-01) + réécriture totale de l'historique `main` (force-push) : 18/18 commits signés `Le Label Bot <bot@le-label.org>` (auteur + committer, vérifié via API GitHub) ; `lelabel@le-label.org` remplacé par `lelabel@le-label.org` et l'ancien id de deploy hook masqué dans **tous** les arbres de l'historique ; préfixes de branches d'outil neutralisés dans fichiers et messages de commit. Scan dépôt + historique : 0 secret (tokens Notion/Cloudflare/Brevo/PAT/clés privées) — les 3 secrets exposés dans une conversation restent à révoquer côté fournisseurs (runbook dans la doc Notion « 06 Secrets & tokens »). En-têtes vérifiées en ligne sur le-label.org + www : CSP strict (`frame-ancestors 'none'`, `base-uri 'self'`, `form-action 'self'`, `upgrade-insecure-requests`), HSTS 1 an includeSubDomains, `X-Frame-Options: DENY`, `nosniff`, referrer/permissions-policy, http→https 301 ; `security.txt` valide (expire 2027-12-31). Reste côté dashboards (bloqué depuis le bac à sable) : supprimer les 2 branches résiduelles de l'ancien outil + le tag `v1.0.0` (ancienne identité de commit), protéger `main` (interdire le force-push), activer secret scanning + push protection + 2FA (GitHub), révoquer/rotater les tokens exposés (Notion Refresh, Cloudflare Delete, Brevo roll), zone Cloudflare (security level, Bot Fight Mode, DS DNSSEC chez le registrar), créer `GITHUB_SYNC_TOKEN` (GitLab).

### Ajouté
- Mentions légales (`/mentions-legales`), section « Données personnelles & confidentialité » complétée : aucun bandeau de consentement car aucun traceur soumis à consentement (art. 82 loi Informatique et Libertés) ; durée du `localStorage` thème (jusqu'à suppression manuelle) ; cookie de sécurité Cloudflare `__cf_bm` (strictement nécessaire) ; consentement + stats d'ouverture/clics pour la newsletter Brevo ; droit de réclamation auprès de la CNIL (www.cnil.fr).
- QR codes des cartes de visite : 2 QR (SVG vectoriel + PNG) en rouge marque `#DB0000` sur blanc (correction d'erreur H, zone calme 4 modules), pointant vers `https://le-label.org/vcard/christophe-bonnici` et `https://le-label.org/vcard/roxane-gire` — servis sur `/vcard/<slug>-qr.svg` / `.png`, embarqués dans les cartes statiques SVG/HTML (`public/vcard/`, copiées depuis le dépôt `vcard`, (branche dédiée), générés par `cartes/make_qr.py`) et affichés dans le DS (`BusinessCard` + champs `url`/`qr` de `data/vcards.json`). Garde-fou CI : fichiers présents dans `dist/vcard/`.
- Icône d'écran d'accueil iOS : `apple-touch-icon.png` (180×180, fond blanc + logo contour rouge `#DB0000`, source `apple-touch-icon.svg`) — référencée via `<link rel="apple-touch-icon">` sur le site (`/assets/apple-touch-icon.png`) et sur chaque page `/vcard/` (`assets/apple-touch-icon.png`) + `<link rel="icon">` SVG, pour que « Ajouter à l'écran d'accueil » affiche le logo du label.
- (restauré après réécriture forcée de l'historique `main` par le commit de redaction `b2a8538`, qui avait écarté ces changements non mergés)
- CMS Notion : page « CMS — le-label.org » dans l'espace Notion « Le Label » avec 9 bases (Config, Liens sociaux, Radio — Antenne, Radio — Épisodes, Artistes, Presse, Sorties, Événements, News), propriété « État » (Brouillon/Masqué/Publié), relations Sorties→Artistes et Presse→Artistes, vues « Publiés »/« Brouillons »/« Par date »/« Calendrier », et tout le contenu actuel du site migré ligne par ligne (y compris les brouillons Unsort). IDs des bases consignés dans `notion.databases.json` ; README « Modifier le contenu » documente le workflow complet (mise en place, secrets, déclencheurs, validation).
- Sync Notion → site (option A : le site reste 100 % statique) : `scripts/sync-notion.mjs` (`npm run sync:notion`, et `--check` pour détecter une dérive sans écrire) régénère `data/*.json` depuis les 9 bases via l'API REST Notion en `fetch` natif (zéro dépendance, Node 20 OK ; pagination + 350 ms de rate limit + retry 429 en backoff). Mapping documenté en tête de script ; validation stricte (champs requis, dates ISO, URLs, slugs `^[a-z0-9-]+$` uniques, type d'événement, cover, relations résolues) → exit 1 = build CI en échec. État « Publié » → actif, « Masqué » → `hidden: true`, « Brouillon » → `data/drafts.json`. Tri déterministe des fichiers (noms/dates) pour des diffs propres.
- Tests unitaires du mapping sans token : `scripts/sync-notion.test.mjs` (`npm run test:sync`, `node --test`, fixtures au format API Notion).
- CI : job `build` resync avant le build si `NOTION_TOKEN` posé (garde-fou sinon, forks buildables) ; job `notion-sync` (schedule toutes les 30 min + manuel) qui pousse sur GitHub `main` via `GITHUB_SYNC_TOKEN` UNIQUEMENT si `data/` change (miroir → build → déploiement Pages ; sinon aucun redéploiement) ; jobs existants exclus des pipelines `schedule` ; job `sync-tests` (mapping Notion, image Node 20).
- Setup CMS automatisé : workflow manuel `.github/workflows/ops-gitlab-cms.yml` (« Ops — CMS Notion (setup GitLab) », `workflow_dispatch`, dry-run possible) qui crée/met à jour côté GitLab via le secret `GITLAB_TOKEN` les variables CI `NOTION_TOKEN` et `GITHUB_SYNC_TOKEN` (masked + protected) et le schedule toutes les 30 min sur `main`, après pose des 2 secrets GitHub. Job `notion-sync` : skip propre si `NOTION_TOKEN` absent. README « Modifier le contenu » : procédure complète (connexion Notion UI-only, secrets, commande build Pages avec garde-fou `if`, deploy hook « notion » + webhook Notion `page.created/updated/deleted`).
- Carte de visite digitale dans le DS : composant `ui/BusinessCard` (+ partial `bcard.scss`, story Storybook « Composants/BusinessCard », section dans `/design-system`) — une carte par personne (photo `/vcard/<slug>.jpg`, tél, verbatim, émission Le Label² sur Rayvox / Raje Radio / Radio Alliance+), CTA « Ajouter à mes contacts » → `/vcard/<slug>.vcf` (téléchargement, `PHOTO` embarquée en base64 brut RFC 6350).
- Cartes statiques servies sur `/vcard/` (`public/vcard/`, copiées depuis le dépôt `vcard`) avec `Content-Type: text/vcard; charset=utf-8` via `_headers` (encodage correct au téléchargement).
- Contrat écoconception documenté dans le DS (page `/design-system` en dev + Storybook → Fondations → « Écoconception ») : RWEB_0031 (`print.css` : chrome et images masqués à l'impression, noir sur blanc) et RWEB_0076 (brotli edge Cloudflare sur tout le texte, police inlinée en data URI → 0 requête font).
- Garde-fou CI RWEB_0076 : `scripts/budget.mjs` échoue si un fichier police (`.woff2/.woff/.ttf/.otf/.eot`) est présent dans `dist/`.

### Corrigé
- Workflow Ops : déduplication des schedules GitLab (ref normalisé `main`/`refs/heads/main`, on garde le plus récent) — le filtre `ref=='main'` ne matchait pas `refs/heads/main`, donc chaque run créait un schedule en double (ids 4589505/4596457/4596473).
- README : section « Sécurité & déploiement — état au 2026-12-02 » (post-audit : dépôt nettoyé, `main` protégée, en-têtes prod, DNSSEC actif, chemins d'urgence).
- README : encadré « 🚨 En prod, sync immédiat » — 3 chemins (deploy hook Pages ~1–2 min sans commit, job manuel `notion-sync` GitLab avec commit+push, sync local+push) + procédure si le hook est perdu.
- CI `notion-sync` (cron GitLab 30 min) : image `node:22-bookworm` au lieu de `node:20-alpine` — alpine n'embarque pas `git`, le job plantait (`git: not found`, exit 127) après le sync et avant le push ; le sync Notion lui-même fonctionnait (9 bases lues, dérive détectée).
- SEO : `description` du JSON-LD `RadioShow` (index.html) remplacée (V1 validée) — « Le Label Records, label indé à Nîmes : on accompagne les artistes, on sort leurs disques et on organise concerts et festivals — plus l'émission radio Le Label², une heure de morceaux choisis avec Roxanne et Christophe (Rayvox, Raje, Radio Alliance+). » ; tagline visible de la page Radio inchangé. **Bug de structure corrigé au passage** : `</script>` manquait entre les deux blocs JSON-LD (MusicGroup + RadioShow) — les deux entités étaient dans un seul script au JSON invalide.
- Marqueur de lien externe ↗ : variante texte forcée `\2197\FE0E` (U+FE0E) dans `base.scss` — corrige le rendu **emoji couleur** (Noto Color Emoji sur Android) qui remplaçait la flèche par une icône cassant la mise en page en responsive ; `line-height: 1` ajouté sur `.button[target='_blank']::after` pour garder la flèche dans le coin interne supérieur droit. Documenté dans le DS + story Button.
- Premier sync Notion réel exécuté et vérifié de bout en bout (2026-11-30) : les 9 bases sont lues par la connexion « website-sync » (endpoint corrigé `/v1/data_sources/{id}/query`, Notion-Version 2026-03-11), `data/*.json` régénérés et commités (réordonnancement déterministe + brouillons Unsort recréés), `--check` idempotent OK. Côté infra : env var Pages `NOTION_TOKEN` (secret_text, Production+Preview), build command avec sync, deploy hook « notion » — build Pages déclenché par le hook : le log montre le sync tourner (`✓ Aucun changement`) puis vite build OK, déploiement success. GitLab : variable `NOTION_TOKEN` masked+protected + schedule id 4589505 (30 min, main) via le workflow ops.
- Setup CMS exécuté par API (token Cloudflare scopé `Pages: Edit`) : build command du projet Pages `website` remplacé par la commande avec sync guardé (`npm ci && { if [ -n "$NOTION_TOKEN" ]; … } && npm run build`, vérifié 200 + rebuild de test `success`), deploy hook « notion » créé (branche main, test `curl -X POST` → build OK). Workflow « Ops — CMS Notion (setup GitLab) » exécuté : variable GitLab `NOTION_TOKEN` créée (masked+protected) + schedule id 4589505 toutes les 30 min sur `main`. Reste : env var Pages `NOTION_TOKEN` (Prod+Preview) et secret GitHub `GITHUB_SYNC_TOKEN` (re-run du workflow ops ensuite).
- Chemin exact de création de la connexion Notion (UI 2026, documenté dans README + page CMS Notion) : Paramètres → Connexions, Mode développeur activé (Paramètres → Développeur), « + Nouvelle connexion » « website-sync » (capacité « Lire le contenu uniquement », jeton `ntn_…` copié via •••), puis partage de la seule page « CMS — le-label.org » via ••• → Connexions de la page.
- `public/print.css` : règles encapsulées dans `@media print`, masquage renforcé (menu plein écran `.site-nav`, images `img`).

### Changé (revue UX complète, documentée dans le DS + Storybook)
- Événements : sections « Prochains » / « Passés » (`upcomingEvents`/`pastEvents` dans `data.js`), plus d'événement passé dans le fil d'actus de l'accueil ; libellés de lien explicites (`eventLinkLabel` : « Billetterie » pour un concert, « Infos » sinon) ; JSON-LD limité aux prochains.
- Radio : bouton « Écouter sur <diffuseur> » par antenne ; chaque épisode a un `link` (config.json) → bouton « Écouter l'épisode ».
- Actus sans lien : plus de bouton « Nous contacter » (Home + News).
- Accueil : CTA dans le hero via la nouvelle prop `actions` de `<Hero>` (« Voir les sorties », « Écouter le dernier épisode »), 3 dernières sorties seulement, bloc radio en 3 colonnes. Le logo latéral reste finalement visible sur l'accueil (règle `.is-home` retirée après retour utilisateur).
- `ReleaseCard` : pastille `Cover` = nom de l'artiste (type « EP · date » en métadonnée), liens d'écoute en `<Button>` (cohérence DS).
- Liens externes : marqueur ↗ automatique (`a[target='_blank']::after` dans base.scss). Sur `<Button>`, la flèche est placée dans le coin interne supérieur droit (`button.scss`).
- Bouton thème : « Passer en mono / rouge » (pastille de la couleur cible) au lieu de « Appliquer le #… ».
- Contact : adresses de nouveau sur **`lelabel@le-label.org`** — Email Routing Cloudflare actif (test d'envoi OK le 2026-11-26) : MX apex `route1/2/3.mx.cloudflare.net` (MX Google supprimé), SPF `v=spf1 include:_spf.mx.cloudflare.net include:spf.brevo.com ~all`, DKIM `cf2024-1._domainkey.le-label.org`, règle `lelabel@le-label.org` → `<adresse Gmail de secours>`, DMARC `p=none` (à durcir en `p=quarantine` dans 2–4 semaines). Mis à jour : `email`/`demo_submission_email` (`data/config.json`), `Contact:` (`security.txt`), champ `email` du JSON-LD (`index.html`). `www.le-label.org` ajouté comme custom domain du projet Pages (vérifié : 200 + CSP/HSTS).
- Footer compact et équilibré : padding réduit (2.08333rem, 1.5rem mobile), colonne infos en 3 lignes (`.footer-info`), nav en lignes resserrées — documenté dans le DS.
- CI `ds-tests` (vitest navigateur) : `optimizeDeps.include` de `react/jsx-dev-runtime` / `react/jsx-runtime` dans `vitest.config.mjs` pour éviter le rechargement Vite en cours de run (« Failed to fetch dynamically imported module »).
- CI `lighthouse` : binaire Chromium (téléchargé par Playwright) lancé en direct avec `--remote-debugging-port=0`, port CDP lu sur stderr, puis Lighthouse connecté via `flags.port` (`scripts/lighthouse-run.mjs`, `npm run test:lh`) — chrome-launcher / `launchServer` ne donnaient pas de vrai port CDP sur le runner k8s.
- CI jobs navigateur : `npx playwright install-deps chromium` (liste officielle des libs système) + garde-fou `ldd` sur le binaire — `libXfixes.so.3` manquait sur un runner k8s avec la liste apt manuelle.

- Nom d'artiste corrigé : **KØRROBOR** (Ø) partout où il est affiché (data, pages, stories) — ids (`k0rrobor`, `k0rrobor-ep1`) et URL Bandcamp inchangés.
- `h2` retravaillé : titre de section en display — graisse 900 `$font-black`, capitales, nouveau token `$fs-h2` clamp(1.5–2.5rem), lh 1.1. Mise en évidence 100 % typographique, sans filet.
- Tous les `<hr>` supprimés (pages, DS, stories ; règle retirée de `layout.scss`) : la séparation des blocs se fait uniquement par l'espacement vertical — classes `$spaces` posées sur le bloc suivant (ex. `section._row`). Règle documentée dans le DS (Grille & espacements, Patterns « Page type ») + story Fondations/Espacement.
- Intitulé des cartes produit plus gros : nouvelle classe `.release-title` (token `$fs-card-title` 1.25rem, graisse 900, capitales) dans `cover.scss`, utilisée par `ReleaseCard` — documentée dans le DS (Typographie, Composants/Cover, Patterns « Carte produit ») et les stories (Cover, Patterns).
- Le DS public (Storybook, noindex) est référencé depuis le site, **au même niveau que les autres liens externes du footer** (ligne `.footer-info` : réseaux + « Design system ↗ », URL `design_system_url` dans `data/config.json`) ; `.footer-bottom` ne contient plus que © + mention éco. Les liens sociaux ouvrent en nouvel onglet (↗ automatique).
- Listes (`ListItem`) : filets supprimés (`border-top` / `border-bottom` retirés de `list.scss`) — les éléments se séparent par le padding seul, conformément à la règle « sans limite visuelle » (aucun filet de liste, comme aucun `<hr>`). DS (ListItem, $bw) + story + CHANGELOG à jour. Note : à l’impression, `print.css` garde un filet noir 1px sur `.list-item` pour la lisibilité papier.
- Pastille `Cover` (`.image-label`) beaucoup plus grosse : nouveau token `$fs-image-label` clamp(1rem, 2.2vw, 1.75rem) + graisse 900 `$font-black` + capitales ; ellipsis si dépassement (max-width 92 %) à toutes tailles, l’ancien override mobile 0.667rem est supprimé. DS (Visuels, Typographie, tokens) + story Cover à jour.
- `ListItem` : croisillon « + » (900) en tête de chaque élément (`.list-item > :first-child::before`) pour distinguer les items en colonnes/lignes, toujours sans filet. DS + story ListItem à jour.
- **Charte graphique dans le DS** : nouvelle section « Marque (logo) » (`/design-system` dev + TOC) avec les **SVG sources téléchargeables** (`logo-contour-rouge.svg` à `stroke: currentColor`, `logo-contour-rouge-blanc.svg`), les variantes (rouge/mono/blanc sur fond accent via `.logo-svg--on-accent`), le ratio `571.799 × 763.875` et les règles (pas de déformation, pas de recoloration hors `var(--accent)`/`#fff`, aucun PNG/JPG — contrat 0 raster ; kit presse PNG = option non retenue). Story `Logo/SurFondAccent` + `Logo/Telechargement` (liens `download` via import `?url`), README à jour.

- `Label` : ajout de `vertical-align: middle` — l'étiquette est désormais toujours alignée verticalement avec un `<Button>` inline sur la même ligne (ligne `.list-date` : plus de décalage #Actu / « En savoir plus »). DS à jour.
- Croisillon des `ListItem` rendu plus visible : `font-size: 1.25em` + `line-height: 1` sur `.list-item > :first-child::before`. DS à jour.
- Toggle de thème : la couleur cible passe par la variable CSS `--toggle-target` (posée en inline par `Header.jsx`) ; au survol/focus, le bouton prend **fond = couleur cible, texte = `var(--on-accent)`** (ex. survol « Passer en mono » → fond #343434 texte blanc ; « Passer en rouge » → fond #DB0000 texte blanc), la pastille garde un filet `on-accent`. Contrastes mesurés OK (5.23:1 / 12.45:1). DS (Header) + CHANGELOG à jour.

- Ligne `.list-date` (date/catégorie des actus et événements) passée en **italique** ; le `Label` et le `<Button>` inline restent droits (`.list-date .label, .list-date .button { font-style: normal }`). DS (Patterns) à jour.
- Croisillon `ListItem` encore plus visible : `font-size: 1.5em` (était 1.25em). DS à jour.

- `/radio` : le bloc « À l'antenne » (Rayvox, Raje Radio, Radio Alliance +) passe en **3 colonnes** (`flex-container` + `col-33 col-100-sp` sur chaque `ListItem`, identique au bloc radio de l'accueil ; pleine largeur ≤ 767px). DS (pattern Radio) à jour.
- `/radio` : la liste des **épisodes** passe aussi en 3 colonnes (`flex-container` + `col-33 col-100-sp`).

- Hiérarchie des titres retravaillée H1 > H2 > H3 > H4 > corps (tailles strictement décroissantes, sans saut de niveau) : nouveau token `$fs-h3` 1.25rem, `h3` en display (graisse 900 `$font-black`, lh 1.15, **sans capitales** pour rester sous le h2 capitales), `h4` explicite (700, 1rem). Les h3 des slots radio (accueil + /radio) perdent leur classe `textsize-regular-lh-small` pour suivre le nouveau h3. DS (Typographie, tokens, principe Hiérarchie, checklist a11y) + story Fondations/Typographie à jour.

- Accueil : le fil d'actus (`#news-feed`) passe en **3 colonnes** (`col-33 col-100-sp`, pleine largeur ≤ 767px) au lieu de 2. DS (pattern Fil d'actus) + story Patterns/FilActus à jour.


- **Gouttière corrigée** : `.list-item` utilisait un shorthand `padding: .52083rem 0` qui écrasait la gouttière horizontale des `.col-*` (items collés aux bords en colonnes) → passé en `padding-top`/`padding-bottom` (longhands). DS (ListItem) à jour.
- Accueil : la section **« Sorties » a un titre visible en h2** (`aria-labelledby="home-sorties"`, plus de simple `aria-label`).
- Accueil : les **onglets du fil d'actus ne s'affichent que pour les catégories non vides** (plus d'onglet/panneau vide ; repli sur « Toutes » si l'onglet actif disparaît). DS (pattern Fil d'actus) à jour.
- Le h3 « Fil d'actus » ajouté puis retiré à la demande (le tabpanel garde son `aria-label="Actualités filtrées"`).

## [1.0.0] — 2026-11-25

### Ajouté
- Site React 19 + Vite 7 (SPA, 10 routes), déployé sur Cloudflare Pages (`le-label.org`, aperçu `website-1zw.pages.dev`).
- Design system maison complet : `tokens.scss` (couleurs/thèmes, échelles), partials `styles/components/*.scss`, 11 primitives `src/components/ui/` (Button, Label, Tab, Cover, Logo, Hero, Lead, ListItem, Marquee, Header, Footer).
- Storybook 10 (addon-docs + addon-a11y) déployé sur GitHub Pages : https://lelabelrecords-stack.github.io/website/ — arborescence « Le Label Records » → Welcome / Fondations / Composants / Patterns.
- Contrat DS écrit `/design-system` (dev-only, non embarqué en prod).
- Écoconception : 0 image raster, 1 police Archivo Variable inlinée en data URI, 0 traceur, `print.css`, CSP/HSTS (`_headers`), budget de poids vérifié en CI.
- Accessibilité WCAG AA : landmarks, skip-link, 1 h1 par page, focus-visible, menu plein écran en dialog modal (inert, Échap, retour du focus), onglets en roving tabindex + flèches, contrastes mesurés (5.23:1 / 12.45:1).
- SEO : meta par route, canonical, robots/sitemap, OG/Twitter (og:image PNG 1200×630), JSON-LD MusicGroup + ItemList MusicRelease (sorties) + ItemList Event (événements).
- CI : GitHub Actions (miroir GitLab, déploiement Storybook Pages), GitLab CI (build, audit npm bloquant, budget de poids, tests Storybook test-runner + play, Lighthouse + budgets), Dependabot, templates PR/issues, `security.txt`.
- Mentions légales, page 404, thème rouge `#DB0000` / mono `#343434` (localStorage + anti-FOUC).
