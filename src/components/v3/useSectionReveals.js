import { useEffect } from 'react'

export function useSectionReveals(content) {
  useEffect(() => {
    if (!window.IntersectionObserver || !window.matchMedia) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const root = content.current
    const targets = [...root.querySelectorAll('[data-reveal]')]
    let observer

    function sync() {
      observer?.disconnect()
      if (reduced.matches) {
        targets.forEach((target) => target.classList.remove('v3-revealed'))
        return
      }
      const currentObserver = new IntersectionObserver((entries) => {
        if (reduced.matches || currentObserver !== observer) return
        entries.forEach(({ target, intersectionRatio }) => {
          if (intersectionRatio < (target.dataset.reveal === 'photo' ? .25 : .18)) return
          currentObserver.unobserve(target)
          target.dataset.revealDone = ''
          if (!target.contains(document.activeElement)) target.classList.add('v3-revealed')
        })
      }, { threshold: [.18, .25], rootMargin: '0px 0px -8% 0px' })
      observer = currentObserver
      targets.filter((target) => !Object.hasOwn(target.dataset, 'revealDone'))
        .forEach((target) => currentObserver.observe(target))
    }

    function finish(event) {
      const target = event.target.closest('.v3-revealed')
      if (!target) return
      // The serif finishes after the Inter entrance; let both complete.
      if (target.dataset.reveal === 'studio' && event.target.tagName !== 'EM') return
      target.classList.remove('v3-revealed')
    }

    function showFocused(event) {
      event.target.closest('.v3-revealed')?.classList.remove('v3-revealed')
    }

    sync()
    root.addEventListener('animationend', finish)
    root.addEventListener('focusin', showFocused)
    reduced.addEventListener('change', sync)
    return () => {
      observer?.disconnect()
      root.removeEventListener('animationend', finish)
      root.removeEventListener('focusin', showFocused)
      reduced.removeEventListener('change', sync)
    }
  }, [content])
}
