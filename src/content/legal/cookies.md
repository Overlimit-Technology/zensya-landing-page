## 1. Resumen

Esta política explica qué información guardan en tu navegador los dos espacios de Zensya:

- **El sitio web** ({{url}}), donde conoces el producto, revisas los planes y nos contactas.
- **La plataforma** ({{app.url}}), la aplicación web que usan las clínicas.

En pocas palabras: **el sitio web no usa cookies** y **la plataforma usa solo dos, ambas estrictamente necesarias** para iniciar sesión. No usamos cookies de analítica, de publicidad, de redes sociales ni de terceros. Por eso no mostramos un banner de consentimiento: no hay nada opcional que aceptar.

## 2. Qué es una cookie

Una cookie es un archivo pequeño que un sitio guarda en tu navegador para recordar información entre una página y la siguiente. Hay otras tecnologías parecidas, como el **almacenamiento local** del navegador (localStorage), que también explicamos aquí.

## 3. El sitio web

El sitio web no crea cookies. Solo guarda un dato en el almacenamiento local de tu navegador:

| Nombre | Para qué sirve | Tipo | Duración | ¿Se puede borrar? |
|---|---|---|---|---|
| `zensya-theme` | Recuerda si prefieres ver el sitio en modo claro u oscuro. Guarda solo la palabra `light` o `dark`. | Preferencia (almacenamiento local, no es una cookie) | Hasta que lo borres | Sí. Si lo borras, el sitio vuelve al modo claro. |

Este dato no sale de tu navegador: no se envía a nuestros servidores ni a terceros.

### Servicios de terceros que carga el sitio

- **Google Fonts.** Para mostrar las tipografías, tu navegador las descarga desde los servidores de Google, que reciben tu dirección IP como en cualquier descarga. Google Fonts no instala cookies a través de este sitio.
- **WhatsApp.** Los botones de WhatsApp abren `wa.me`, un servicio de Meta Platforms. Lo que pase desde ese momento se rige por las políticas de WhatsApp.

## 4. La plataforma

Según la ficha técnica de la plataforma, se usan **dos cookies y ninguna más**:

| Cookie | Para qué sirve | Tipo | Duración | ¿Se puede desactivar? |
|---|---|---|---|---|
| `mg_session` | Mantiene tu sesión autenticada. Va firmada y marcada como `httpOnly`, por lo que el código de la página no puede leerla. En producción viaja solo por HTTPS (`secure`). | Estrictamente necesaria | 8 horas | No. Sin ella no es posible iniciar sesión. |
| `mg_clinic` | Recuerda cuál es la sede activa cuando tu clínica tiene más de una. | Estrictamente necesaria | Duración de la sesión | No. Sin ella habría que elegir la sede en cada pantalla. |

Ambas expiran solas: `mg_session` a las 8 horas y `mg_clinic` al cerrar el navegador.

> **[COMPLETAR]** Confirmar con el equipo de desarrollo que la plataforma sigue usando solo estas dos cookies antes de publicar.

### Mensajería de terceros

Si tu clínica conecta WhatsApp, Instagram o Messenger, esas conversaciones se gestionan a través de las APIs de Meta Platforms. Esa integración ocurre entre nuestros servidores y Meta: **no instala cookies en tu navegador** a través de Zensya.

## 5. Lo que NO usamos

Para que quede explícito y verificable, ni en el sitio ni en la plataforma:

- **Sin analítica.** No hay Google Analytics, Hotjar, Mixpanel, Plausible ni equivalentes.
- **Sin publicidad.** No hay píxel de Meta, Google Ads, LinkedIn Insight Tag ni remarketing de ningún tipo.
- **Sin cookies de terceros.** Ningún dominio externo escribe cookies a través nuestro.
- **Sin perfilado.** No construimos perfiles de comportamiento ni seguimos tu navegación.

## 6. Cómo controlarlas

Puedes borrar o bloquear cookies y el almacenamiento local desde la configuración de tu navegador. Ten en cuenta que, al ser estrictamente necesarias, **bloquear las cookies de la plataforma impide iniciar sesión**.

Las guías oficiales de cada navegador:

- [Google Chrome](https://support.google.com/chrome/answer/95647)
- [Mozilla Firefox](https://support.mozilla.org/es/kb/Borrar%20cookies)
- [Safari](https://support.apple.com/es-es/guide/safari/sfri11471/mac)
- [Microsoft Edge](https://support.microsoft.com/es-es/microsoft-edge/eliminar-las-cookies-en-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09)

## 7. Cambios

Si en el futuro incorporamos cookies que no sean estrictamente necesarias, por ejemplo, para medir visitas o campañas publicitarias, actualizaremos esta página e implementaremos un mecanismo de **consentimiento previo** antes de activarlas.

## 8. Contacto

Dudas sobre cookies o privacidad: **{{email.privacy}}**

Más detalle sobre el tratamiento de datos en la [Política de privacidad](/legal/privacidad).

---

> **Aviso.** Este documento refleja el estado del sitio web (revisado en su código) y de la plataforma según su ficha técnica de octubre 2026, y **no constituye asesoría legal**. Debe revisarse si se incorporan nuevas herramientas al sitio o a la plataforma.
