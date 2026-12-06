# Website V3 — Craft & Polish Pass 02

Rama `website-v3` · base revisada `5579830` · listo para revisión de Dirección. No integra cambios a main ni publica en producción.

- **Movimiento:** dos observadores compartidos preparan objetivos fuera de cuadro y arrancan la entrada al llegar a la zona visible. Coreografía de 670–820 ms (más desfases breves), 20–32 px según el elemento, máscaras en titulares y foto, entrada escalonada en Problema/Solución y separación Inter/Bodoni en Estudio. El Hero inicia en el primer render en visitas al inicio; Cyan Pulse sigue intacto.
- **Degradación:** el HTML inicial es visible sin JS. Con JS, los objetivos preparados vuelven al reposo si no arrancan en 3,4 s. Un salto que ya mostró un objetivo no lo vuelve a ocultar. El foco lo muestra inmediatamente; reduced motion desactiva preparación, desplazamiento suave y animación.
- **Navegación:** centra la sección o el bloque de contenido si cabe debajo del header; en contenido extenso usa una separación de lectura de 20–56 px. El estado activo sigue un punto de lectura dentro del área visible. Se mantiene el HTML de anclas, pero los clicks internos con JS no escriben hashes. Los reveals del destino esperan el fin del desplazamiento; el menú móvil y la gestión de foco se conservan.
- **Estudio:** mínimo de `100svh` menos el header, con márgenes y padding adaptados a la altura. Permite crecer si el contenido no entra. Tipografías, copy, skeletons Desktop y hover de Contacto se conservan.

Se aplicó el [flujo de guías frontend](FRONTEND_SKILLS.md): jerarquía y ritmo (Frontend Design), movimiento y foco (Premium Frontend UI) y matriz de navegador (Taste como referencia, sin ejecutar sus hooks).

**QA:** Chromium 131 sobre preview local del build, en 1366×768, 1440×900, 1920×1080, 768×1024, 360×800, 390×844 y 430×932. Medidos: título visible al navegar, estado activo, centrado de Estudio, ausencia de overflow y de errores en consola. También se probaron recarga, scroll lento/rápido, teclado y toque, navegación sin hashes, entradas posteriores al fin del scroll, una ejecución por objetivo, reduced motion y fallback sin JS. Grabación Desktop del recorrido completo (17,44 s) y capturas Desktop/Mobile entregadas aparte. Safari/iOS físico queda pendiente.

**Build:** `npm run check`, `git diff --check` y 16 pruebas pasaron; sin dependencias nuevas. JS ~67,55 kB gzip, CSS ~5,96 kB gzip.
