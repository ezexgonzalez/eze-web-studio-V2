import { readFile, writeFile } from 'node:fs/promises'
import { render } from '../node_modules/.cache/ews-static/entry-static.js'

const index = new URL('../dist/index.html', import.meta.url)
const html = await readFile(index, 'utf8')
const placeholder = '<div id="root"></div>'
if (!html.includes(placeholder)) throw new Error('Missing landing prerender target')
await writeFile(index, html.replace(placeholder, () => `<div id="root">${render()}</div>`))
