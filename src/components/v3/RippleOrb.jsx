import { useEffect, useRef } from 'react'
import { Ripple } from '../../vendor/fabric-kit/ripple-engine.js'

const modes = ['thinking', 'searching', 'listening']
const modeDuration = 4000

export default function RippleOrb({ compact = false }) {
  const orb = useRef(null)

  useEffect(() => {
    const root = orb.current
    const hero = compact ? document.getElementById('inicio') : root
    if (!hero || !window.IntersectionObserver || !window.Path2D) return
    if (!root.querySelector('canvas').getContext('2d')) return

    const layout = matchMedia(compact ? '(width < 375px)' : '(width >= 375px)')
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    let visible = false
    let engine
    let timer
    let mode = 0

    function sync() {
      clearInterval(timer)
      if (!layout.matches) {
        engine?.destroy()
        engine = undefined
        delete root.dataset.state
        return
      }
      if (!visible || document.hidden || reduced.matches) {
        engine?.set({ paused: true })
        if (reduced.matches) delete root.dataset.state
        return
      }
      const state = modes[mode]
      if (!engine) engine = new Ripple(root, { state, size: compact ? 56 : 96 })
      else engine.set({ state, paused: false })

      timer = setInterval(() => {
        mode = (mode + 1) % modes.length
        engine.set({ state: modes[mode] })
      }, modeDuration)
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      sync()
    })
    observer.observe(hero)
    layout.addEventListener('change', sync)
    reduced.addEventListener('change', sync)
    document.addEventListener('visibilitychange', sync)
    return () => {
      clearInterval(timer)
      observer.disconnect()
      layout.removeEventListener('change', sync)
      reduced.removeEventListener('change', sync)
      document.removeEventListener('visibilitychange', sync)
      engine?.destroy()
      delete root.dataset.state
    }
  }, [compact])

  return <span ref={orb} className={compact ? 'v3-ripple-compact' : 'v3-ripple'} aria-hidden="true"><canvas /></span>
}
