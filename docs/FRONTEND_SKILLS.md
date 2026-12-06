# Guías frontend para Eze Web Studio

Estado: listas para aplicar en Craft & Polish Pass 01. Este bloque prepara el entorno; no modifica el sitio.

El brief y las decisiones de Dirección, Figma aprobado y los estándares de EWS prevalecen. Las guías externas ayudan a implementar y verificar, sin redefinir composición, copy, assets, tipografía, tokens ni movimiento aprobado.

| Guía | Disponibilidad | Auditoría y uso |
| --- | --- | --- |
| [Frontend Design](https://github.com/anthropics/skills/tree/main/skills/frontend-design) | Instalada en `.agents/skills/frontend-design`, con licencia upstream. | Guía Markdown, sin scripts ni dependencias de instalación. Usar para jerarquía, legibilidad, ritmo y fidelidad de implementación. |
| [Premium Frontend UI](https://github.com/github/awesome-copilot/tree/3a685010a7afdc0dbd4c83b7fbda6c316aa516e5/skills/premium-frontend-ui) | Instalada en `.agents/skills/premium-frontend-ui`, revisión fijada y licencia incluida. | Guía Markdown. Las librerías citadas son recomendaciones, no requisitos de instalación. Aplicar foco, estados, reduced motion y rendimiento; no introducir scroll hijacking, preloaders, efectos ni dependencias por defecto. |
| [Taste Skill 2.5.1](https://github.com/Leonxlnx/taste-skill/tree/952435f63acece7d2fcb4b4d3c1786c1c43603e0) | Referencia operativa para EWS; sin plugin, hooks ni ejecutables activos. | El instalador enlaza directorios. Los scripts requieren Node 22+ y Chrome/Edge/Chromium para mediciones; ffmpeg es opcional para fotos. Algunos scripts escriben assets o archivos de estado y descargan fotos/iconos de servicios externos. El starter y el gate imponen reglas ajenas al master V3. |

Para cada pase, usar las tres en secuencia:

1. **Desarrollo y refinamiento:** comparar Figma y el navegador antes de ajustar. Usar Frontend Design para localizar fallas de jerarquía, wraps o ritmo sin rediseñar.
2. **Motion:** aplicar Premium Frontend UI a estados y transiciones ya especificados. Comprobar teclado, toque, reduced motion, disponibilidad inmediata del contenido y coste en el navegador.
3. **QA:** adaptar el criterio de Taste a la matriz de EWS: 360/390/430, tablet, 1366/1440/1920; revisar desbordes, fuentes, assets, capturas de reposo, enlaces, consola y rendimiento. Registrar diferencias contra Figma y ejecutar `npm run check` y `git diff --check`. Su [guía de motion](https://github.com/Leonxlnx/taste-skill/blob/952435f63acece7d2fcb4b4d3c1786c1c43603e0/skills/taste-skill/references/motion.md) y [presupuesto de rendimiento](https://github.com/Leonxlnx/taste-skill/blob/952435f63acece7d2fcb4b4d3c1786c1c43603e0/skills/taste-skill/references/perf.md) son referencias, no puertas de entrega.

Las dos instalaciones se versionan con el repositorio para evitar depender de una sesión efímera. Abrir una sesión nueva en `website-v3` para su detección; si el cliente no expone skills del repositorio, leer sus `SKILL.md` directamente cuando corresponda.
