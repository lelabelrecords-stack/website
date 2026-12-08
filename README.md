# Le Label Records — site web

> **Documentation d'exploitation complète** (infra Cloudflare/Pages, GitHub, GitLab, CMS Notion, secrets & rotation, runbook, historique) : page **« 📚 Documentation — le-label.org (website) »** dans la page **« Documentation »** de l'espace Notion « Le Label » (9 pages filles) : https://app.notion.com/p/42800a619ad38174ac41f368ab89b3c4 Règle : aucun token n'y est écrit en clair.

Site vitrine du **Le Label Records** (label indépendant, Nîmes). React + Vite + SCSS, design brutaliste maison (grille stricte `.col-*`, rouge `#db0000`, noir/blanc, typographie Archivo auto-hébergée, logo contour-rouge). Le site est pensé **écoconception** (aucune image raster, aucun traceur, 1 police woff2 inlinée en data URI, ~100 Ko au total) et **accessible** (landmarks sémantiques, lien « Aller au contenu », `aria-current` sur la nav, focus visible, `prefers-reduced-motion` respecté, contrastes AA).

## Process de déploiement automatique

```
GitHub  lelabelrecords-stack/website   (code source, branche main)
   ↓ push sur main → GitHub Actions (.github/workflows/deploy.yml) — miroir
GitLab  le-label-records-group/website (miroir + déclencheur)
   ↓ push sur main → pipeline GitLab (.gitlab-ci.yml : build + validate)
   ↓ push sur main → build natif Cloudflare Pages (projet "website" connecté au repo GitLab)
Cloudflare Pages  https://le-label.org  (domaine perso ; URL par défaut du projet : https://website-1zw.pages.dev)
```

Dès qu'un commit est poussé sur `main` sur GitHub :

1. GitHub Actions pousse le code sur GitLab (`le-label-records-group/website`) — secret `GITLAB_TOKEN`.
2. La pipeline GitLab build le site (`npm ci && npm run build` → `dist/`, job `build`) puis valide le `dist/` (job `validate`).
3. Le projet Cloudflare Pages `website` (connecté à ce repo GitLab, branche `main`) lance son **build natif** : `npm run build`, puis Pages déploie automatiquement le **build output directory** (`dist`) → déploiement sur https://le-label.org (domaine perso configuré sur le projet Pages ; https://website-1zw.pages.dev reste l'URL par défaut). **Ne pas mettre de « Deploy command » wrangler** dans les réglages de build (voir pièges) ; `wrangler.jsonc` contient `pages_build_output_dir: "dist"` pour les déploiements wrangler manuels.

