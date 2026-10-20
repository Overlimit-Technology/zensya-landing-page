# Tickets de soporte que llegan a WhatsApp (gratis)

El formulario de `/ayuda` funciona de dos maneras:

| Modo | Cómo se activa | Qué pasa al enviar |
|---|---|---|
| **Básico** (el de hoy) | No hay que hacer nada | Se abre WhatsApp de soporte con el ticket ya escrito y la persona solo presiona enviar. Si no hay número de WhatsApp configurado, se abre un correo. El adjunto se manda en ese mismo chat. |
| **Automático** | Configurar `VITE_TICKET_ENDPOINT` (pasos abajo) | El ticket se guarda en una planilla de Google, el adjunto en Google Drive, y al equipo **le llega un WhatsApp** con el resumen. La persona recibe un correo con su número de ticket. |

El modo automático usa tres servicios gratuitos: **Google Apps Script**, **Google Sheets** y **CallMeBot** (aviso por WhatsApp).

## Activar el modo automático (unos 15 minutos)

### 1. Crear la planilla y el script

1. Entra a [sheets.new](https://sheets.new) con la cuenta de Google del equipo y nómbrala «Tickets Zensya».
2. Menú **Extensiones → Apps Script**.
3. Borra lo que aparece y pega el contenido de [`apps-script.gs`](./apps-script.gs). Guarda.

### 2. Conseguir la clave de WhatsApp (CallMeBot)

Repite esto con cada celular del equipo que deba recibir los avisos:

1. Agrega a tus contactos el número que aparece en [callmebot.com → WhatsApp](https://www.callmebot.com/blog/free-api-whatsapp-messages/).
2. Envíale por WhatsApp el mensaje que indica la página (`I allow callmebot to send me messages`).
3. Te responde con tu **apikey**.
4. En el script, completa `WHATSAPP` con el número (con código de país y sin `+`, por ejemplo `56912345678`) y la clave:

```js
WHATSAPP: [
  { telefono: '56912345678', apikey: '123456' },
],
```

Opcional: en `EMAIL_EQUIPO` pon el correo de soporte para recibir también un aviso por correo.

### 3. Publicar el script

1. En Apps Script presiona **Implementar → Nueva implementación**.
2. Tipo: **Aplicación web**.
3. Ejecutar como: **Yo**. Quién tiene acceso: **Cualquier persona**.
4. Autoriza los permisos (planilla, Drive, correo y conexiones externas).
5. Copia la **URL de la aplicación web** (termina en `/exec`). Si la abres en el navegador debe mostrar `{"ok":true,...}`.

### 4. Conectarlo al sitio

En `.env.local` (o en las variables de entorno del hosting) agrega:

```
VITE_TICKET_ENDPOINT=https://script.google.com/macros/s/XXXX/exec
```

Vuelve a publicar el sitio. Desde ese momento el formulario muestra «¡Recibimos tu ticket!» y el WhatsApp le llega al equipo.

## Cosas a tener en cuenta

- **CallMeBot es un servicio gratuito de terceros**, pensado para avisos personales. No tiene garantía de servicio: si deja de funcionar, el ticket igual queda guardado en la planilla y llega el correo. Por eso el aviso por WhatsApp solo lleva un resumen (número, prioridad, clínica y asunto) y no la descripción.
- **Límites gratuitos de Google:** unos 100 correos al día con una cuenta Gmail (1.500 con Google Workspace). Para un centro de ayuda que recién parte, sobra.
- **Datos personales:** el ticket pasa por Google y el resumen por CallMeBot. Si activas este modo, súmalos a la tabla de proveedores de la Política de privacidad (sección 4). El formulario ya pide no incluir datos de pacientes.
- Para cambiar el estado de un ticket, edita la columna «Estado» de la planilla (Nuevo, En curso, Resuelto).

## Si más adelante quieren algo más robusto

| Opción | Costo | Qué gana |
|---|---|---|
| **WhatsApp Cloud API** (oficial de Meta) + una función serverless | Las conversaciones que inicia la empresa se cobran por mensaje | Aviso oficial y estable desde el número de la empresa |
| **Supabase** (base de datos) + **Resend** (correo) | Planes gratuitos con límites | Tickets en una base de datos real, numeración correlativa y panel propio |
| **Help desk** (Freshdesk, Zoho Desk) | Tienen plan gratuito | Bandeja de tickets, estados, respuestas y métricas sin programar |

Cualquiera de estas opciones solo requiere cambiar `submitTicket()` en `src/lib/tickets.js`; el formulario no cambia.
