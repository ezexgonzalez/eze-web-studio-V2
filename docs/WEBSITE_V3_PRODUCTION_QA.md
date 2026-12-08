# Website V3 — Production Cleanup, SEO & Metadata

Rama: `website-v3`. Base congelada para comparación: `e4a88d1`. QA en Chromium 131 sobre builds locales; sin cambios a Figma, merge ni despliegue.

## Limpieza

Se siguió el grafo desde `main.jsx`, el prerender, los dos HTML estáticos y los ejemplos optativos. No se encontraron referencias activas a los recursos retirados.

| Removido | Alcance |
| --- | --- |
| Runtime V2 | Efectos y Hero Motion Lab, layout y secciones V2, hooks de Hero/carrusel/motion, `siteMotion.js`, siete módulos de datos retirados y el helper `ArrowUpRight`. |
| Estilos y medios V2 | Cinco hojas de sección y 43 assets de contacto, FAQ, Hero, Problema y Proyectos. El JPEG de Fitness vigente en V3 no cambió. |
| Recursos públicos | Licencias de los efectos retirados y `og-image.png`, sustituida anteriormente por `og-image-v2.png`. También `main` usa la variante vigente. El historial de Git conserva los archivos anteriores. |
| Dependencias y pruebas | `@tsparticles/{engine,react,slim}`, `embla-carousel-react` y `motion`; cuatro archivos de pruebas de partículas, carrusel y motion V2. Se fijó jsdom como dependencia de desarrollo para las pruebas vigentes. |

Se conservan FAQ y datos de contacto, Inter completa y sus licencias, el símbolo original de las páginas estáticas, los ejemplos y sus helpers, tokens, primitivas y tipografía. Tailwind permanece en la cadena de estilos del HTML estático y en el soporte de ejemplos.

## SEO y rutas

- Title y descripciones aprobados intactos. Canónica y `og:url` en `https://ezewebstudio.com.ar/`, `og:locale=es_AR`, documento `es-AR` y Twitter Summary Large Image. PNG social de 1200×630, 48.311 bytes, sin cambios de bytes ni URL. SVG, ICO y Apple Touch Icon conservados y accesibles.
- Organización y sitio en JSON-LD: estudio, URL, logo oficial, correo e Instagram que ya aparecen en el sitio. Los nodos se enlazan mediante `publisher`.
- `robots.txt` deja acceder a los recursos y anuncia el sitemap. `sitemap.xml` incluye solo la landing canónica. Privacidad y 404 conservan `noindex` y quedan fuera del sitemap, con acceso de rastreo a sus directivas. Referencia: [Google Search Central: canónicas](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls).
- En el preview, `/` y `/privacidad` responden 200; rutas inexistentes devuelven la página 404 con HTTP 404. Pruebas sobre el HTML entregado: prerender, un H1, jerarquía H1–H3, nombres de sección, `alt`, anchors y enlaces externos seguros.

## Peso y rendimiento

| Medida | Base | Limpieza |
| --- | ---: | ---: |
| Dependencias directas de runtime | 7 | 2 |
| Paquetes de runtime en lockfile, con transitivas | 52 | 3 |
| Entradas totales del lockfile, sin contar la raíz | 235 | 224 |
| JS de landing, sin compresión | 217.810 B | 217.810 B |
| CSS de landing, sin compresión | 29.039 B | 29.418 B |
| `dist/` completo, archivos sin compresión | 1.123.871 B | 1.241.790 B |
| Inter solicitada por las páginas actuales | 352.240 B | 142.780 B |

El JS activo ya excluía el legado antes de la limpieza. La descarga de Inter baja 209.460 bytes (~59 %) sin modificar la fuente aprobada: se sirve un subconjunto de la misma variable para texto latino y se mantiene el archivo completo para caracteres fuera de ese rango. El respaldo explica el aumento de tamaño de `dist/`, pero Chromium no lo descarga con el contenido actual. El JPEG de Fitness conserva 1448×1086, 321.616 bytes, dimensiones reservadas y carga diferida. La prueba de WebP sin pérdida resultó mayor (552.542 bytes), por lo que no se sustituyó la foto.

