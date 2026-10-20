# Cómo les llegan los tickets de soporte

Hay tres formas. Se pueden combinar.

| | Cómo llega | Costo | Qué hay que hacer |
|---|---|---|---|
| **A. WhatsApp directo** (activo) | Al enviar el ticket se abre el WhatsApp del cliente con el mensaje ya escrito a **su número de soporte**. El cliente presiona enviar y les llega como cualquier WhatsApp. | Gratis | Poner el número en `src/lib/site.js` → `whatsapp.soporte` (o `VITE_WHATSAPP_SUPPORT`). |
| **B. Aviso automático por Telegram** | El ticket se guarda solo en una planilla de Google y les llega un aviso al Telegram del equipo, sin que el cliente apriete nada. | Gratis | 15 minutos, pasos abajo. |
| **C. Aviso automático por WhatsApp** | Igual que B, pero el aviso llega por WhatsApp con la API oficial de Meta. | Meta cobra cada aviso (centavos de dólar) | Cuenta de Meta Business y una plantilla aprobada. |

> CallMeBot, el servicio gratuito que avisaba por WhatsApp, ya no acepta registros nuevos. Por eso el
> aviso automático gratis ahora es por Telegram. Mandar WhatsApp automáticos de forma oficial siempre
> pasa por Meta y tiene costo.

## Paso 1 (para B y C): planilla y script

1. Entra a [sheets.new](https://sheets.new) con la cuenta de Google del equipo y nómbrala «Tickets Zensya».
2. **Extensiones → Apps Script**. Borra lo que aparece y pega [`apps-script.gs`](./apps-script.gs).
3. Opcional: en `EMAIL_EQUIPO` pon el correo de soporte para recibir también un aviso por correo.

## Opción B: aviso por Telegram (gratis)

1. En Telegram busca **@BotFather**, escríbele `/newbot` y sigue las instrucciones (nombre: «Tickets Zensya»).
   Te entrega un **token** (algo como `7123456789:AAH...`).
2. Cada persona que deba recibir avisos abre el bot nuevo y le escribe cualquier cosa (por ejemplo, «hola»).
3. Abre en el navegador `https://api.telegram.org/bot<TOKEN>/getUpdates` (con tu token). Busca `"chat":{"id":123456789`:
   ese número es el **id** de cada persona.
4. En el script completa:

```js
TELEGRAM: {
  TOKEN: '7123456789:AAH...',
  CHATS: ['123456789', '987654321'],
},
```

¿Prefieren un grupo? Creen un grupo de Telegram, agreguen el bot, escriban algo en el grupo y usen el id
del grupo (empieza con `-`).

## Opción C: aviso por WhatsApp (API oficial de Meta)

1. Crea una app en [developers.facebook.com](https://developers.facebook.com/) → tipo **Business** → agrega **WhatsApp**.
2. Registra el número que va a enviar los avisos. Debe ser un número que no esté usando la app de WhatsApp.
3. En **Plantillas de mensajes** crea una plantilla de tipo *Utilidad* llamada `nuevo_ticket`, idioma español,
   con el cuerpo: `{{1}}`. Espera a que Meta la apruebe.
4. Crea un **usuario del sistema** en Business Manager y genera un **token permanente** con el permiso `whatsapp_business_messaging`.
5. En el script completa `WHATSAPP_CLOUD` con el token, el *Phone number ID* y los números del equipo.

## Paso final (para B y C): publicar y conectar

1. En Apps Script: **Implementar → Nueva implementación → Aplicación web**.
   Ejecutar como: **Yo**. Acceso: **Cualquier persona**. Autoriza los permisos.
2. Copia la URL que termina en `/exec`. Si la abres en el navegador debe mostrar `{"ok":true,...}`.
3. En `.env.local` (o en las variables del hosting) agrega:

```
VITE_TICKET_ENDPOINT=https://script.google.com/macros/s/XXXX/exec
```

4. Vuelve a publicar el sitio. Desde ese momento el formulario muestra «¡Recibimos tu ticket!», el ticket
   queda en la planilla y les llega el aviso. El cliente recibe un correo con su número de ticket.

## A tener en cuenta

- El aviso solo lleva un resumen (número, prioridad, clínica y asunto). La descripción completa y el
  adjunto quedan en la planilla y en Drive.
- Límite gratuito de Google: unos 100 correos al día con Gmail (1.500 con Google Workspace).
- Si activan B o C, agreguen Google, Telegram o Meta a la tabla de proveedores de la Política de privacidad (sección 4).
- El estado de cada ticket se cambia en la columna «Estado» de la planilla (Nuevo, En curso, Resuelto).

Para cambiar el destino de los tickets por otro servicio, solo hay que tocar `submitTicket()` en `src/lib/tickets.js`.
