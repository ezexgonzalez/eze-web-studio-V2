import { useEffect } from 'react'

export function useSectionReveals(content) {
  useEffect(() => {
    if (!window.IntersectionObserver || !window.matchMedia) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const desktop = window.matchMedia('(min-width: 768px)')
    const header = document.querySelector('.v3-header')
    const root = content.current
    const pending = new Set(root.querySelectorAll('[data-reveal]'))
    const armed = new Map()
    let near
    let visible
    let navigating = false

    function clear(target) {
      clearTimeout(armed.get(target))
      armed.delete(target)
      target.classList.remove('v3-reveal-ready', 'v3-revealed')
    }

    function consume(target, animate = false) {
      const wasReady = armed.has(target)
      clear(target)
      pending.delete(target)
      near?.unobserve(target)
      visible?.unobserve(target)
      if (animate && wasReady && !target.contains(document.activeElement)) {
        target.classList.add('v3-revealed')
      }
    }

    function prepare(target, rect) {
      // Never hide something that has already painted in the viewport.
      if (!pending.has(target) || armed.has(target) || target.contains(document.activeElement) ||
          (rect.top < innerHeight && rect.bottom > 0)) return
      target.classList.add('v3-reveal-ready')
      // Fail open if the observer is stalled or the user stops just below a target.
      armed.set(target, setTimeout(() => clear(target), 3400))
    }

    function isReadable(rect) {
      const top = header?.getBoundingClientRect().bottom ?? 0
      return Math.min(innerHeight, rect.bottom) - Math.max(top, rect.top) >= Math.min(24, rect.height / 4)
    }

    function sync() {
      near?.disconnect()
      visible?.disconnect()
      if (reduced.matches) {
        root.querySelectorAll('.v3-reveal-ready, .v3-revealed').forEach(clear)
        return
      }
      near = new IntersectionObserver((entries) => {
        if (reduced.matches) return
        entries.forEach(({ target, isIntersecting, boundingClientRect }) => {
          if (isIntersecting) prepare(target, boundingClientRect)
          else if (armed.has(target) && boundingClientRect.top >= innerHeight) clear(target)
        })
      }, { rootMargin: '160px 0px' })
      const top = header?.offsetHeight ?? 0
      visible = new IntersectionObserver((entries) => {
        if (reduced.matches || navigating) return
        entries.forEach(({ target, intersectionRect, boundingClientRect }) => {
          if (pending.has(target) && intersectionRect.height >= Math.min(20, boundingClientRect.height / 4)) consume(target, true)
        })
      }, { rootMargin: `-${top}px 0px -24px`, threshold: [0, .04, .14, .25] })
      pending.forEach((target) => { near.observe(target); visible.observe(target) })
    }

    function onNavigation(event) {
      const destination = event.detail
      navigating = Boolean(destination)
      if (reduced.matches) return
      if (destination) {
        pending.forEach((target) => {
          if (destination.contains(target)) prepare(target, target.getBoundingClientRect())
        })
      } else {
        pending.forEach((target) => {
          if (isReadable(target.getBoundingClientRect())) consume(target, true)
        })
      }
    }

    function finish(event) {
      const target = event.target.closest('.v3-revealed')
      if (!target || (target.dataset.reveal === 'studio' && event.target.tagName !== 'EM')) return
      clear(target)
    }

    function showFocused(event) {
      const target = event.target.closest('[data-reveal]')
      if (target) consume(target)
    }

    sync()
    root.addEventListener('animationend', finish)
    root.addEventListener('focusin', showFocused)
    document.addEventListener('v3:anchor-scroll', onNavigation)
    reduced.addEventListener('change', sync)
    desktop.addEventListener('change', sync)
    return () => {
      near?.disconnect()
      visible?.disconnect()
      root.querySelectorAll('.v3-reveal-ready, .v3-revealed').forEach(clear)
      root.removeEventListener('animationend', finish)
      root.removeEventListener('focusin', showFocused)
      document.removeEventListener('v3:anchor-scroll', onNavigation)
      reduced.removeEventListener('change', sync)
      desktop.removeEventListener('change', sync)
    }
  }, [content])
}
