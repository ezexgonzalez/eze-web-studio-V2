# Instrucciones para agentes — Website V3

Este repositorio implementa la web oficial de **Eze Web Studio**. La rama de preparación de V3 es `website-v3`. Cambios a `main`, publicaciones y modificaciones a Figma requieren autorización expresa.

## Antes de cambiar código

- Verificar rama, HEAD y estado de trabajo. Leer [CURRENT_STATE](docs/CURRENT_STATE.md) y el brief vigente; actualizar el estado si cambia.
- El [handoff V3 de Figma](https://www.figma.com/design/aw1k9uSQJhmNGeODZY7BC3?node-id=356-84) gobierna Equilibrio editorial. La documentación V2 es histórica. Usar las [guías frontend](docs/FRONTEND_SKILLS.md) como apoyo, subordinadas a Dirección.
- Respetar el alcance aprobado: composición, copy, fotografía, tipografías e interacciones congeladas. No restaurar Lab, carrusel ni efectos de V2.

## Código y controles

- Conservar la composición explícita en `src/App.jsx`. Componentes y motion de la landing viven en `src/components/v3`; los ejemplos son optativos y no forman parte del bundle activo.
- Conservar Dark Glass, Ripple Orb, Reading Sequence, Lost Signal, White Bloom, teclado, navegación interna y movimiento reducido. El contenido debe seguir disponible sin JavaScript.
- Preservar prerender, Privacidad y 404 estáticas con `noindex`, URL canónica, imagen OG aprobada y el contrato HTTP de Cloudflare Pages.
- Revisar imports y recursos antes de agregar o borrar código. No introducir dependencias sin una necesidad comprobada.

## Antes de entregar

Ejecutar `npm run check`, `npm test` y `git diff --check`. Verificar los cambios en el preview Desktop y Mobile, incluidas rutas y estados interactivos que correspondan. Documentar navegador, tamaños y resultados reales; la aceptación visual final queda a cargo de Eze.