Para regenerar el subconjunto desde el archivo original, usar FontTools con soporte Brotli:
```sh
pyftsubset src/assets/fonts/InterVariable.woff2 \
  --output-file=src/assets/fonts/InterVariable-Latin.woff2 --flavor=woff2 \
  --unicodes=U+0020-007E,U+00A0-017F,U+0300-036F,U+2000-206F,U+20AC,U+2122,U+2190-2199 \
  --layout-features='*'
```
Si se modifica el subconjunto, sincronizar `unicode-range` con los glifos disponibles y repetir la comparación visual.

### Lighthouse

Lighthouse 12.8.2 y Chromium 131; tres cargas frías por combinación, medianas. Mismos perfiles de simulación antes y después: preset Desktop y Mobile por defecto. Servidor local sin compresión HTTP, archivos de producción prerenderizados. No son métricas de campo ni del CDN.

| Perfil | Performance | LCP | CLS | TBT | Bytes transferidos |
| --- | ---: | ---: | ---: | ---: | ---: |
| Desktop | 98 → 99 | 0,98 → 0,81 s | 0,0007 → 0,0014 | 0 → 0 ms | 1.006.233 → 798.070 |
| Mobile | 69 → 78 | 5,41 → 4,14 s | 0,0009 → 0,0016 | 0 → 0 ms | 1.021.327 → 813.164 |

SEO y Best Practices: 100 en ambos tamaños y builds. Accesibilidad: Desktop 100, Mobile 95, sin cambios. Lighthouse señala contraste puntual de textos de Problema mientras el reveal arranca con baja opacidad; el aviso ya estaba en la base. La composición y el motion aprobados se mantuvieron. No es una certificación WCAG. El LCP Mobile sigue siendo el principal punto de seguimiento en el QA final; Lighthouse identificó el párrafo del Hero y predominó el retraso de render.

### Coste del movimiento en Chromium

Medianas de tres sesiones por build, con Chrome DevTools Protocol. Tiempo acumulado de tareas del hilo principal; incluye eventos, estilos y pintura, no mide GPU. Se midieron 1,6 s con Cyan Pulse visible y un recorrido de scroll automatizado de 2,8 s.

| Viewport y preferencia | Hero en reposo | Recorrido |
| --- | ---: | ---: |
| 390×844, movimiento activo | 72 → 77 ms | 174 → 222 ms |
| 390×844, movimiento reducido | 26 → 18 ms | 97 → 69 ms |
| 1440×900, movimiento activo | 64 → 58 ms | 220 → 207 ms |

Se observó actividad de Cyan Pulse en el Hero y pausa fuera de pantalla; con movimiento reducido el pulso quedó estático. La muestra y el scroll sintético no permiten atribuir las diferencias de CPU al cambio de fuente ni estimar fluidez en teléfonos físicos. No se cambiaron los efectos para mejorar el puntaje.

### Regresión visual y funcional

Comparación contra el build base con fuentes listas, imagen decodificada y movimiento reducido: **sin píxeles distintos** en las capturas completas de la landing a 360×800, 390×844, 430×932, 768×1024, 1366×768, 1440×900 y 1920×1080, ni en Privacidad y 404 a 390 y 1440. Sin overflow horizontal ni errores de página o recursos en esas capturas.

Con movimiento habilitado se repitieron cambios de etapa en ambos sentidos, histéresis, hover prioritario, Bloom sin superposición, Lost Signal completo y reentrada. Se verificaron Dark Glass, Escape, foco, enlaces con URL limpia y acordeón. Sin JavaScript se carga la landing completa, el menú nativo funciona y se puede usar el acordeón. En ese fallback el menú debe cerrarse manualmente tras seguir un anchor, igual que en la base.

`npm run check`, `npm test` (tres pruebas de integración/regresión) y `git diff --check` en verde. CI ejecuta instalación reproducible, lint y los tests sobre un build nuevo.

Pendiente: aceptación en equipos reales de Dirección y comprobación de estados HTTP, crawlers, previews sociales y datos de campo en Cloudflare Pages si más adelante se autoriza el despliegue.
