import test from 'node:test'
import assert from 'node:assert/strict'
import { JSDOM } from 'jsdom'
import { createReadingExperience } from '../src/components/v3/readingExperience.js'

test('V3 scroll stabilizes Reading Sequence, hands off White Bloom and replays Lost Signal only on reentry', async (t) => {
  const dom = new JSDOM(`
    <header></header>
    <main>
      <section id="problema">
        <ol class="v3-steps"><li></li><li></li><li></li><li></li></ol>
        <em class="v3-lost-signal">una consulta que no llega.</em>
      </section>
      <section id="solucion">
        ${'<article class="v3-principle"><h3></h3></article>'.repeat(3)}
      </section>
    </main>`)
  const [header, main, problem, solution, signal] = ['header', 'main', '#problema', '#solucion', '.v3-lost-signal']
    .map(selector => dom.window.document.querySelector(selector))
  const current = (selector, active) => [...main.querySelectorAll(selector)].findIndex(node => node.classList.contains(active))
  let pending
  let controller
  const globals = {
    window: dom.window,
    scrollY: 0,
    innerHeight: 844,
    requestAnimationFrame: (callback) => { pending = callback; return 1 },
    cancelAnimationFrame: () => { pending = undefined },
    matchMedia: (query) => Object.assign(new EventTarget(), { matches: query.includes('768px') }),
  }
  const originals = Object.fromEntries(Object.keys(globals).map(key => [key, Object.getOwnPropertyDescriptor(globalThis, key)]))
  for (const [key, value] of Object.entries(globals)) Object.defineProperty(globalThis, key, { configurable: true, writable: true, value })
  t.after(() => {
    controller?.destroy()
    for (const [key, original] of Object.entries(originals)) {
      if (original) Object.defineProperty(globalThis, key, original)
      else delete globalThis[key]
    }
    dom.window.close()
  })
  function place(element, top, height) {
    Object.defineProperties(element, { offsetTop: { value: top }, offsetHeight: { value: height } })
    element.getBoundingClientRect = () => ({ top: top - scrollY, bottom: top - scrollY + height })
  }
  const stepSelector = '.v3-steps li'
  const wordSelector = '.v3-principle h3'
  const words = [...solution.querySelectorAll(wordSelector)]
  header.getBoundingClientRect = () => ({ bottom: 64 })
  place(problem, 800, 1400)
  place(solution, 2200, 1300)
  place(signal, 2070, 55)
  problem.querySelectorAll(stepSelector).forEach((node, index) => place(node, 1060 + index * 175, 170))
  words.forEach((node, index) => place(node, 2380 + index * 245, 64))
  controller = createReadingExperience(header, main, () => {})
  function scroll(y) {
    globalThis.scrollY = y
    controller.schedule()
    const update = pending
    pending = undefined
    update()
  }

  for (const [y, wanted] of [[650, 0], [940, 1], [1000, 2], [980, 2], [970, 1], [990, 1], [1000, 2], [1230, 3]]) {
    scroll(y)
    assert.equal(current(stepSelector, 'v3-reading-current'), wanted)
  }

  scroll(1200)
  assert(!signal.classList.contains('v3-signal-running')) // The phrase is clipped.
  scroll(1290)
  assert(signal.classList.contains('v3-signal-running'))
  signal.dispatchEvent(Object.assign(new dom.window.Event('animationend'), { animationName: 'v3-signal-source' }))
  scroll(1300)
  assert(!signal.classList.contains('v3-signal-running'))
  scroll(2160)
  scroll(1300)
  assert(signal.classList.contains('v3-signal-running'))

  const outgoing = Promise.withResolvers()
  words[0].getAnimations = () => [{ transitionProperty: 'text-shadow', finished: outgoing.promise }]
  scroll(1940)
  assert.equal(current(wordSelector, 'v3-bloom-current'), 0)
  scroll(2190)
  assert.equal(current(wordSelector, 'v3-bloom-current'), -1)
  scroll(2450)
  assert.equal(current(wordSelector, 'v3-bloom-current'), -1)
  outgoing.resolve()
  await outgoing.promise
  scroll(2450)
  assert.equal(current(wordSelector, 'v3-bloom-current'), 2)
})
