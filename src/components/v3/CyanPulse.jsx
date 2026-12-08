import { useEffect, useRef } from 'react'

const rows = ['  . + .  ', '  + | +  ', '+---+---+', '  + | +  ', '  . + .  ']
const rings = [
  [0, 0, 340, 1160], [6.6, 506, 892, 1802], [13, 997, 1426, 2424],
  [13.2, 1013, 1443, 2444], [18.5, 1419, 1886, 2959], [19.8, 1519, 1995, 3086],
  [26, 1995, 2513, 3689], [26.4, 2025, 2546, 3728], [29.2, 2240, 2780, 4000],
]
const cycle = 4000
const delay = 600

function ringAt(x, y) {
  const distance = Math.hypot((x - 4) * 6.6, (y - 2) * 13)
  return rings.findIndex(([radius]) => Math.abs(radius - distance) < 0.12)
}

function smoothstep(value) {
  const u = Math.min(1, Math.max(0, value))
  return u * u * (3 - 2 * u)
}

export default function CyanPulse() {
  const signature = useRef(null)

  useEffect(() => {
    const primary = signature.current
    const compact = document.querySelector('.v3-pulse-compact')
    const small = matchMedia('(width < 375px)')
    let element = small.matches && compact ? compact : primary
    const hero = primary.closest('.v3-hero')
    if (!hero || !window.IntersectionObserver || !window.matchMedia) return

    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    let elapsed = 0
    let last
    let inView = false
    const clear = () => rings.forEach((_, i) => element.style.removeProperty(`--ring-${i}`))
    function tick(now) {
      if (last !== undefined) elapsed += now - last
      last = now
      if (elapsed >= delay) {
        const t = (elapsed - delay) % cycle
        rings.forEach(([, start, peak, end], index) => {
          const opacity = t < peak
            ? smoothstep((t - start) / (peak - start))
            : smoothstep((end - t) / (end - peak))
          element.style.setProperty(`--ring-${index}`, `${(opacity * 100).toFixed(2)}%`)
        })
      }
      frame = requestAnimationFrame(tick)
    }
    function sync() {
      const shouldRun = !reduced.matches && !document.hidden && inView
      if (shouldRun && !frame) frame = requestAnimationFrame(tick)
      if (shouldRun) return
      cancelAnimationFrame(frame)
      frame = 0
      last = undefined
      if (reduced.matches) {
        elapsed = 0
        clear()
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting
      sync()
    })
    function relocate() {
      clear()
      element = small.matches && compact ? compact : primary
    }
    observer.observe(hero)
    small.addEventListener('change', relocate)
    reduced.addEventListener('change', sync)
    document.addEventListener('visibilitychange', sync)
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      small.removeEventListener('change', relocate)
      reduced.removeEventListener('change', sync)
      document.removeEventListener('visibilitychange', sync)
      clear()
    }
  }, [])

  return <PulseMark markRef={signature} />
}

export function PulseMark({ compact = false, markRef }) {
  return (
    <pre className={compact ? "v3-pulse-compact" : "v3-pulse"} aria-hidden="true" ref={markRef}>
      {rows.map((row, y) => (
        <span className="v3-pulse-row" key={y}>
          {[...row].map((glyph, x) => glyph === ' ' ? glyph : (
            <span key={x} data-ring={ringAt(x, y) + 1} style={{ '--pulse-tint': `var(--ring-${ringAt(x, y)}, 0%)` }}>{glyph}</span>
          ))}
        </span>
      ))}
    </pre>
  )
}