Vérification : [Actions GitHub](https://github.com/lelabelrecords-stack/website/actions) · [Pipelines GitLab](https://gitlab.com/le-label-records-group/website/-/pipelines).

## Secrets à configurer (une seule fois)

**Sur GitHub** — [settings/secrets/actions](https://github.com/lelabelrecords-stack/website/settings/secrets/actions) :

- `GITLAB_TOKEN` : personal access token GitLab (scopes `api` + `write_repository`), créé sur [gitlab.com/-/profile/personal_access_tokens](https://gitlab.com/-/profile/personal_access_tokens).

**Sur GitLab** — [Settings → CI/CD → Variables](https://gitlab.com/le-label-records-group/website/-/settings/ci_cd) : plus besoin de variables Cloudflare depuis le passage au build natif (elles utilisent le « build token » Cloudflare du projet). `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID` et `CF_PAGES_PROJECT_NAME` peuvent être supprimées. (La CI les utilisait auparavant pour un déploiement via `wrangler pages deploy` — chemin conservé en secours, voir « Pièges connus ».)

**Sur GitLab** — [Settings → Repository](https://gitlab.com/le-label-records-group/website/-/settings/repository) : retirer la protection de la branche `main` (ou autoriser le force push) sinon le miroir échoue.

## Modifier le contenu

**Source de vérité éditoriale : Notion.** Le CMS vit dans l'espace Notion « Le Label » → page **« CMS — le-label.org »** (9 bases : Config, Liens sociaux, Radio — Antenne, Radio — Épisodes, Artistes, Presse, Sorties, Événements, News). Workflow : on édite dans Notion, on passe l'**État** à « Publié », et `scripts/sync-notion.mjs` (tourné en CI avant le build, ou en local avec `npm run sync:notion`) régénère les `data/*.json` — le site se met à jour au déploiement suivant. Les lignes « Brouillon » partent dans `data/drafts.json` (non embarquées), « Masqué » = embarquées avec `hidden: true`. Les IDs des bases sont dans `notion.databases.json` (non secret) ; le token de l'intégration interne Notion est dans la variable CI masquée `NOTION_TOKEN` (jamais commité). Voir aussi la doc sur la page CMS dans Notion.

**Mise en place (une seule fois)** :
1. **Notion** (UI seule — l'API Notion ne permet pas de créer une connexion : pas de `POST /integrations`). Chemin exact (UI 2026) :
   - Barre latérale gauche → **Paramètres** → onglet **Connexions**.
   - Activer d'abord le **Mode développeur** : Paramètres → Développeur → « Activer les fonctionnalités développeur » (une section « Développeur » apparaît alors dans la barre latérale).
   - Cliquer sur **« + Nouvelle connexion »** → nom « **website-sync** » → espace associé « Le Label » → créer.
   - Dans la connexion, onglet **Configuration** : ne garder que la capacité **« Lire le contenu uniquement »** (Read content). Copier le **jeton API** (`ntn_…`) via le menu **•••** à côté du nom dans Paramètres → Connexions.
   - Partager : ouvrir la page **« 🗂️ CMS — le-label.org »** → menu **•••** en haut à droite de la page → **Connexions** → ajouter « website-sync ». **Une seule page à partager** : les 9 bases en héritent. (Alternative : section « Développeur » de la barre latérale → la connexion → onglet « Content access ».)
   - Variante sans partage : **personal access token** — section « Développeur » de la barre latérale → « Personal access tokens » → New token → capacité « Notion API » → le token agit comme toi, aucune page à partager (mais il hérite de tous tes droits, moins « least privilege »).
   - Note : sur Free/Plus, seuls les **owners** du workspace peuvent créer une connexion — sinon passer par le PAT.
2. **Secrets GitHub** (Settings → Secrets and variables → Actions → New repository secret) : `NOTION_TOKEN` = le token Notion ; `GITHUB_SYNC_TOKEN` = PAT fine-grained GitHub (dépôt `lelabelrecords-stack/website`, permission « Contents : Read and write ») pour le push du job manuel `notion-sync`.
3. **GitLab en un clic** : Actions → workflow **« Ops — CMS Notion (setup GitLab) »** → Run workflow (branche `main`, dry-run possible). Il crée/met à jour côté GitLab, via le secret `GITLAB_TOKEN` (scope `api` requis) : les variables CI `NOTION_TOKEN` et `GITHUB_SYNC_TOKEN` (masked + protected) et supprime les schedules existants sur `main` (idempotent). Équivalent manuel avec `glab` (PAT GitLab scope `api`) : créer les variables `NOTION_TOKEN` / `GITHUB_SYNC_TOKEN` avec `masked=true protected=true` sur le projet `le-label-records-group/website`. Le sync Notion se lance **à la demande** via le job manuel `notion-sync` (aucun schedule automatique, pour préserver les quotas CI du compte gratuit GitLab).
   - **Cloudflare Pages** (projet `website` → Settings → Environment variables, Production + Preview) : `NOTION_TOKEN`, si le sync tourne aussi au build Pages (étape 4).
4. **Cloudflare Pages** (projet `website`, dashboard → Settings → Build & deployments) — **d'abord** poser la variable d'env `NOTION_TOKEN` (Production + Preview, type Secret), **puis** la commande de build :
   ```
   npm ci && { if [ -n "$NOTION_TOKEN" ]; then npm run sync:notion; else echo "sync Notion ignoré (pas de NOTION_TOKEN)"; fi; } && npm run build
   ```
   (le `if` rend la commande sûre même sans variable posée, et un échec de validation du sync fait bien échouer le build).
   **Recette API vérifiée (token scopé `Account: Cloudflare Pages: Edit` sur le compte — à révoquer après usage)** :
   - build command : `PATCH /client/v4/accounts/<account_id>/pages/projects/website` body `{"build_config": {"build_command": "<commande ci-dessus>", "destination_dir": <valeur actuelle conservée>, "root_dir": <idem>}}` → HTTP 200 (vérifié le 2026-11-30)
   - env var secrète : dashboard (Settings → Environment variables, Production + Preview, type Secret), ou API via `PATCH` du projet avec `deployment_configs.{production,preview}.environment_variables.NOTION_TOKEN = {"type":"secret_text","value":"ntn_…"}` (valeur write-only)
   - deploy hook : `POST /client/v4/accounts/<account_id>/pages/projects/website/deploy_hooks` body `{"name":"notion","branch":"main"}` → `hook_id` ; URL de déclenchement (secrète, POST sans auth) : `https://api.cloudflare.com/client/v4/pages/webhooks/deploy_hooks/<hook_id>`
5. **Deploy hook « notion »** : créé par API le 2026-11-30 (branche `main`). L'URL de déclenchement est **secrète** et ne doit jamais être committée : format `https://api.cloudflare.com/client/v4/pages/webhooks/deploy_hooks/<hook_id>` — on la retrouve dans le dashboard (projet Pages → Settings → Builds & deployments → Deploy hooks) ; `curl -X POST <url>` = rebuild manuel immédiat ; supprimer/recréer le hook si l'URL fuite. L'URL d'origine a fuité dans un commit public le 2026-11-30 → hook recréé depuis. ⚠️ **Ne pas brancher le webhook API Notion dessus** : les webhooks Notion 2026 font un handshake (`verification_token` POSTé à l'URL puis à recopier dans l'UI) que ce hook ne peut pas honorer. La synchro se déclenche **à la demande** (job manuel `notion-sync` dans GitLab) ; pour de l'instantané, voir automation Notion « Send webhook » ou mini-Worker relais.
6. ~~GitLab schedules~~ → supprimés par le workflow « Ops — CMS Notion (setup GitLab) » (étape 3) : sync manuel uniquement.

**Déclencheurs du sync** (le site reste 100 % statique : le sync ne fait que régénérer `data/*.json` avant le build) :
- **Manuel à la demande** (job `notion-sync`, bouton Play dans GitLab sur une pipeline `main`) : resync, puis push sur GitHub `main` via `GITHUB_SYNC_TOKEN` **uniquement si `data/` a changé** → miroir `deploy.yml` → pipeline normale → build (resync idempotent) → déploiement Pages. Aucun changement = aucun redéploiement ; sans `GITHUB_SYNC_TOKEN`, la dérive est seulement loguée (le prochain build resyncera de toute façon).
- **Webhook Notion → deploy hook Pages** (étape 5) : publication quasi instantanée.
- **Manuel** : `NOTION_TOKEN=secret_… npm run sync:notion` en local, job `notion-sync` en manuel dans l'UI GitLab, ou `npm run sync:notion -- --check` pour détecter une dérive sans rien écrire (exit 1).
- **À chaque build** : le job CI `build` et la commande de build Pages resyncrent avant `vite build` quand `NOTION_TOKEN` est présent.

**🚨 En prod, sync immédiat (au choix selon le besoin) :**
1. **Site live tout de suite, sans commit** (~1–2 min) : `curl -X POST https://api.cloudflare.com/client/v4/pages/webhooks/deploy_hooks/<hook_id>` — le build Pages resync (`NOTION_TOKEN` présent côté Pages) puis redéploie. L'URL du hook est **secrète** : dashboard (projet Pages `website` → Settings → Builds & deployments → Deploy hooks), doc Notion privée « 07 Runbook », et à conserver dans le gestionnaire de mots de passe. Note : le sync a lieu dans l'environnement de build uniquement — la dérive sera commitée sur `main` au prochain sync manuel/push (aucune divergence en prod, tout build resync).
2. **Sync + commit + déploiement complet** : GitLab → CI/CD → Pipelines → **Run pipeline** (`main`) → Play sur le job manuel `notion-sync` (sync, commit `chore(cms): sync…`, push GitHub via `GITHUB_SYNC_TOKEN` → miroir → Pages).
3. **Depuis un poste avec le token Notion** : `NOTION_TOKEN=… npm run sync:notion && npm run test:sync && npm run build && npm run test:budget`, puis commit `data/` et push sur `main`.

Filet automatique : resync à chaque build (le sync avec commit sur `main` est manuel, via le job `notion-sync`). Si le hook fuit/est perdu : le recéer (dashboard Deploy hooks ou `POST …/deploy_hooks`) et mettre à jour la doc privée.

## Sécurité & déploiement — état au 2026-12-02 (post-audit)

- **Dépôt public nettoyé** : historique réécrit, 100 % des commits signés `Le Label Bot <bot@le-label.org>` (auteur + committer) ; plus aucune branche/tag de l'ancien outil, ni adresse perso, ni URL de hook dans tout l'historique (scan complet dépôt + historique).
- **GitHub** : `main` protégée (force-push et suppression interdits, admins inclus) ; secret scanning + push protection actifs ; 2FA activée. Secrets exposés un temps dans une conversation : révoqués/rotatés côté fournisseurs (Notion, Cloudflare, Brevo).
- **En-têtes prod vérifiées en ligne** : CSP strict (`frame-ancestors 'none'`, `base-uri 'self'`, `form-action 'self'`, `upgrade-insecure-requests`), HSTS 1 an includeSubDomains, `X-Frame-Options: DENY`, `nosniff`, referrer/permissions-policy, http→https 301, `security.txt` valide (renouveler avant 2027-12-31).
- **DNS** : DNSSEC actif (DS publié, flag AD=true), SPF/DMARC/MX vérifiés ; DMARC → `p=quarantine` dans 2–4 semaines si rapports RUA propres. **Zone Cloudflare** : Security level + Bot Fight Mode ON.
- **Déploiement** : push `main` → miroir GitHub→GitLab (Actions) → CI GitLab → build Cloudflare Pages (resync Notion si `NOTION_TOKEN` posé) → le-label.org. Chemins d'urgence : encadré 🚨 ci-dessus. Job manuel `notion-sync` (image bookworm = git inclus, lancé à la demande dans GitLab) : resync + push `chore(cms): sync…` sur GitHub UNIQUEMENT si dérive et `GITHUB_SYNC_TOKEN` présent.
- **Doc privée détaillée** (runbook, noms/scopes des secrets sans valeurs, procédures de rotation) : Notion, espace « Le Label » → Documentation → « 📚 Documentation — le-label.org (website) ».

**Validation (bloquante)** : `scripts/sync-notion.mjs` échoue (exit 1, aucun fichier écrit → le build CI échoue) si une ligne est invalide : champ requis manquant, date non ISO `AAAA-MM-JJ`, URL non http(s), slug hors `^[a-z0-9-]+$` ou dupliqué, type d'événement hors `concert|festival|release|tournee`, cover hors `red|black`, relation vers un artiste inconnu, État inconnu. Le mapping Notion → JSON est documenté en tête du script et sur la page CMS dans Notion. Tests du mapping **sans token** (fixtures + `node --test`) : `npm run test:sync` (job CI `sync-tests`, image Node 20, zéro dépendance ajoutée — transport REST en `fetch` natif).

En secours / édition technique directe, tout le contenu reste dans `data/` — éditer les JSON, commit, push sur `main`, le site se met à jour automatiquement :

```
data/
├── config.json       # nom, description, email, adresse, réseaux, radio Le Label²
├── artistes.json    # roster (bio, liens, presse)
├── sorties.json      # sorties (single/EP/LP, dates, liens d'écoute)
├── evenements.json   # concerts, release parties, festivals
└── news.json         # actus de l'accueil
└── drafts.json                # brouillons non signés (non embarqués dans le build)
```

Les images du logo officiel (Drive → `Logo/visuels-officiels`) peuvent être déposées dans `public/assets/` et référencées depuis les composants.

## Développement local

```bash
npm ci
npm run dev     # http://localhost:5173
npm run build   # build de production dans dist/
```

## Design system — Storybook (vitrine des composants)

```bash
npm run storybook        # dev : http://localhost:6006 (addon a11y actif)
npm run build-storybook  # build statique dans storybook-static/ (noindex)
```

Stories : `src/stories/Introduction.mdx`, `src/stories/Fondations.stories.jsx`, `src/stories/Patterns.stories.jsx` + `src/components/ui/*.stories.jsx` (une story par primitive, autodocs + contrôles + panneau a11y). Arborescence (style Ring UI) : racine « Le Label Records » → Welcome (Bienvenue, Principes, Démarrer) / Fondations / Composants/* / Patterns.
Déploiement : workflow `.github/workflows/storybook-pages.yml` → GitHub Pages, hors du domaine principal :
https://lelabelrecords-stack.github.io/website/
Le contrat écrit du DS (`src/pages/DesignSystem.jsx`) est **dev-only** : `npm run dev` → http://localhost:5173/design-system.
Il n'est pas embarqué dans le build de production (ni dans robots.txt/sitemap).

**Charte graphique (logo)** : documentée dans le DS — section « Marque (logo) » de `/design-system` (dev) et story `Composants/Logo` (Storybook). Les SVG sources sont téléchargeables (attribut `download`) : `public/assets/logo-contour-rouge.svg` (contour, `stroke: currentColor`) + `logo-contour-rouge-blanc.svg` (blanc `#fff` sur fond accent). Variantes : rouge `#DB0000` / mono `#343434` (thème) / blanc sur accent (`.logo-svg--on-accent`). Règles : ratio `571.799 × 763.875` jamais déformé, fond uni, aucune recoloration hors `var(--accent)`/`#fff`, aucun PNG/JPG (contrat 0 raster).

## CI, qualité & sécurité

- **GitHub Actions** : `deploy.yml` (miroir GitLab) + `storybook-pages.yml` (DS Storybook → GitHub Pages, noindex).
- **GitLab CI** (`.gitlab-ci.yml`, branche `main`) : `build` (resync Notion → `data/*.json` avant le build si `NOTION_TOKEN` est posé, garde-fou sinon) + `notion-sync` (manuel uniquement, à la demande : resync + push GitHub si `data/` change) + `sync-tests` (mapping Notion testé sur fixtures, sans token) → `audit` (npm audit bloquant, 0 vulnérabilité grâce aux overrides glob/minimatch) → `budget` (`scripts/budget.mjs` : JS ≤ 100 Ko gzip, CSS ≤ 45 Ko, dist ≤ 512 Ko) → `validate` (fichiers attendus dans dist/) → `ds-tests` (Storybook addon-vitest : navigateur playwright headless, inclut le play test de Tab) → `lighthouse` (binaire Chromium téléchargé par Playwright, lancé en direct avec `--remote-debugging-port=0` + Lighthouse connecté via `flags.port` — `scripts/lighthouse-run.mjs` ; budgets `lighthouse-budget.json` : 0 font externe, 0 third-party, poids total ≤ 600 Ko).
- **Écoconception auditée (EcoIndex / RWEB)** : RWEB_0031 via `public/print.css` (`<link media="print">` dans `index.html` : chrome et images masqués, noir sur blanc) ; RWEB_0076 via brotli edge Cloudflare sur tout le texte + police inlinée en data URI (0 requête font) avec garde-fou CI « 0 fichier font dans `dist/` » (`scripts/budget.mjs`). Contrat documenté dans le DS (Storybook → Fondations → Écoconception, ou `/design-system` en dev). Note : EcoIndex met en cache son rapport par URL — re-scanner avec un paramètre anti-cache (`?eco=2`).
- **Sécurité** : `public/.well-known/security.txt` (RFC 9116), CSP/HSTS/nosniff dans `_headers`, `npm audit` en CI, Dependabot (`.github/dependabot.yml`, hebdo).
- **Protection de `main`** (à activer côté dashboard GitHub : Settings → Branches → Add rule sur `main` : « Do not allow force pushes » + « Require a pull request before merging » si vous passez en PR ; sinon gardez le push direct mais cochez au minimum l'interdiction du force-push). Templates : `.github/PULL_REQUEST_TEMPLATE.md`, `.github/ISSUE_TEMPLATE/`.
- **Rollback** : Cloudflare Pages garde l'historique (projet → Deployments → Revert) ; releases taguées (`v1.0.0`, voir CHANGELOG.md).

## Options non retenues (à rediscuter)

- **Cloudflare Web Analytics** (sans cookie, gratuit, RGPD-ok) si besoin de stats.
- **PWA** (manifest + mini service worker) pour l'offline — à peser côté écolo.
- **Kit presse** téléchargeable (zip de logos SVG).

## Structure

```
├── data/                        # contenu éditable (JSON)
├── public/
│   ├─ assets/                  # logo contour-rouge.svg (+ variante blanche) : seul visuel du site
│   ├─ favicon.svg
│   └─ _redirects               # SPA Cloudflare Pages
│   └── vcard/                   # cartes de visite statiques servies sur /vcard/ (copiées depuis lelabelrecords-stack/vcard, branche dédiée du dépôt `vcard` ; polices inlinées en data URI — contrat 0 fichier font dans dist/)
├── src/
│   ├─ components/              # Header (nav responsive), Footer, ReleaseCard
│   ├─ pages/                   # Accueil, Artistes, Sorties, Événements, News, Radio (Le Label²), À propos, Contact, 404
│   ├─ data.js                  # chargement des JSON + formatage des dates (fr-FR)
│   └─ styles/main.scss         # design system (tokens, grille, spacers, a11y)
├── wrangler.jsonc                 # config Worker/assets pour `npx wrangler deploy` (build natif Cloudflare)
├── .github/workflows/deploy.yml # miroir GitHub → GitLab
└── .gitlab-ci.yml               # build + validate (le déploiement est fait par Cloudflare)
```

Pages : `/`, `/artistes`, `/sorties`, `/evenements`, `/news`, `/radio`, `/a-propos`, `/contact`.

## Pièges connus

- **Incident 2026-11-24 (résolu, déploiement vert à 11:52 UTC)** — le build natif Pages échouait en phase « Deploying » : le projet a un « Deploy command » `npx wrangler pages deploy dist --project-name=website --branch=main`, et wrangler renvoie `Authentication error [code: 10000]` sur `/accounts/.../pages/projects/website` même avec un `CLOUDFLARE_API_TOKEN` Super Admin défini en variable d'environnement du projet. **Correctif (dashboard Cloudflare, projet `website` → Settings → Builds)** : vider le « Deploy command », mettre « Build output directory » = `dist`, et supprimer les variables d'environnement `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`, `CF_PAGES_PROJECT_NAME` du projet (Settings → Environment variables). Pages déploie alors nativement. Relancer ensuite le déploiement (bouton Retry sur le déploiement en échec, ou `git commit --allow-empty && git push`). Résolu le 2026-11-24 : deploy command vidé, output `dist`, root `/` → déploiement vert, le site est servi sur `https://website-1zw.pages.dev`. **Vérifier aussi** que le domaine perso `le-label.org` est bien rattaché à CE projet `website` (Settings → Custom domains) : s'il est sur un autre projet sans déploiement, c'est la page par défaut « Hello world » qui s'affiche sur le domaine.
- **Domaine `le-label.org` qui répond « Hello world » + DNS « read only » (vu le 2026-11-26)** — un Worker parasite (route `le-label.org/*`) intercepte tout le domaine avant Pages : `https://le-label.org/` renvoie 200 `text/plain` « Hello world » **sans CSP ni HSTS**, et son enregistrement DNS est verrouillé (« unable to edit this record as this has been configured as read only ») car il appartient à la route du Worker. **On ne corrige PAS dans l'onglet DNS** : supprimer la route depuis le Worker — *Workers & Pages → Workers → [le Worker concerné, ex. « website »] → Triggers → supprimer la route `le-label.org/*`* (poubelle) ; ou supprimer carrément le Worker s'il ne sert à rien (*Manage → Delete*). L'enregistrement DNS read-only disparaît alors automatiquement. Ensuite rattacher le domaine au bon projet : *Workers & Pages → projet Pages `website` → Custom domains → Add custom domain → `le-label.org`* (+ `www.le-label.org`, ou redirect www→apex via une Redirect Rule). **Vérifier que la zone est dans le même compte Cloudflare que le projet Pages** (sélecteur de compte en haut à gauche). Variante API (token avec `Zone:Read`, `Workers Routes:Edit`, `Pages:Edit`) : `GET /client/v4/zones?name=le-label.org` → pour chaque route dont le pattern matche `le-label.org*` : `DELETE /client/v4/zones/$ZONE/workers/routes/$ROUTE_ID` → puis `POST /client/v4/accounts/$ACCOUNT/pages/projects/website/domains` avec `{"name":"le-label.org"}`. Contrôle : `https://le-label.org/` doit renvoyer notre HTML **avec CSP + HSTS** (sinon c'est toujours le Worker), l'aperçu reste `https://website-1zw.pages.dev`. **✅ fait le 2026-11-26** : routes Worker supprimées (liste vide), CNAME apex → `website-1zw.pages.dev` + custom domains `le-label.org` et `www.le-label.org` sur le projet Pages (vérifié : 200 HTML + CSP/HSTS sur les deux), Email Routing activé via API (MX apex `route1/2/3.mx.cloudflare.net`, SPF fusionné Cloudflare+Brevo, DKIM `cf2024-1._domainkey`, règle `lelabel@le-label.org` → `<adresse Gmail de secours, dans la doc interne Notion>`, test d'envoi OK), emails du site rebasculés sur `lelabel@le-label.org` (`data/config.json`, `security.txt`, JSON-LD). État au 2026-11-26 (vérifié depuis l'extérieur) : GSC propriété vérifiée par DNS (`google-site-verification` TXT à l'apex), sitemap 200 (9 URL le-label.org) + robots OK, pas de noindex — soumettre `https://le-label.org/sitemap.xml` dans GSC → Sitemaps si pas déjà fait. DNSSEC activé côté Cloudflare (API, statut `pending`) — DS à publier chez le registrar si le domaine n'est pas encore chez Cloudflare Registrar : `le-label.org. 3600 IN DS 2371 13 2 546B03C0B7784BC77614FE77DF22AB0E683D64026571ACCF754091CCC0ED1895` (le statut passe à `active` ensuite). EcoIndex : re-scan manuel sur https://rweb.greenit.fr avec `https://le-label.org/?eco=2` (anti-cache) — conditions déjà vérifiées : `media="print"` présent (RWEB_0031), `content-encoding: br` sur HTML/CSS/JS/SVG/XML/TXT (RWEB_0076), 0 fichier police servi, 0 requête tierce. Brevo (envoi campagnes/newsletter) est préservé : TXT `brevo-code` (vérification domaine), SPF apex inclut `include:spf.brevo.com`, CNAME DKIM `brevo1/brevo2._domainkey` passés en **DNS-only** (gris) le 2026-11-26 pour que la clé soit résoluble (vérifié : TXT OK), DMARC `rua` chez Brevo inchangé. Le changement de MX ne concerne que la réception. Pour quitter Brevo plus tard : supprimer `brevo-code`, les 2 CNAME et l'include SPF. Envoi depuis `lelabel@le-label.org` (fait le 2026-11-26, vérifié via DoH 1.1.1.1 + 8.8.8.8) : SPF apex = `v=spf1 include:_spf.mx.cloudflare.net include:spf.brevo.com include:_spf.google.com ~all` ; DMARC = `v=DMARC1; p=none; rua=mailto:rua@dmarc.brevo.com,mailto:lelabel@le-label.org`. Relais d'envoi au choix : SMTP Brevo `smtp-relay.brevo.com:587` (clé SMTP + expéditeur `lelabel@le-label.org` à valider — le mail de validation arrive via Email Routing dans le gmail) ou Gmail « Envoyer en tant que » (SPF Google déjà inclus ; DKIM non aligné, OK tant que DMARC p=none). Checklist envoi vérifiée le 2026-11-26 via DoH Google (13/13 ✅) : SPF cloudflare+brevo+google, DMARC double rua, MX Cloudflare, DKIM cf2024-1 + brevo1 + brevo2 résolubles, brevo-code, google-site-verification, smtp-relay.brevo.com résout. Reste : durcir DMARC (`p=quarantine`) dans 2–4 semaines, révoquer le token API temporaire, indexation GSC (quelques jours).
- Projet Pages connecté au repo GitLab dans le dashboard (build natif Cloudflare) : le « Deploy command » `npx wrangler deploy` échoue avec « The version of Vite used in the project (...) cannot be automatically configured. Please update the Vite version to at least 6.0.0 » car wrangler traite le projet en Worker. Deux options : (1) déconnecter l'intégration Git du projet Pages (projet → Settings → Builds → disconnect) et laisser la CI GitLab déployer via `wrangler pages deploy dist` (nécessite alors les variables `CLOUDFLARE_API_TOKEN` / `CLOUDFLARE_ACCOUNT_ID`, non protégées si `main` ne l'est pas) ; - Build natif Pages qui échoue en phase « Deploying » avec `Authentication error [code: 10000]` quand la deploy command est un wrangler : dans l'environnement de build Pages, ne **pas** définir soi-même `CLOUDFLARE_API_TOKEN`/`CLOUDFLARE_ACCOUNT_ID` (variables d'environnement de build du projet → à supprimer si présentes) et **laisser le « Deploy command » vide** avec « Build output directory » = `dist` : Pages déploie alors nativement, sans wrangler. `wrangler.jsonc` doit contenir `"pages_build_output_dir": "dist"` (champ exigé par Pages, sinon warning). `npx wrangler deploy` (Worker) est à éviter ici : droit Workers Scripts: Edit requis + auto-config Vite ≥ 6.
- (2) **option retenue** — build natif Cloudflare, deploy command vide, output dir `dist` ; le job GitLab ne fait plus que build + validate.

- Erreur wrangler dans le job `deploy` : « it's necessary to set a CLOUDFLARE_API_TOKEN environment variable » → la variable n'est pas injectée. Causes possibles : clé mal nommée, variable créée sur un autre projet/groupe, ou variable cochée **Protected** alors que la branche `main` ne l'est pas (GitLab n'injecte les variables protégées que sur les branches protégées). Correctif : décocher « Protected » (garder « Masked »), ou protéger `main` avec « Allowed to push : Maintainers » + « Allow force push » (le miroir GitHub pousse en `--force`).
- Erreur wrangler `GET /memberships ... Authentication failed (status: 400) [code: 9106]` → `CLOUDFLARE_ACCOUNT_ID` absent du job (mêmes causes : Protected sur branche non protégée, mauvaise clé, mauvais projet). Sans Account ID, wrangler tente de résoudre le compte via `/memberships`, interdit à un token limité à Pages. Correctif : définir `CLOUDFLARE_ACCOUNT_ID` (32 caractères hex, non protégé). Test local : `CLOUDFLARE_API_TOKEN=... CLOUDFLARE_ACCOUNT_ID=... npx wrangler whoami`.
- Erreur wrangler `pages/projects/<nom> ... Project not found [code: 8000007]` → le projet Pages n'existe pas encore sur le compte Cloudflare. Correctif : le créer dans le dashboard (Workers & Pages → Create application → Pages → Create a project, nom exactement `website`), ou laisser la pipeline le faire (elle exécute `wrangler pages project create <nom> --production-branch=main` avant le deploy — wrangler 4 exige le flag `--production-branch`, sinon « Must specify a production branch »). Le nom doit correspondre exactement à `CF_PAGES_PROJECT_NAME`.
- Erreur wrangler `POST /accounts/.../pages/projects ... An unknown error occurred [code: 8000000]` → incident/bug connu côté Cloudflare (HTTP 500 sur la création de projet via l'API ; le token est OK, les GET passent). Correctif : créer le projet **dans le dashboard** (Workers & Pages → Create application → Pages → Create a project, nom `website`, branche de production `main`), puis relancer le job `deploy`. Si le dashboard renvoie aussi 8000000, attendre que l'incident Cloudflare passe (la pipeline réessaie à chaque run grâce au `|| echo`).
- Si le 9106 persiste même avec Account ID renseigné : recréer le token Cloudflare en ajoutant la permission **User → User Details → Read**, puis mettre à jour la variable `CLOUDFLARE_API_TOKEN`.
- Après correction des variables, relancer sans nouveau commit : bouton **Retry** sur le job `deploy` de la pipeline en échec, ou `git commit --allow-empty && git push`.
- Erreur « protected branch » au miroir GitHub → GitLab : `main` est protégée sans force-push autorisé → la déprotéger, ou appliquer le réglage ci-dessus.

