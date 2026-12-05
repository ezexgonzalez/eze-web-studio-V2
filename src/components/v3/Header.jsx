import { useEffect, useRef, useState } from 'react'
import symbol from '../../assets/v3/symbol.svg'
import { navigation } from './navigation'
import { Arrow } from './primitives.jsx'

export function Brand({ withName = false, onClick }) {
  return (
    <a className="v3-brand" href="#inicio" onClick={onClick} aria-label="Eze Web Studio — Inicio">
      <img src={symbol} alt="" width="30" height="28" />
      {withName && <span>EZE WEB STUDIO</span>}
    </a>
  )
}

export default function Header() {
  const [active, setActive] = useState('')
  const [open, setOpen] = useState(false)
  const header = useRef(null)
  const details = useRef(null)
  const trigger = useRef(null)
  const panel = useRef(null)

  useEffect(() => {
    if (!window.IntersectionObserver || !window.ResizeObserver) return
    let observer
    const sync = () => {
      observer?.disconnect()
      const top = Math.min(header.current.offsetHeight, Math.floor(innerHeight / 2))
      const bottom = Math.max(0, innerHeight - top - 2)
      const current = new Set()
      observer = new IntersectionObserver((entries) => {
        entries.forEach(({ target, intersectionRect }) => {
          if (intersectionRect.height > 0) current.add(target)
          else current.delete(target)
        })
        const section = [...current][0]?.id
        setActive(navigation.some(({ id }) => id === section) ? section : '')
      }, { rootMargin: `-${top}px 0px -${bottom}px 0px`, threshold: [0, 0.00001] })
      document.querySelectorAll('#v3-content > section[id], .v3-footer').forEach((section) => observer.observe(section))
    }
    const resize = new ResizeObserver(sync)
    resize.observe(header.current)
    addEventListener('resize', sync)
    sync()
    return () => {
      observer?.disconnect()
      resize.disconnect()
      removeEventListener('resize', sync)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    const media = matchMedia('(min-width: 768px)')
    const locked = [document.querySelector('#v3-content'), document.querySelector('.v3-footer'), document.querySelector('.v3-skip')]
    const previousOverflow = document.documentElement.style.overflow
    const mobileMenu = details.current
    const toggle = trigger.current
    function closeOnDesktop() {
      if (media.matches) {
        mobileMenu.open = false
        header.current.querySelector('.v3-brand').focus()
      }
    }
    function keyboard(event) {
      if (event.key === 'Escape') {
        event.preventDefault()
        mobileMenu.open = false
        toggle.focus()
      } else if (event.key === 'Tab') {
        const links = [header.current.querySelector('.v3-brand'), toggle, ...panel.current.querySelectorAll('a')]
        if (event.shiftKey && document.activeElement === links[0]) {
          event.preventDefault()
          links.at(-1).focus()
        } else if (!event.shiftKey && document.activeElement === links.at(-1)) {
          event.preventDefault()
          links[0].focus()
        }
      }
    }
    document.documentElement.style.overflow = 'hidden'
    locked.forEach((element) => { element.inert = true })
    document.addEventListener('keydown', keyboard)
    media.addEventListener('change', closeOnDesktop)
    return () => {
      locked.forEach((element) => { element.inert = false })
      document.documentElement.style.overflow = previousOverflow
      document.removeEventListener('keydown', keyboard)
      media.removeEventListener('change', closeOnDesktop)
    }
  }, [open])

  function selectMobile(event) {
    if (!details.current.open || event.defaultPrevented || event.button ||
      event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
    details.current.open = false
    trigger.current.focus({ preventScroll: true })
  }

  return (
    <header className="v3-header" ref={header}>
      <div className="v3-wrap v3-header-row">
        <Brand onClick={selectMobile} />
        <nav className="v3-desktop-nav" aria-label="Navegación principal">
          {navigation.map(({ id, label }) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined}>
              <span>{label}</span>{id === 'contacto' && <Arrow />}
            </a>
          ))}
        </nav>
        <details className="v3-mobile-menu" ref={details} onToggle={(event) => setOpen(event.currentTarget.open)}>
          <summary ref={trigger} aria-controls="v3-mobile-links">
            <span className="v3-menu-open-label">MENÚ</span>
            <span className="v3-menu-close-label">CERRAR</span>
          </summary>
          <nav className="v3-menu-panel" id="v3-mobile-links" ref={panel} aria-label="Navegación móvil">
            <div className="v3-wrap v3-menu-links">
              {navigation.map(({ id, label }) => (
                <a key={id} href={`#${id}`} onClick={selectMobile} aria-current={active === id ? 'location' : undefined}>
                  <span>{label}</span><Arrow />
                </a>
              ))}
            </div>
          </nav>
        </details>
      </div>
    </header>
  )
}
