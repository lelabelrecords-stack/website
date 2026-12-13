export default function Hero({ title, sub, actions, withLogo = false, compact = false }) {
  return (
    <section className={compact ? 'hero hero--compact' : 'hero'}>
      <h1 className={withLogo ? 'hero-title hero-title--logo' : compact ? 'hero-title hero-title--page' : 'hero-title'}>{title}</h1>
      {sub ? <p className="hero-sub">{sub}</p> : null}
      {actions ? <div className="hero-actions">{actions}</div> : null}
    </section>
  )
}
