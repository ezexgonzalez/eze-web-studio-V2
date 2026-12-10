const productionOrigin = 'https://ezewebstudio.com.ar'
const preferenceKey = 'ews-analytics-consent-v1'
const tagUrl = 'https://www.clarity.ms/tag/zql4p45hlw'

export function setupClarityConsent(window) {
  if (window.location.origin !== productionOrigin) return
  const { document } = window
  const banner = document.querySelector('[data-analytics-banner]')
  const settings = document.querySelector('[data-analytics-settings]')
  const controls = banner || settings
  if (!controls) return

  const status = controls.querySelector('[data-analytics-status]')
  const read = () => {
    try { return window.localStorage.getItem(preferenceKey) }
    catch { return null }
  }
  let preference = read()
  let tag
  let queue

  function sendConsent(value) {
    window.clarity?.('consentv2', { ad_Storage: 'denied', analytics_Storage: value })
  }

  function clearAnalyticsCookies() {
    for (const name of ['_clck', '_clsk']) {
      const expired = `${name}=; Max-Age=0; Path=/; Secure`
      document.cookie = expired
      document.cookie = `${expired}; Domain=ezewebstudio.com.ar`
    }
  }

  function start() {
    if (!banner || tag || preference !== 'granted' || read() !== 'granted') return
    // Official Clarity asynchronous bootstrap, gated by consent. Queue the
    // V2 signal before inserting the tag so it is available at startup.
    queue = function () { (queue.q ||= []).push(arguments) }
    window.clarity = window.clarity || queue
    sendConsent('granted')
    tag = document.createElement('script')
    tag.async = true
    tag.src = tagUrl
    document.head.append(tag)
  }

  function synchronize() {
    if (preference !== 'granted' && tag) {
      // A pending script must not consume the earlier grant if it completes
      // during revocation. A running SDK can continue in cookieless mode
      // after denial, so reload into a document that never loads it.
      if (window.clarity === queue) queue.q = []
      try { sendConsent('denied') }
      finally {
        tag.remove()
        clearAnalyticsCookies()
        window.location.reload()
      }
      return
    }
    if (banner) banner.hidden = preference === 'granted' || preference === 'denied'
    if (settings) {
      settings.hidden = false
      status.textContent = preference === 'granted' ? 'Analítica activada.' : 'Analítica desactivada.'
    }
    start()
  }

  controls.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-analytics-choice]')
    if (!button || !controls.contains(button)) return
    const choice = button.dataset.analyticsChoice
    if (choice !== 'granted' && choice !== 'denied') return
    try {
      window.localStorage.setItem(preferenceKey, choice)
    } catch {
      // Fail closed if this browser cannot store permission.
      if (choice === 'granted') {
        status.textContent = 'No pudimos guardar tu elección. La analítica sigue desactivada.'
        return
      }
      try { window.localStorage.removeItem(preferenceKey) } catch { /* storage unavailable */ }
    }
    preference = choice
    if (choice === 'denied' && !tag) clearAnalyticsCookies()
    const restoreFocus = banner?.contains(document.activeElement)
    synchronize()
    if (restoreFocus) document.getElementById('v3-content')?.focus({ preventScroll: true })
  })

  function refreshPreference() {
    // Only a choice made in this tab (or saved when loading it) can start the
    // tag. A rejection or revocation in another tab always takes effect here.
    const saved = read()
    if (saved !== 'granted' || settings) preference = saved
    synchronize()
  }

  window.addEventListener('storage', (event) => {
    if (event.key === preferenceKey || event.key === null) refreshPreference()
  })
  window.addEventListener('pageshow', (event) => {
    if (event.persisted) refreshPreference()
  })
  synchronize()
}
