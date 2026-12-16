# Worker « dépôt de démo » — Le Label Records

Remplace le `mailto:` avec pièce jointe : formulaire `/le-label/demo` → ce Worker → **R2 (juridiction UE)** + **mail de confirmation** à l'émetteur (Brevo transactionnel).

## Déploiement (compte Cloudflare gratuit)

```bash
cd workers/demo-form
npx wrangler login

# 1. Bucket R2 en juridiction UE (10 Go gratuits) + règle de cycle de vie 30 jours
npx wrangler r2 bucket create le-label-demos --jurisdiction eu
# Cycle de vie (dashboard R2 → le-label-demos → Settings → Object lifecycle rules :
#   Delete objects 30 days after upload) ou via API S3 PutBucketLifecycleConfiguration.

# 2. Secrets
npx wrangler secret put BREVO_API_KEY     # clé API transactionnelle Brevo (déjà utilisée pour la newsletter)
npx wrangler secret put NOTIFY_WEBHOOK    # optionnel : webhook Matrix/Telegram pour notifier le label

# 3. Déployer + domaine custom
npx wrangler deploy
# Dashboard Workers → le-label-demo-form → Settings → Triggers → Custom Domains : demo.le-label.org
```

## Côté site (Pages)

Ajouter la variable d'environnement **VITE_DEMO_FORM_URL = https://demo.le-label.org**
(dashboard Pages → projet « website » → Settings → Environment variables → Production),
puis rebuild. Le formulaire poste en multipart vers ce Worker.

## Contrat API

`POST https://demo.le-label.org` (multipart/form-data, champs tous obligatoires) :
- `artiste`, `email`, `teaser` (min 50 car.), `lien` (https), `fichier` (audio, max 50 Mo), `website` (honeypot)

Réponse : `{ "ok": true, "ref": "demo-…" }` ou `{ "ok": false, "error": "…" }` (400/405/413/500).

Le fichier est stocké dans `demos/<ref>/<fichier>` + `demos/<ref>/meta.json`, supprimé automatiquement après 30 jours (lifecycle R2).
