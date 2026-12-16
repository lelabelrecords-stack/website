// Worker Cloudflare — dépôt de démos Le Label Records
// POST multipart/form-data -> validation -> stockage R2 (juridiction UE) ->
// mail de confirmation à l'émetteur (Brevo transactionnel) + copie au label + webhook Matrix (optionnel).
// Aucune pièce jointe mail : le fichier reste en R2, supprimé auto après 30 jours (lifecycle, voir README).

const cors = (origin) => ({
  'Access-Control-Allow-Origin': origin,
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type'
})

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || ''
    const allowed = env.ALLOWED_ORIGIN || 'https://le-label.org'
    const headers = { ...cors(allowed.includes(origin) ? origin : allowed), 'Content-Type': 'application/json' }

    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers })
    if (request.method !== 'POST') {
      return new Response(JSON.stringify({ ok: false, error: 'Méthode non autorisée' }), { status: 405, headers })
    }

    let form
    try {
      form = await request.formData()
    } catch {
      return new Response(JSON.stringify({ ok: false, error: 'Formulaire illisible' }), { status: 400, headers })
    }

    // honeypot anti-spam
    if (form.get('website')) {
      return new Response(JSON.stringify({ ok: true, ref: 'ok' }), { status: 200, headers }) // silencieux
    }

    const artiste = (form.get('artiste') || '').toString().trim()
    const email = (form.get('email') || '').toString().trim()
    const teaser = (form.get('teaser') || '').toString().trim()
    const lien = (form.get('lien') || '').toString().trim()
    const fichier = form.get('fichier')

    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    const lienOk = /^https?:\/\/.+\..+/.test(lien)
    const fileOk = fichier && typeof fichier === 'object' && fichier.size > 0
    const maxBytes = (parseInt(env.MAX_FILE_MB || '50', 10)) * 1024 * 1024

    if (!artiste || !emailOk || teaser.length < 50 || !lienOk || !fileOk) {
      return new Response(
        JSON.stringify({ ok: false, error: 'Champs manquants ou invalides (artiste, e-mail valide, teaser 50 car. min., lien https, fichier audio).' }),
        { status: 400, headers }
      )
    }
    if (fichier.size > maxBytes) {
      return new Response(JSON.stringify({ ok: false, error: `Fichier trop lourd (max ${env.MAX_FILE_MB || 50} Mo).` }), { status: 413, headers })
    }

    const ref = `demo-${new Date().toISOString().slice(0, 10)}-${Math.random().toString(36).slice(2, 8)}`
    const safeName = (fichier.name || 'demo').replace(/[^\w.\-]+/g, '_').slice(0, 80)

    // 1) stockage R2 (bucket créé en juridiction UE — voir README)
    await env.DEMO_BUCKET.put(`demos/${ref}/${safeName}`, fichier.stream(), {
      httpMetadata: { contentType: fichier.type || 'application/octet-stream' }
    })
    await env.DEMO_BUCKET.put(
      `demos/${ref}/meta.json`,
      JSON.stringify({ ref, artiste, email, teaser, lien, fichier: safeName, size: fichier.size, date: new Date().toISOString() }, null, 2),
      { httpMetadata: { contentType: 'application/json' } }
    )

    // 2) mail de confirmation à l'émetteur + copie au label (Brevo transactionnel)
    const from = env.FROM_EMAIL || 'demos@le-label.org'
    const labelMail = env.LABEL_EMAIL || from
    const subject = `Démo reçue — ${artiste} (réf. ${ref})`
    const text = `Bonjour ${artiste},\n\nVotre démo a bien été déposée (référence ${ref}).\n\nRécap :\n- Teaser : ${teaser}\n- Lien : ${lien}\n- Fichier : ${safeName} (${(fichier.size / 1048576).toFixed(1)} Mo)\n\nLe fichier est stocké sur notre espace sécurisé (juridiction UE) et sera supprimé automatiquement après 30 jours.\nNous revenons vers vous après écoute.\n\nLe Label Records — Nîmes`
    if (env.BREVO_API_KEY) {
      const payload = {
        sender: { name: 'Le Label Records', email: from },
        to: [{ email, name: artiste }],
        cc: [{ email: labelMail }],
        subject,
        textContent: text
      }
      await fetch('https://api.brevo.com/v3/smtp/email', {
        method: 'POST',
        headers: { 'api-key': env.BREVO_API_KEY, 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      }).catch(() => {})
    }

    // 3) notification légère optionnelle (Matrix/Telegram…)
    if (env.NOTIFY_WEBHOOK) {
      await fetch(env.NOTIFY_WEBHOOK, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: `🎧 Nouvelle démo : ${artiste} — réf. ${ref} — ${lien}` })
      }).catch(() => {})
    }

    return new Response(JSON.stringify({ ok: true, ref }), { status: 200, headers })
  }
}
