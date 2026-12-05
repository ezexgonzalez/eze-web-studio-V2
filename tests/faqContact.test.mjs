// QA-only DOM dependency outside the repository; same setup as carousel tests.
// EWS_QA_JSDOM=/absolute/path/to/jsdom/lib/api.js node --test tests/faqContact.test.mjs
import test from 'node:test'
import assert from 'node:assert/strict'
import { createServer } from 'vite'
import React, { act } from 'react'
import { createRoot } from 'react-dom/client'
import { renderToStaticMarkup } from 'react-dom/server'

const approved = [
  ['tipos', '¿Qué tipo de páginas web hacen?', 'Podemos evaluar páginas para negocios, sitios institucionales, catálogos para mostrar productos, portfolios y otros proyectos web. Definimos qué podemos hacer según las necesidades de cada proyecto.'],
  ['precio', '¿Cuánto cuesta una página web?', 'El precio depende de lo que necesitás mostrar y de cómo debe funcionar tu página. Primero conocemos tu proyecto y después te presentamos una propuesta con el precio y lo que incluye.'],
  ['antes-de-empezar', '¿Qué necesito para empezar?', 'No necesitás conocimientos técnicos. Contanos sobre tu negocio y qué querés lograr. Si tenés fotos, textos o un logo, los usamos como punto de partida.'],
  ['tiempos', '¿Cuánto tiempo lleva hacer una página web?', 'Depende del proyecto y del material disponible. Antes de comenzar acordamos un plazo estimado para que sepas qué esperar.'],
  ['renovacion', '¿Y si ya tengo una página web?', 'Podemos revisar la que ya tenés y evaluar si conviene renovarla o desarrollar una nueva, según su estado y lo que necesites.'],
  ['dominio', '¿Qué pasa con el dominio de mi página?', 'El dominio es la dirección de tu web. Te ayudamos a registrarlo a tu nombre o a conectar el que ya tengas. Su costo y renovación se acuerdan por separado.'],
  ['administracion', '¿Tengo que pagar todos los meses?', 'El desarrollo se paga una vez. La administración mensual es opcional: también podemos entregarte la página publicada en una cuenta a tu nombre. El dominio y otros costos se acuerdan aparte.'],
  ['cambios', '¿Puedo pedir cambios después?', 'Sí. Antes de empezar acordamos las revisiones incluidas. Después de publicar, podés solicitar otros cambios, que se presupuestan por separado o se realizan según el plan contratado.'],
]

test('V3 FAQ content, open state, ARIA and approved contact/nav destinations', async () => {
  const { JSDOM } = await import(process.env.EWS_QA_JSDOM || 'jsdom')
  const dom = new JSDOM('<div id="root"></div>', { pretendToBeVisual: true, url: 'http://localhost/' })
  const previous = new Map()
  for (const [key, value] of Object.entries({ window: dom.window, document: dom.window.document, navigator: dom.window.navigator, IS_REACT_ACT_ENVIRONMENT: true })) {
    previous.set(key, Object.getOwnPropertyDescriptor(globalThis, key))
    Object.defineProperty(globalThis, key, { configurable: true, writable: true, value })
  }
  const server = await createServer({ server: { middlewareMode: true, hmr: false, ws: false } })
  const root = createRoot(document.getElementById('root'))
  const errors = [], oldError = console.error
  console.error = (...args) => errors.push(args.join(' '))
  try {
    const { FAQ, Contact } = await server.ssrLoadModule('/src/components/v3/Sections.jsx')
    await act(async () => root.render(React.createElement(React.StrictMode, null,
      React.createElement(FAQ), React.createElement(Contact))))
    const rows = [...document.querySelectorAll('#faq details')]
    assert.equal(rows.length, 8)
    assert.deepEqual(rows.map((row) => row.open), [true, ...Array(7).fill(false)])
    rows.forEach((row, index) => {
      const [id, question, answer] = approved[index]
      const summary = row.querySelector('summary')
      const panel = document.getElementById(summary.getAttribute('aria-controls'))
      assert.equal(row.getAttribute('name'), 'v3-faq')
      assert.equal(summary.id, 'v3-question-' + id)
      assert.equal(summary.querySelector('span').textContent, question)
      assert.equal(panel.textContent, answer)
      assert.equal(summary.getAttribute('aria-expanded'), String(index === 0))
    })
    for (const row of rows) {
      const summary = row.querySelector('summary')
      summary.focus()
      const next = !row.open
      const toggled = new Promise(resolve => row.addEventListener('toggle', resolve, { once: true }))
      summary.click()
      await toggled
      assert.equal(row.open, next)
      assert.equal(summary.getAttribute('aria-expanded'), String(next))
      assert.equal(document.activeElement, summary)
      assert.equal(rows.filter((entry) => entry.open).length, next ? 1 : 0)
    }

    const links = [...document.querySelectorAll('#contacto a')]
    assert.deepEqual([...new Set(links.map(link => link.getAttribute('href')))].sort(), [
      'https://wa.me/5491161993279', 'https://www.instagram.com/ezewebstudio/', 'mailto:ezewebstudio.dev@gmail.com',
    ])
    for (const link of links) {
      if (link.protocol === 'https:') {
        assert.equal(link.target, '_blank')
        assert.equal(link.rel, 'noopener noreferrer')
      } else assert(!link.hasAttribute('target'))
    }

    const { default: App } = await server.ssrLoadModule('/src/App.jsx')
    const app = renderToStaticMarkup(React.createElement(App))
    const appDom = new JSDOM(app)
    const doc = appDom.window.document
    assert.equal(doc.querySelector('.v3-desktop-nav a:last-child').getAttribute('href'), '#contacto')
    assert.equal(doc.querySelector('.v3-menu-panel a:last-child').getAttribute('href'), '#contacto')
    assert.equal(doc.querySelector('.v3-hero-actions a:last-child').getAttribute('href'), '#contacto')
    const ids = [...doc.querySelectorAll('[id]')].map(node => node.id)
    assert.equal(ids.length, new Set(ids).size)
    assert(!app.includes('hola@ezewebstudio.com'))
    appDom.window.close()
    assert.equal(errors.length, 0, errors.join('\n'))
  } finally {
    await act(async () => root.unmount())
    await server.close(); console.error = oldError; dom.window.close()
    for (const [key, descriptor] of previous) { if (descriptor) Object.defineProperty(globalThis, key, descriptor); else delete globalThis[key] }
  }
})
