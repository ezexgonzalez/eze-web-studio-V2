# Website V3 — implementación / Pass 01

**Estado:** listo para revisión de Dirección en `website-v3`. Base: `main` en `ead0314f539293385d02bd13a781560bacad581c`. Este pase no integra cambios a main ni publica en producción.

## Autoridad visual

- [Final Production Handoff](https://www.figma.com/design/aw1k9uSQJhmNGeODZY7BC3?node-id=356-84), [Desktop 1440](https://www.figma.com/design/aw1k9uSQJhmNGeODZY7BC3?node-id=317-45) y [Mobile 390](https://www.figma.com/design/aw1k9uSQJhmNGeODZY7BC3?node-id=326-46).
- [Interacción](https://www.figma.com/design/aw1k9uSQJhmNGeODZY7BC3?node-id=356-357), [Motion Guidelines](https://www.figma.com/design/aw1k9uSQJhmNGeODZY7BC3?node-id=335-2), [Cyan Pulse](https://www.figma.com/design/aw1k9uSQJhmNGeODZY7BC3?node-id=347-173), [estados](https://www.figma.com/design/aw1k9uSQJhmNGeODZY7BC3?node-id=338-1369) y [menú abierto](https://www.figma.com/design/aw1k9uSQJhmNGeODZY7BC3?node-id=326-280).
- El handoff V3 reemplaza las decisiones de implementación V2 para la landing. Los archivos de V2 se conservan como referencia y sus sistemas de carrusel/halo no forman parte del bundle V3.

## Implementación y diferencias deliberadas

- Ocho secciones con composición V3: Hero, Problema, Solución, Proyectos, Estudio, FAQ, Contacto y Footer. Grilla Desktop de hasta 1312 px y gutters de 24 px en Mobile. Los marcos se usan como referencia: las filas y los textos pueden crecer.
- Inter, Bodoni Moda Italic e IBM Plex Mono se sirven localmente en WOFF2; avisos SIL OFL junto a los recursos. El logo e iconos son los vectores del handoff. La foto original Fitness (1448 × 1086) se conserva byte por byte, servida como JPEG según su formato real. Desktop usa el encuadre vertical de Figma; Mobile conserva el 4:3. Una tarjeta y ningún elemento de relleno.
- Cyan Pulse conserva los glifos en 60 × 65 px, las nueve ventanas exactas, interpolación en sRGB con smoothstep, inicio a 600 ms y período de 4000 ms. Un único reloj, suspendido si el Hero sale de vista o la pestaña queda oculta; reposo blanco con movimiento reducido. El reloj no participa en el layout.
- Navbar sticky con anclas nativas, compensación de cabecera e indicador de ubicación; el navegador controla la duración del desplazamiento suave. Menú táctil con Escape, devolución de foco, trampa de foco y bloqueo del fondo. FAQ de ocho preguntas con una abierta por defecto, alto intrínseco y transiciones de 220/180 ms en navegadores compatibles con `::details-content` e interpolación de tamaño. En otros motores el cambio es instantáneo. Las filas mantienen su propio estado nativo.
- Vite genera HTML inicial de la landing al compilar. La foto, el texto y los enlaces están presentes sin JavaScript; el menú y el acordeón conservan su apertura nativa. El comportamiento mejorado de foco y el movimiento requieren JavaScript.
- Se conservan canonical, OG, favicon y SEO existentes, `/privacidad`, `404.html`, y la salida `dist/` para Cloudflare Pages. Sin dependencias nuevas ni cambios de hosting.

## QA

| Verificación | Resultado |
| --- | --- |
| Navegador | Chromium 131, sobre el build servido por Vite. Capturas de página completa a 1440×900 y 390×844, más menú abierto. |
| Responsive | 1366×768, 1440×900, 1920×1080; 360×800, 390×844, 430×932; transiciones en 320, 767/768 y 1023/1024. Sin overflow de página ni fallos de fuentes/imagen en los anchos probados. |
| Comparación | Se corrigieron los cortes de Hero/Problema, las posiciones de la retícula de Solución y la foto de Proyectos, la cota de Contacto y los espaciados del Footer. El marco de Figma reserva tres tarjetas futuras; el runtime muestra solo Fitness. |
| Interacción | Anclas y estado activo, hover, menú táctil, Escape/Tab/Shift+Tab, destino y resize, FAQ con teclado, estado estático sin JS, pausa del pulso fuera de vista y cambio dinámico a reduced motion. |
| Técnico | `npm run check`, `git diff --check`, 16 tests (jsdom en entorno QA externo); preview local: Privacidad 200, ruta desconocida 404, imagen OG 200. |
| Peso del build | Entrada JS ~66 kB gzip y CSS ~5.4 kB gzip; imagen Fitness 322 kB, con carga diferida. Sin canvas ni motor de partículas en V3. Son tamaños de artefactos, no puntajes Lighthouse. |

Pendiente: aceptación visual de Dirección y revisión con navegador físico, Safari/iOS y lector de pantalla. La revisión de los destinos confirma los href del sitio; la apertura de aplicaciones externas depende del dispositivo. No se verificó un despliegue de esta rama.

Para abrir el preview local: `git switch website-v3`, `npm ci`, `npm run build`, `npm run preview` (Vite indica la dirección).

## Apoyo de implementación

Frontend Design y Premium Frontend UI se auditaron e instalaron como guías en el entorno de trabajo. Se aplicaron para revisar jerarquía, responsividad, foco y movimiento reducido; se descartaron las recetas que contradicen Figma. Taste Skill se auditó en `952435f`: referencias consultadas, sin activar sus hooks de Claude ni los scripts de su flujo de rediseño. Ninguna guía añade dependencias ni código al sitio.
