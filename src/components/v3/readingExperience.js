import { navigation } from './navigation.js'

const navIds = new Set(navigation.map(({ id }) => id))

// Use flow geometry, not the temporary translate of the entry animation.
function flowBounds(node) {
  let top = -scrollY
  for (let element = node; element; element = element.offsetParent) top += element.offsetTop
  return { top, bottom: top + node.offsetHeight }
}

// Split the track halfway between successive items. The current item keeps a
// small overlap on either side, so a pause or slight reversal won't flip it.
function readingZone(nodes, line, previous, reach, hysteresis) {
  const bounds = nodes.map(flowBounds)
  const current = nodes.indexOf(previous)
  const edge = reach + (current >= 0 ? hysteresis : 0)
  if (line < bounds[0].top - edge || line > bounds.at(-1).bottom + edge) return undefined

  let index = 0
  while (index < bounds.length - 1) {
    const boundary = (bounds[index].bottom + bounds[index + 1].top) / 2
    const deadband = current < 0 ? 0 : current <= index ? hysteresis : -hysteresis
    if (line < boundary + deadband) break
    index++
  }
  return nodes[index]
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
  let bloomZone
  let bloomExit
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

  function updateBloom(wanted) {
    if (reduced.matches) bloomExit = undefined
    if (bloomExit) {
      if (wanted === bloomExit.word) {
        // A reversal can restore the outgoing word without lighting its neighbor.
        bloomExit = undefined
        activeWord = swap(undefined, wanted, 'v3-bloom-current')
      }
      return
    }
    if (activeWord && activeWord !== wanted && !reduced.matches) {
      const outgoing = activeWord
      activeWord = swap(activeWord, undefined, 'v3-bloom-current')
      // Ask for the actual CSS transition, including an interrupted entry.
      // If there is no transition, the next word can light immediately.
      const transition = outgoing.getAnimations?.().find(({ transitionProperty }) => transitionProperty === 'text-shadow')
      if (transition) {
        const exit = { word: outgoing }
        bloomExit = exit
        function finishExit() {
          if (bloomExit !== exit) return
          bloomExit = undefined
          schedule() // Re-read the current zone; never activate an old destination.
        }
        void transition.finished.then(finishExit, finishExit)
        return
      }
    }
    activeWord = swap(activeWord, wanted, 'v3-bloom-current')
  }

  function updateSignal(top, bottom) {
    const section = problem.getBoundingClientRect()
    const rect = signal.getBoundingClientRect()
    if (section.bottom <= top || section.top >= bottom) {
      signalPlayed = false
      endSignal()
    } else if (reduced.matches || rect.bottom <= top || rect.top >= bottom) endSignal()
    else if (!signalPlayed && !navigating && rect.top >= top && rect.bottom <= bottom) {
      signalPlayed = true
      signal.classList.add('v3-signal-running')
    }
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

    const reach = Math.min(compact.matches ? 58 : 46, available * .12)
    const step = section === problem ? readingZone(steps, readLine, activeStep, reach, 9) : undefined
    activeStep = swap(activeStep, step, 'v3-reading-current')
    bloomZone = compact.matches && section === solution
      ? readingZone(words, top + available / 2, bloomZone, Math.min(84, available * .14), 13)
      : undefined
    updateBloom(bloomZone)
    updateSignal(top, innerHeight)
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
      bloomExit = undefined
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
