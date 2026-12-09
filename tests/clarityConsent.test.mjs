import test from 'node:test'
import assert from 'node:assert/strict'
import { JSDOM } from 'jsdom'
import { setupClarityConsent } from '../src/lib/clarity-consent.js'

const origin = 'https://ezewebstudio.com.ar'
const key = 'ews-analytics-consent-v1'

function page(t, { url = origin, saved, settings = false } = {}) {
  const dom = new JSDOM(
    `<main id="v3-content" tabindex="-1"></main>
     <aside data-analytics-${settings ? 'settings' : 'banner'} hidden>
       <p role="status" data-analytics-status></p>
       <button data-analytics-choice="denied">Rechazar</button>
       <button data-analytics-choice="granted">Aceptar</button>
     </aside>`, { url },
  )
  t.after(() => dom.window.close())
  const { document, localStorage } = dom.window
  const fake = new EventTarget()
  let reloads = 0
  Object.assign(fake, { document, localStorage, location: { origin: new URL(url).origin, reload: () => reloads++ } })
  if (saved) localStorage.setItem(key, saved)
  setupClarityConsent(fake)
  return {
    fake, document, localStorage,
    banner: document.querySelector('aside'),
    click: (choice) => document.querySelector(`button[data-analytics-choice="${choice}"]`).click(),
    tags: () => [...document.head.querySelectorAll('script')],
    reloads: () => reloads,
  }
}

test('Clarity stays off before acceptance, after rejection and outside the exact HTTPS production origin', (t) => {
  for (const url of ['http://localhost:4173', 'https://preview.pages.dev', 'https://www.ezewebstudio.com.ar', 'http://ezewebstudio.com.ar']) {
    const p = page(t, { url, saved: 'granted' })
    assert(p.banner.hidden)
    assert.equal(p.tags().length, 0)
    assert.equal(p.fake.clarity, undefined)
  }

  const p = page(t)
  assert(!p.banner.hidden)
  assert.equal(p.tags().length, 0)
  p.click('denied')
  assert(p.banner.hidden)
  assert.equal(p.localStorage.getItem(key), 'denied')
  assert.equal(p.tags().length, 0)
  assert.equal(p.fake.clarity, undefined)
  assert.equal(page(t, { saved: 'denied' }).tags().length, 0)
})

test('Clarity queues analytics opt-in and advertising denial before loading the async tag', (t) => {
  const p = page(t)
  p.click('granted')
  p.click('granted')
  assert.equal(p.tags().length, 1)
  assert.equal(p.tags()[0].src, 'https://www.clarity.ms/tag/zql4p45hlw')
  assert.equal(p.tags()[0].async, true)
  assert.deepEqual(p.fake.clarity.q.map((args) => [...args]), [['consentv2', {
    ad_Storage: 'denied', analytics_Storage: 'granted',
  }]])
  const stored = page(t, { saved: 'granted' })
  assert.equal(stored.tags().length, 1)
})

test('Privacy settings never load the tag; withdrawal clears cookies and stops active landing tabs', (t) => {
  const settings = page(t, { saved: 'granted', settings: true })
  assert(!settings.banner.hidden)
  settings.document.cookie = '_clck=tracking; Secure; Path=/'
  settings.click('denied')
  assert.equal(settings.localStorage.getItem(key), 'denied')
  assert.equal(settings.document.cookie, '')
  assert.equal(settings.tags().length, 0)

  const active = page(t, { saved: 'granted' })
  const signals = []
  active.fake.clarity = (...args) => signals.push(args)
  active.localStorage.setItem(key, 'denied')
  active.fake.dispatchEvent(Object.assign(new Event('storage'), { key }))
  assert.deepEqual(signals, [['consentv2', { ad_Storage: 'denied', analytics_Storage: 'denied' }]])
  assert.equal(active.tags().length, 0)
  assert.equal(active.reloads(), 1)

  const pending = page(t, { saved: 'granted' })
  pending.localStorage.setItem(key, 'denied')
  pending.fake.dispatchEvent(Object.assign(new Event('pageshow'), { persisted: true }))
  assert.deepEqual(pending.fake.clarity.q.map((args) => [...args]), [['consentv2', {
    ad_Storage: 'denied', analytics_Storage: 'denied',
  }]])
  assert.equal(pending.reloads(), 1)
})
