import arrow from '../../assets/v3/arrow.svg'

export function Arrow() {
  return <span className="v3-arrow" aria-hidden="true" style={{ '--arrow-source': `url("${arrow}")` }} />
}

export function Action({ href, children, solid = false, external = false, className = '' }) {
  return (
    <a className={`v3-action ${solid ? 'v3-action-solid' : ''} ${className}`} href={href}
      target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined}>
      <span>{children}</span><Arrow />
    </a>
  )
}

export function Label({ children, className = '' }) {
  return <p className={`v3-label ${className}`}>{children}</p>
}
