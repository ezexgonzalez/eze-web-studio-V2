# Website V3 — Interactive Experience Pass 03

Base revisada: `f50805e`. Rama `website-v3`, para revisión de Dirección. Sin merge ni despliegue de producción.

- **Navbar:** sólido al inicio y con el menú abierto. Con scroll, negro al 78% con blur de 18 px y transición de 300 ms. Fallback sólido sin backdrop-filter. El fondo llega al borde superior; safe-area y overscroll se resuelven sin agregar altura. A 360 px la firma se renderiza dentro de la barra al inicio, en lugar de escalar el stacking del Hero por encima del navbar. Cyan Pulse mantiene su ciclo y un solo controlador.
- **Problema:** una fila sigue la zona de lectura en Desktop y Mobile. Contraste, índice cyan y filete identifican la etapa. En puntero fino el hover toma precedencia temporal y al salir vuelve al estado del scroll.
- **Lost Signal:** fragmentación monocromática de 940 ms, una vez al entrar en la zona de lectura (después del scroll automático, cuando aplique). Hay un solo texto semántico; las máscaras decorativas se superponen y desaparecen sin afectar la caja, la tipografía ni el copy.
- **Solución:** White Bloom en cinco capas blancas; hover de cuadrante en Desktop y foco de lectura en Mobile. En Mobile el halo anterior se apaga antes de encender el siguiente. Sin movimiento de la caja ni cambio de escala.

El listener de scroll existente programa un único frame para navegación, vidrio y lectura; un ResizeObserver compartido cubre cambios de layout. No se añadió un loop permanente ni se alteró el sistema de reveals. Reduced motion conserva los estados de contraste instantáneos y omite Lost Signal. El HTML inicial incluye todo el contenido sin JS.

QA de preview local en Chromium 131: matriz Desktop 1366×768, 1440×900, 1920×1080; intermedio 768×1024; Mobile 360×800, 390×844, 430×932. Se comprobó alternancia sólido/vidrio, opacidad del menú, hit testing del borde superior, firma a 360, cuatro filas, prioridad del hover, Lost Signal sin replay, bloom blanco y un halo en Mobile, FAQ sin hashes, reduced motion y fallback sin JS. Capturas y grabaciones del navegador entregadas aparte. Safe areas y rebote físico en iOS/Safari quedan para revisión en hardware.

`npm run check`, `git diff --check` y las 16 pruebas pasaron. Sin nuevas dependencias. Se aplicaron Frontend Design (jerarquía), Premium Frontend UI (estados y accesibilidad) y Taste (matriz de QA) según [las guías del repo](FRONTEND_SKILLS.md).
