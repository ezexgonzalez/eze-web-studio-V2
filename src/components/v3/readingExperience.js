import { navigation } from './navigation.js'

const navIds = new Set(navigation.map(({ id }) => id))

function closestInZone(nodes, line, reach) {
  let closest
  let distance = Infinity
  for (const node of nodes) {
    const { top, bottom } = node.getBoundingClientRect()
    if (top >= line + reach || bottom <= line - reach) continue
    const offset = Math.abs((top + bottom) / 2 - line)
    if (offset < distance) {
      closest = node
      distance = offset
    }
  }
  return closest
}

// The header's existing scroll handler schedules this controller. No independent
// scroll observer or animation loop is needed for the reading effects.
export function createReadingExperience(header, main, onSection) {
  const sections = [...main.querySelectorAll(':scope > section')]
  const problem = main.querySelector('#problema')
  const steps = [...problem.querySelectorAll('.v3-steps > li')]
  const signal = problem.querySelector('.v3-lost-signal')
  const solution = main.querySelector('#solucion')
  const words = [...solution.querySelectorAll('.v3-principle h3')]
  const compact = matchMedia('(width < 768px)')
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  let frame = 0
  let activeSection = ''
  let activeStep
  let activeWord
  let bloomHandoff
  let signalPlayed = false
  let navigating = false

  function swap(prev, next, className) {
    if (prev !== next) {
      prev?.classList.remove(className)
      next?.classList.add(className)
    }
    return next
  }

  function endSignal(event) {
    if (!event || event.animationName === 'v3-signal-source') signal.classList.remove('v3-signal-running')
  }

  function update() {
    frame = 0
    header.classList.toggle('v3-header-scrolled', scrollY > 0)
    const top = header.getBoundingClientRect().bottom
    const available = Math.max(1, innerHeight - top)
    const readLine = top + available * .46
    const section = sections.find((element) => {
      const rect = element.getBoundingClientRect()
      return rect.top <= readLine && rect.bottom > readLine
    })
    const id = navIds.has(section?.id) ? section.id : ''
    if (activeSection !== id) {
      activeSection = id
      onSection(id)
    }

    const reach = Math.min(compact.matches ? 70 : 56, available * .14)
    const step = section === problem ? closestInZone(steps, readLine, reach) : undefined
    activeStep = swap(activeStep, step, 'v3-reading-current')
    const word = compact.matches && section === solution
      ? closestInZone(words, top + available / 2, Math.min(100, available * .16))
      : undefined
    if (reduced.matches) {
      clearTimeout(bloomHandoff)
      bloomHandoff = undefined
    }
    if (activeWord && activeWord !== word && !reduced.matches) {
      activeWord = swap(activeWord, undefined, 'v3-bloom-current')
      // Give the previous word time to fade out before lighting the next one.
      bloomHandoff = setTimeout(() => {
        bloomHandoff = undefined
        schedule()
      }, 190)
    } else if (!bloomHandoff) activeWord = swap(activeWord, word, 'v3-bloom-current')

    if (reduced.matches) endSignal()
    else if (section === problem && !signalPlayed && !navigating) {
      const rect = signal.getBoundingClientRect()
      const middle = (rect.top + rect.bottom) / 2
      if (middle >= top + available * .12 && middle <= top + available * .74) {
        signalPlayed = true
        signal.classList.add('v3-signal-running')
      }
    }
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(update)
  }

  const resize = window.ResizeObserver ? new ResizeObserver(schedule) : null
  resize?.observe(main)
  resize?.observe(header)
  window.addEventListener('resize', schedule)
  reduced.addEventListener('change', schedule)
  signal.addEventListener('animationend', endSignal)
  schedule()

  return {
    schedule,
    setNavigating(value) {
      navigating = value
      schedule()
    },
    destroy() {
      cancelAnimationFrame(frame)
      clearTimeout(bloomHandoff)
      resize?.disconnect()
      window.removeEventListener('resize', schedule)
      reduced.removeEventListener('change', schedule)
      signal.removeEventListener('animationend', endSignal)
      activeStep = swap(activeStep, undefined, 'v3-reading-current')
      activeWord = swap(activeWord, undefined, 'v3-bloom-current')
      endSignal()
      header.classList.remove('v3-header-scrolled')
    },
  }
}
