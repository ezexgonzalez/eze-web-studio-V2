# Eze Web Studio — Website V3

Sitio oficial de Eze Web Studio. V3 mantiene **Equilibrio editorial**: composición oscura, Inter, Bodoni Moda e IBM Plex Mono locales y acentos cyan. El nombre del repositorio conserva el sufijo V2 por continuidad.

## Desarrollo

Requisitos: Node.js 22 (22.13 o posterior; versión de CI) o 24 y npm.

```sh
npm ci
npm run dev
npm run check
npm test
npm run preview
```

`check` ejecuta lint y build. `test` construye el sitio y ejecuta el conjunto de regresión con Node y jsdom, igual que CI. El preview sirve `dist/`.

## Arquitectura y rutas

- `src/App.jsx` ordena las secciones de V3. `src/components/v3` contiene navegación, contenido y motion. No hay router, carrusel ni motor de partículas en producción.
- El build prerenderiza la landing y luego React hidrata el HTML; el contenido, los enlaces y los controles nativos siguen disponibles sin JS.
- `/privacidad` y `404.html` son páginas estáticas con `noindex`. Una ruta inexistente debe servir la página 404 con estado HTTP 404. El preview local valida ese contrato; el hosting final es Cloudflare Pages.
- `public/` contiene los iconos, la imagen social vigente, `robots.txt` y `sitemap.xml`. La URL canónica es `https://ezewebstudio.com.ar/`.
- `src/examples` es material optativo. Conserva sus utilidades en `src/components/ui`, `src/utils/contactUrls.js` y los estilos compartidos de ejemplos; no se importa desde la landing. Tailwind se usa en su soporte y en el CSS de las páginas estáticas.

## Referencias vigentes

- [Estado actual y límites de producción](docs/CURRENT_STATE.md)
- [Handoff V3 en Figma](https://www.figma.com/design/aw1k9uSQJhmNGeODZY7BC3?node-id=356-84)
- [QA de producción y SEO](docs/WEBSITE_V3_PRODUCTION_QA.md)
- [Guías frontend](docs/FRONTEND_SKILLS.md)
- [Privacidad y 404](docs/PRIVACY_AND_404.md), para el contrato de publicación.

La documentación de bloques V2, incluidos Hero Motion Lab, Proyectos/Embla, Desktop Fit y Editorial Motion, queda como referencia histórica. No describe el código activo de Website V3.
