import { Link } from 'react-router-dom'

export default function Button({ to, href, children, className = '', ...rest }) {
  const cls = `button${className ? ` ${className}` : ''}`
  if (to) {
    return (
      <Link to={to} className={cls} {...rest}>
        {children}
      </Link>
    )
  }
  const external = rest.target === '_blank'
  return (
    <a href={href} className={cls} {...rest}>
      {children}
      {external && <span className="visually-hidden"> (s'ouvre dans un nouvel onglet)</span>}
    </a>
  )
}
