// Run after npm run build. HTTP/DOM checks, not browser visual certification.
import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { JSDOM } from 'jsdom'
import { preview } from 'vite'

test('static privacy/404 pages, actual preview statuses, assets and Footer home/privacy links', async () => {
  const server = await preview({ preview: { host: '127.0.0.1', port: 0, open: false } })
  const base = `http://127.0.0.1:${server.httpServer.address().port}`
  const doms = []
  const load = async (path, status) => {
    const response = await fetch(base + path)
    assert.equal(response.status, status, path)
    const text = await response.text()
    const dom = new JSDOM(text); doms.push(dom)
    return dom.window.document
  }
  try {
    const home = await load('/', 200)
    const approvedTitle = 'Diseño y desarrollo web personalizado | Eze Web Studio'
    const approvedDescription = 'Diseñamos páginas web para negocios y profesionales, adaptadas a su identidad y pensadas para presentar sus productos y servicios con claridad.'
    const canonical = 'https://ezewebstudio.com.ar/'
    assert.equal(home.documentElement.lang, 'es-AR')
    assert.equal(home.title, approvedTitle)
    assert.equal(home.querySelector('meta[property="og:title"]').content, approvedTitle)
    assert.equal(home.querySelector('meta[name="twitter:title"]').content, approvedTitle)
    assert.equal(home.querySelectorAll('link[rel="canonical"]').length, 1)
    assert.equal(home.querySelector('link[rel="canonical"]').href, canonical)
    assert.equal(home.querySelector('meta[name="description"]').content, approvedDescription)
    assert.equal(home.querySelector('meta[name="robots"]'), null)
    const social = {
      'og:locale': 'es_AR', 'og:url': canonical,
      'og:description': approvedDescription, 'twitter:description': approvedDescription,
      'og:image': 'https://ezewebstudio.com.ar/og-image-v2.png',
      'og:image:width': '1200', 'og:image:height': '630', 'og:image:type': 'image/png',
      'og:image:alt': 'Eze Web Studio: Diseño y desarrollo web personalizado',
      'twitter:card': 'summary_large_image',
      'twitter:image': 'https://ezewebstudio.com.ar/og-image-v2.png',
      'twitter:image:alt': 'Eze Web Studio: Diseño y desarrollo web personalizado',
    }
    for (const [key, value] of Object.entries(social)) {
      const tags = home.querySelectorAll(`meta[${key.startsWith('og:') ? 'property' : 'name'}="${key}"]`)
      assert.equal(tags.length, 1, key)
      assert.equal(tags[0].content, value, key)
    }
    const { '@context': context, '@graph': graph } = JSON.parse(home.querySelector('script[type="application/ld+json"]').textContent)
    assert.equal(context, 'https://schema.org')
    assert.equal(graph.length, 2)
    const organization = graph.find(node => node['@type'] === 'Organization')
    const website = graph.find(node => node['@type'] === 'WebSite')
    assert.equal(website.publisher['@id'], organization['@id'])
    assert.equal(website.inLanguage, home.documentElement.lang)
    for (const node of graph) {
      assert.equal(node.name, 'Eze Web Studio')
      assert.equal(node.url, canonical)
    }
    assert.equal(organization.email, home.querySelector('#contacto a[href^="mailto:"]').href.slice(7))
    assert.deepEqual(organization.sameAs, [home.querySelector('#contacto a[href*="instagram.com"]').href])
    assert.equal(organization.logo, new URL(home.querySelector('link[rel="apple-touch-icon"]').getAttribute('href'), canonical).href)
    const robots = await fetch(base + '/robots.txt')
    assert.equal(robots.status, 200)
    assert.match(robots.headers.get('content-type'), /^text\/plain/)
    assert.match(await robots.text(), /^User-agent: \*\nAllow: \/\n\nSitemap: https:\/\/ezewebstudio\.com\.ar\/sitemap\.xml\n$/)
    const sitemap = await fetch(base + '/sitemap.xml')
    assert.equal(sitemap.status, 200)
    assert.match(sitemap.headers.get('content-type'), /^(application|text)\/xml/)
    const xml = new JSDOM(await sitemap.text(), { contentType: 'application/xml' })
    doms.push(xml)
    assert.equal(xml.window.document.documentElement.namespaceURI, 'http://www.sitemaps.org/schemas/sitemap/0.9')
    assert.deepEqual([...xml.window.document.querySelectorAll('urlset > url > loc')].map(node => node.textContent), [canonical])
    const image = await fetch(base + '/og-image-v2.png')
    assert.equal(image.status, 200)
    assert.match(image.headers.get('content-type'), /^image\/png/)
    const imageBytes = Buffer.from(await image.arrayBuffer())
    assert.deepEqual(imageBytes, await readFile('public/og-image-v2.png'))
    assert.deepEqual(imageBytes, await readFile('dist/og-image-v2.png'))
    assert.equal(imageBytes.subarray(0, 8).toString('hex'), '89504e470d0a1a0a')
    assert.equal(imageBytes.readUInt32BE(16), 1200)
    assert.equal(imageBytes.readUInt32BE(20), 630)
    const privacy = await load('/privacidad', 200)
    assert.equal(privacy.querySelector('h1').textContent, 'Política de privacidad')
    assert.equal(privacy.documentElement.lang, 'es')
    assert.equal(privacy.querySelector('link[rel="canonical"]').href, 'https://ezewebstudio.com.ar/privacidad')
    assert.equal(privacy.querySelector('.privacy-pending'), null)
    assert.match(privacy.body.textContent, /Ezequiel Gonzalez/)
    assert.match(privacy.body.textContent, /Cloudflare Pages, plan Free/)
    assert.match(privacy.body.textContent, /verificación en dos pasos/)
    assert.match(privacy.body.textContent, /no garantiza la eliminación de registros o copias de seguridad/)
    assert.match(privacy.body.textContent, /Microsoft Clarity/)
    assert.match(privacy.body.textContent, /grabaciones de sesión/)
    assert(privacy.querySelector('[data-analytics-settings][hidden]'))
    assert(home.querySelector('[data-analytics-banner][hidden]'))
    assert(home.querySelector('#contacto[data-clarity-mask="true"]'))
    assert(!home.querySelector('script[src*="clarity.ms"]'))
    assert(!privacy.querySelector('script[src*="clarity.ms"]'))
    assert.equal(privacy.querySelector('meta[name="robots"]').content, 'noindex')
    assert.match(privacy.body.textContent, /Ley argentina 25\.326/)
    assert.equal(privacy.querySelector('a[href^="mailto:"]').href, 'mailto:ezewebstudio.dev@gmail.com')
    assert.equal(privacy.querySelector('time').dateTime, '2026-12-09')
    for (const path of ['/no-existe', '/carpeta/proyecto-inexistente?origen=test', '/assets/ausente.png']) {
      const missing = await load(path, 404)
      assert.equal(missing.querySelector('h1').textContent, 'Esta página no existe.')
      assert.equal(missing.querySelector('.information-home-cta').getAttribute('href'), '/')
      assert.match(missing.querySelector('.information-home-cta').textContent, /VOLVER AL INICIO/)
      assert.equal(missing.querySelector('meta[name="robots"]').content, 'noindex')
      assert.equal(missing.querySelectorAll('script, canvas, form').length, 0)
    }
    const head = await fetch(base + '/ruta-que-no-existe', { method: 'HEAD' })
    assert.equal(head.status, 404); assert.equal(await head.text(), '')
    const sourceSymbol = await readFile('src/assets/brand/ews-symbol.svg')
    for (const doc of [privacy, await load('/404.html', 200)]) {
      assert.equal(doc.querySelectorAll('h1').length, 1)
      assert.equal(doc.querySelectorAll('form, canvas').length, 0)
      assert.equal(doc.querySelectorAll('script').length, doc === privacy ? 1 : 0)
      const symbol = doc.querySelector('.information-brand img')
      assert.deepEqual(Buffer.from(symbol.src.split(',')[1], 'base64'), sourceSymbol)
      assert.equal(doc.querySelector('.information-brand').getAttribute('aria-label'), 'Eze Web Studio — Inicio')
      for (const link of doc.querySelectorAll('link[href^="/"]')) {
        if (link.rel === 'canonical') continue
        const response = await fetch(base + link.getAttribute('href'))
        assert.equal(response.status, 200, link.href)
        if (link.rel === 'stylesheet') {
          const css = await response.text()
          assert(!css.includes('@theme'))
          if (link.getAttribute('href').includes('/assets/information-pages-')) {
            assert(css.includes('--color-background:#050708'))
            assert(css.includes('--font-sans:Inter') || css.includes('--font-sans:"Inter"'))
          }
          for (const [, url] of css.matchAll(/url\(([^)]+)\)/g)) {
            const font = await fetch(base + url.replaceAll('"', ''))
            assert.equal(font.status, 200)
            assert((await font.arrayBuffer()).byteLength > 0)
          }
        }
      }
    }
    const footer = home.querySelector('footer')
    assert.equal(footer.querySelector('a[href="/privacidad"]').tabIndex, 0)
    assert.equal(footer.querySelector('a[href="#inicio"]:last-child').textContent, 'Volver arriba ↑')
    assert.deepEqual([...footer.querySelectorAll('nav a[href^="#"]')].map((link) => link.hash),
      ['#proyectos', '#estudio', '#faq', '#contacto'])
    assert.equal(footer.querySelector('.v3-brand span').textContent, 'EZE WEB STUDIO')

    // Ensure production still includes the landing when scripts are blocked.
    assert.equal(home.querySelectorAll('main > section').length + home.querySelectorAll('footer').length, 8)
    assert.equal(home.querySelectorAll('h1').length, 1)
    let lastLevel = 0
    for (const heading of home.querySelectorAll('h1,h2,h3,h4,h5,h6')) {
      const level = Number(heading.tagName[1])
      assert(level <= lastLevel + 1, heading.textContent)
      lastLevel = level
    }
    for (const section of home.querySelectorAll('main > section')) {
      const heading = home.getElementById(section.getAttribute('aria-labelledby'))
      assert(section.contains(heading))
      assert.equal(heading.tagName, section.id === 'inicio' ? 'H1' : 'H2')
    }
    for (const img of home.images) assert(img.hasAttribute('alt'))
    assert.match(home.querySelector('.v3-project-photo img').alt, /Fitness/i)
    for (const link of home.querySelectorAll('a[href^="#"]')) assert(home.getElementById(link.hash.slice(1)), link.href)
    for (const link of home.querySelectorAll('a[target="_blank"]')) {
      assert(link.relList.contains('noopener'))
      assert(link.relList.contains('noreferrer'))
    }
    assert.equal(home.querySelectorAll('#faq details').length, 8)
    assert.equal(home.querySelectorAll('#faq details[open]').length, 1)
    assert.equal(home.querySelectorAll('.v3-project-grid article').length, 1)
    assert.equal(home.querySelector('.v3-project-card .v3-action').href, 'https://eze-demo-gimnasio.vercel.app/')
    const photo = await fetch(base + home.querySelector('.v3-project-photo img').getAttribute('src'))
    assert.equal(photo.status, 200)
    assert.deepEqual(Buffer.from(await photo.arrayBuffer()), await readFile('src/assets/v3/fitness.jpg'))
    for (const selector of ['main .v3-ripple', 'header .v3-ripple-compact']) {
      const orb = home.querySelector(selector)
      assert.equal(orb.getAttribute('aria-hidden'), 'true')
      assert(orb.querySelector('canvas'))
      assert(!orb.hasAttribute('data-state'))
    }
    const mainStyles = await fetch(base + home.querySelector('link[rel="stylesheet"][href*="/assets/main-"]').getAttribute('href'))
    const fallback = (await mainStyles.text()).match(/url\(([^)]*ripple-still[^)]*\.png)\)/)
    assert(fallback, 'static Ripple fallback must ship with the prerender')
    const still = await fetch(base + fallback[1].replaceAll('"', ''))
    assert.equal(still.status, 200)
    assert.match(still.headers.get('content-type'), /^image\/png/)
    const config = JSON.parse(await readFile('vercel.json', 'utf8'))
    assert.deepEqual(config, { cleanUrls: true })
  } finally {
    await server.close()
    doms.forEach(dom => dom.window.close())
  }
})
