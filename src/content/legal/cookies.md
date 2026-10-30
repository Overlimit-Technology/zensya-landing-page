## 1. Resumen

Esta política explica qué información guardan en tu navegador los dos espacios de Zensya:

- **El sitio web** ({{url}}), donde conoces el producto, revisas los planes y nos contactas.
- **La plataforma** ({{app.url}}), la aplicación web que usan las clínicas.

En pocas palabras: **la plataforma usa solo dos cookies, ambas estrictamente necesarias** para iniciar sesión. **El sitio web** guarda lo necesario para funcionar y, **solo si lo aceptas**, datos para medir qué páginas funcionan mejor y el pixel de Meta y las etiquetas de Google para medir nuestras campañas. Puedes cambiar tu decisión cuando quieras en «Preferencias de cookies», al pie de cada página.

## 2. Qué es una cookie

Una cookie es un archivo pequeño que un sitio guarda en tu navegador para recordar información entre una página y la siguiente. Hay otras tecnologías parecidas, como el **almacenamiento local** del navegador (localStorage), que también explicamos aquí.

## 3. El sitio web

### Necesarias (siempre activas)

| Nombre | Para qué sirve | Tipo | Duración |
|---|---|---|---|
| `zensya-theme` | Recuerda si prefieres el modo claro u oscuro. | Almacenamiento local | Hasta que lo borres |
| `zs-consent` | Recuerda qué aceptaste en el aviso de cookies. | Almacenamiento local | Hasta que lo borres o cambies tu decisión |
| `zs-ab` | Recuerda qué versión de una página te tocó en una prueba de diseño (test A/B), para no mostrarte una distinta cada vez. | Almacenamiento local | Hasta que lo borres |
| `zs-mk` | Guarda por unos minutos la configuración pública del sitio (pixeles activos y pruebas de diseño vigentes) para no pedirla en cada página. No contiene datos tuyos. | Almacenamiento de la sesión | 2 minutos |

### Medición (solo si la aceptas)

| Nombre | Para qué sirve | Tipo | Duración |
|---|---|---|---|
| `zs-vid` | Código aleatorio que identifica tu navegador (no tu nombre) para contar visitantes únicos. | Almacenamiento local | Hasta que lo borres |
| `zs-sid`, `zs-utm` | Agrupan las páginas de una misma visita y recuerdan de qué campaña llegaste. | Almacenamiento de la sesión | Hasta cerrar la pestaña |

Con estos datos registramos, en nuestra propia base de datos (Neon, la misma de la plataforma), las páginas que visitas, de dónde llegaste, el tipo de dispositivo, si ves los videos de las campañas y si nos contactas.

### Publicidad (solo si la aceptas)

| Servicio | Cookies que instala | Para qué sirve | Duración |
|---|---|---|---|
| Pixel de Meta (Facebook e Instagram) | `_fbp`, `_fbc` | Medir qué anuncios traen visitas y contactos, y mostrar anuncios a quienes ya nos visitaron. | Hasta 90 días |
| Google Analytics 4 | `_ga`, `_ga_*` | Estadísticas de visitas en Google Analytics. | Hasta 2 años |
| Google Ads | `_gcl_au` | Medir qué anuncios de Google terminan en un contacto. | Hasta 90 días |

Estos servicios solo se cargan si están configurados y aceptaste la publicidad. Lo que Meta y Google hacen con esos datos se rige además por sus propias políticas.

### Servicios de terceros que carga el sitio

- **Google Fonts.** Para mostrar las tipografías, tu navegador las descarga desde los servidores de Google, que reciben tu dirección IP como en cualquier descarga. Google Fonts no instala cookies a través de este sitio.
- **WhatsApp.** Los botones de WhatsApp abren `wa.me`, un servicio de Meta Platforms. Lo que pase desde ese momento se rige por las políticas de WhatsApp.
- **Videos de las landings de campaña.** Se muestran con YouTube en su modo de privacidad reforzada (`youtube-nocookie.com`) o con Vimeo sin seguimiento (`dnt=1`). Estos servicios pueden guardar sus propias cookies cuando reproduces el video, según sus políticas.

## 4. La plataforma

La plataforma usa **dos cookies y ninguna más**, ambas propias y estrictamente necesarias:

| Cookie | Para qué sirve | Tipo | Duración | ¿Se puede desactivar? |
|---|---|---|---|---|
| `mg_session` | Mantiene tu sesión autenticada. Va firmada y marcada como `httpOnly`, por lo que el código de la página no puede leerla. En producción viaja solo por HTTPS (`secure`). | Estrictamente necesaria | 8 horas | No. Sin ella no es posible iniciar sesión. |
| `mg_clinic` | Recuerda cuál es la sede activa cuando tu clínica tiene más de una. También va firmada, con `httpOnly` y `secure`. | Estrictamente necesaria | 8 horas, junto con la sesión | No. Sin ella habría que elegir la sede en cada pantalla. |

Ambas usan `SameSite=Lax`, que impide que otros sitios las usen en tu nombre, y vencen solas a las 8 horas. La plataforma no usa almacenamiento local ni cookies de terceros. La página pública de reserva en línea de cada clínica tampoco instala cookies.

### Mensajería de terceros

Si tu clínica conecta WhatsApp, Instagram o Messenger, esas conversaciones se gestionan a través de las APIs de Meta Platforms. Esa integración ocurre entre nuestros servidores y Meta: **no instala cookies en tu navegador** a través de Zensya.

## 5. Lo que NO usamos

Para que quede explícito y verificable:

- **En la plataforma** no hay analítica, publicidad ni cookies de terceros.
- **En el sitio web** no se activa nada de medición ni de publicidad sin tu permiso.
- No usamos Hotjar, grabaciones de pantalla ni mapas de calor.
- La medición y la publicidad nunca usan datos de pacientes.

## 6. Cómo controlarlas

En el sitio web puedes cambiar lo que aceptaste en cualquier momento con el botón «Preferencias de cookies», al pie de cada página. También puedes borrar o bloquear cookies y el almacenamiento local desde la configuración de tu navegador. Ten en cuenta que, al ser estrictamente necesarias, **bloquear las cookies de la plataforma impide iniciar sesión**.

Las guías oficiales de cada navegador:

- [Google Chrome](https://support.google.com/chrome/answer/95647)
- [Mozilla Firefox](https://support.mozilla.org/es/kb/Borrar%20cookies)
- [Safari](https://support.apple.com/es-es/guide/safari/sfri11471/mac)
- [Microsoft Edge](https://support.microsoft.com/es-es/microsoft-edge/eliminar-las-cookies-en-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09)

## 7. Cambios

Si incorporamos nuevas herramientas, actualizaremos esta página y te volveremos a pedir permiso cuando corresponda.

## 8. Contacto

Dudas sobre cookies o privacidad: **{{email.privacy}}**

Más detalle sobre el tratamiento de datos en la [Política de privacidad](/legal/privacidad).

---

Versión {{legal.version}}. Esta política se revisó contra el código del sitio y de la plataforma. La actualizaremos cada vez que incorporemos una herramienta nueva.
