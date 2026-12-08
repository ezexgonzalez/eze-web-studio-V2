# Website V3 — Viewport & Navigation Refinement

Rama `website-v3` · base revisada `be158d3` · para revisión de Dirección. Sin merge ni despliegue.

- **FAQ.** El anchor encuadra el contenido, sin contar el padding exterior de transición. Se elimina el mínimo de 884 px: el alto lo determina el acordeón. Filas Desktop de 52–63 px según la altura disponible, Mobile de 68 px, sin cambios en jerarquía tipográfica. Cuando el contenido cabe entra completo; cuando crece, el título queda a la vista y el resto se alcanza con scroll normal.
- **Hero Mobile.** Centrado en `100dvh - header` (fallback `100svh`), sin cortar contenido cuando el viewport es bajo. Cyan Pulse está en el flujo por encima del titular a partir de 375 px y permanece en la franja del header a 360 px. El motion y los CTA se conservan.
- **Estudio Mobile.** Alto intrínseco y 60 px de padding por lado. Se conserva el encuadre editorial de Desktop.

QA en Chromium 131 sobre el preview local del build. Matriz: 1920×1080, 1920×900, 1440×900, 1366×768, 360×800, 390×844, 430×932 y 390 px a alturas 520, 720 y 970. Las ocho preguntas y la respuesta inicial quedaron en el viewport en 1920×1080 y 1366×768. Se probó el acceso a FAQ desde las seis secciones y el crecimiento de una respuesta larga. En Mobile, sin aparición de Problema en el primer viewport, sin recortar CTA al crecer el Hero y sin desbordes horizontales. Se comprobó también el cambio de altura con el mismo ancho, teclado, cierre del menú, URL sin hash y movimiento normal/reducido. La altura del navegador se simuló por resize: barras y Safari/iOS en hardware quedan pendientes.

Evidencia: capturas de viewport Desktop/Mobile y grabación de navegación Desktop/Mobile, entregadas aparte. Pasaron `npm run check`, `git diff --check` y las 16 pruebas. Sin dependencias nuevas.
