import { useEffect, useRef, useState } from 'react'
import symbol from '../../assets/v3/symbol.svg'
import { getAnchorTop, navigation } from './navigation'
import { Arrow } from './primitives.jsx'
import { PulseMark } from './CyanPulse.jsx'
import { createReadingExperience } from './readingExperience.js'

export function Brand({ withName = false }) {
  return (
    <a className="v3-brand" href="#inicio" aria-label="Eze Web Studio — Inicio">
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
  const releaseMenu = useRef(null)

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
    releaseMenu.current = () => {
      locked.forEach((element) => { element.inert = false })
      document.documentElement.style.overflow = previousOverflow
      document.removeEventListener('keydown', keyboard)
      media.removeEventListener('change', closeOnDesktop)
      releaseMenu.current = null
    }
    return () => releaseMenu.current?.()
  }, [open])

  useEffect(() => {
    let settleTimer
    let scrolling = false
    const reading = createReadingExperience(header.current, document.getElementById('v3-content'), setActive)
    const notify = (target) => document.dispatchEvent(new CustomEvent('v3:anchor-scroll', { detail: target }))
    function finish() {
      if (!scrolling) return
      clearTimeout(settleTimer)
      scrolling = false
      reading.setNavigating(false)
      notify(null)
    }
    function onScroll() {
      reading.schedule()
      if (!scrolling) return
      clearTimeout(settleTimer)
      settleTimer = setTimeout(finish, 120)
    }
    function navigate(event) {
      if (event.defaultPrevented || event.button || event.ctrlKey || event.metaKey ||
        event.shiftKey || event.altKey) return

      const link = event.target.closest?.('a[href^="#"]')
      const hash = link?.getAttribute('href')
      if (!hash || hash === '#' || link.hasAttribute('download') ||
        (link.target && link.target !== '_self')) return
      const target = document.getElementById(hash.slice(1))
      if (!target || !document.getElementById('v3-content').contains(target)) return

      event.preventDefault()
      if (details.current.open) {
        details.current.open = false
        releaseMenu.current?.()
      }
      if (location.hash) history.replaceState(history.state, '', location.pathname + location.search)
      target.focus({ preventScroll: true })
      const top = getAnchorTop(target, header.current)
      clearTimeout(settleTimer)
      scrolling = true
      reading.setNavigating(true)
      notify(target)
      window.scrollTo({ top })
      settleTimer = setTimeout(finish, 160)
    }

    document.addEventListener('click', navigate)
    document.addEventListener('scrollend', finish)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      finish()
      reading.destroy()
      document.removeEventListener('click', navigate)
      document.removeEventListener('scrollend', finish)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <header className="v3-header" ref={header}>
      <div className="v3-wrap v3-header-row">
        <Brand />
        <PulseMark compact />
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
                <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined}>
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
