# Microsoft Clarity — Website V3

Rama `clarity-consent` desde `main` en `0508c37`. Proyecto `zql4p45hlw`. La landing es el único lugar que carga Clarity, exclusivamente en `https://ezewebstudio.com.ar` y con aceptación explícita. Localhost, previews, Privacidad y 404 no cargan el tag. Sin paquetes adicionales.

## Consentimiento y privacidad

- Dos opciones del mismo peso visual. Sin consentimiento guardado, no se solicita el SDK. La decisión se conserva en este navegador.
- El bootstrap oficial de carga asíncrona encola `consentv2` antes de insertar el tag: `analytics_Storage: granted` y `ad_Storage: denied`.
- El enlace **Privacidad** del pie permite cambiar la decisión. Rechazar o retirar elimina las cookies propias de Clarity accesibles por el sitio. Las pestañas activas reciben la denegación y recargan sin el SDK; se revisa también al recuperar una página del historial. La revocación no borra datos ya recibidos por Microsoft. El código no puede eliminar directamente cookies de dominios de terceros.
- Se marca el contenido de Contacto, el pie y el aviso con `data-clarity-mask`. No hay cambios en Hero, Ripple, animaciones ni copy comercial.
- Referencias: [Consent API V2](https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-consent-api-v2), [Consent Mode](https://learn.microsoft.com/en-us/clarity/setup-and-installation/consent-mode), [Masking](https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-masking).

## Revisión antes de publicar

1. En Clarity, confirmar **Settings → Setup → Cookies = Off** para activar Consent Mode, y mantener el enmascaramiento sensible del proyecto. Se recomienda **Strict** para un resguardo adicional. Esos ajustes requieren acceso al panel y no se modificaron desde el repositorio.
2. Después de una publicación autorizada, verificar en una ventana privada: ninguna petición a `*.clarity.ms` antes de elegir ni al rechazar; tras aceptar, una carga del tag y llegada de la sesión al proyecto; tras retirar el permiso y recargar, ninguna solicitud nueva en el documento y sin `_clck` ni `_clsk` del dominio.
3. Revisar una grabación de prueba y confirmar que Contacto, pie y aviso estén enmascarados. La validación previa al merge intercepta las solicitudes en Chromium y no envía sesiones reales a Microsoft.

## Validación previa al merge

- `npm run check`, `npm test` (6 pruebas) y `git diff --check` pasaron.
- Chromium 131 en 1440×900 y 390×844: primera visita sin solicitudes, rechazo por teclado, persistencia, aceptación, orden del mensaje V2 y tag, revocación desde Privacidad en otra pestaña, y ninguna solicitud en localhost o un preview simulado. Se interceptó el SDK para ejecutar estos casos sin enviar eventos a producción. Sin errores de consola.
- El aviso cabe en ambos viewports y no agrega desborde. Se observó un desborde previo de la landing móvil con movimiento reducido por el canvas del Ripple; se preservó ese componente en este trabajo.
- JS y CSS de consentimiento: ~1,7 kB gzip combinados según el build. Sin recursos ni conexiones de Microsoft antes de aceptar y sin bloquear el render. El coste real del SDK tras aceptar queda para el QA de producción.
