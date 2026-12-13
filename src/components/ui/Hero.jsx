export default function Hero({ title, sub, actions, withLogo = false }) {
  return (
    <section className="hero">
      <h1 className={withLogo ? 'hero-title hero-title--logo' : 'hero-title'}>{title}</h1>
      {sub ? <p className="hero-sub">{sub}</p> : null}
      {actions ? <div className="hero-actions">{actions}</div> : null}
    </section>
  )
}
