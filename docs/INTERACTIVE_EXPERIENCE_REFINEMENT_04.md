# Website V3 — Interactive Experience Refinement 04

Base revisada: `fbc5f7f`, rama `website-v3`. Alcance: Problema y Solución. Glass, Cyan Pulse, reveals de entrada y composición quedan sin cambios.

- **Reading Sequence:** zonas contiguas calculadas a partir de la geometría de cada etapa, sin contar la traslación del reveal. La histéresis de 9 px evita cambios por pequeños retrocesos cerca del límite. No hay estados pendientes que puedan reaparecer después de un salto. El hover de Editorial Focus sigue teniendo prioridad y al salir se recupera la etapa de lectura.
- **White Bloom:** las zonas Mobile tienen 13 px de histéresis. Sale el halo anterior y luego entra el que corresponda a la posición actual. Se espera la transición real de CSS en lugar de usar un temporizador fijo; un retroceso puede recuperar la palabra que estaba saliendo. Se mantiene la intensidad y se usa cursor normal con selección de texto disponible.
- **Lost Signal:** arranca con la frase íntegra 528 ms, fragmenta y recompone en un total de 2,2 s. Se activa con la frase completamente visible bajo el header, independientemente de los reveals. Se rearma al salir de Problema y volver a entrar. Con movimiento reducido la frase permanece estática.

## Validación

- Chromium 131, build de producción: 1366×768, 1440×900, 1920×1080, 360×800, 390×844 y 430×932. Se comprobó el orden de activación en ambos sentidos, la estabilidad al pausar y oscilar cerca de un límite, la prioridad del hover, el cambio de destino tras un salto Mobile, un solo halo visible, activación de Lost Signal con la frase completa, reentrada y movimiento reducido.
- Grabaciones de evidencia: Desktop 1440×900 y Mobile 390×844. Mobile se emuló en Chromium; Safari y dispositivo físico quedan para revisión de Dirección.
- `npm run check`, `git diff --check` y las 16 pruebas de regresión pasaron. Sin dependencias nuevas, merge ni despliegue.
