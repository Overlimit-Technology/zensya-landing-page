## 1. Quiénes somos

Zensya es una plataforma de gestión clínica multi-sede dirigida a clínicas y centros de salud en Chile. Esta política explica qué datos personales tratamos, con qué finalidad, con quién los compartimos y cómo puedes ejercer tus derechos.

Zensya actúa como **proveedor de tecnología (encargado del tratamiento)** respecto de los datos de pacientes que cada clínica carga en la plataforma. La clínica contratante es la **responsable del tratamiento** de esos datos y define para qué se usan. Zensya es responsable directo únicamente de los datos de las cuentas de usuario del personal y de quienes nos contactan desde este sitio.

Zensya es operada por **{{legal.razonSocial}}**, RUT {{legal.rut}}, con domicilio en {{legal.domicilio}}. Contacto legal: {{legal.email}}.

## 2. Qué datos tratamos

### 2.1 Usuarios del sistema (personal de la clínica)

No existe auto-registro. Las cuentas las crea un administrador de la clínica, que registra:

| Dato | Uso |
|---|---|
| Nombre y apellido | Identificación dentro de la plataforma |
| Correo electrónico | Inicio de sesión y correos transaccionales |
| RUT | Identificación y firma de documentos clínicos |
| Teléfono | Contacto operativo |
| Rol (Admin, Doctor/Profesional, Secretaria) | Control de acceso |

Al crear la cuenta se genera una contraseña temporal y se envía un correo de bienvenida.

### 2.2 Pacientes

Los datos de pacientes son cargados por el personal de la clínica, no por el propio paciente:

- **Identificación y contacto:** nombre, RUN, correo electrónico, teléfono, fecha de nacimiento, género, dirección, ciudad y contacto de emergencia.
- **Datos clínicos:** fichas clínicas, observaciones en formato FHIR, imágenes clínicas, tratamientos, planes de tratamiento y la firma digital del profesional tratante.
- **Cobros:** registro de los cobros que la clínica efectúa a sus pacientes, con estado `PAID`, `PENDING` o `WAIVED`.

Los datos clínicos son **datos personales sensibles** conforme a la legislación chilena y reciben el tratamiento reforzado que ésta exige.

### 2.3 Datos de pago

Zensya **no procesa tarjetas de crédito ni débito y no opera pasarelas de pago**. Únicamente registra, con fines administrativos, el estado de los cobros que la clínica gestiona con sus pacientes.

### 2.4 Mensajería (CRM)

Si la clínica conecta sus cuentas de WhatsApp, Instagram o Messenger, la plataforma centraliza esas conversaciones en una bandeja única. El contenido de los mensajes y sus adjuntos queda disponible para el personal autorizado de la clínica.

### 2.5 Archivos

Se almacenan imágenes clínicas, adjuntos de conversaciones, logos, fotos de perfil y firmas.

### 2.6 Quienes nos contactan desde este sitio

Si usas el formulario de contacto, el de Partnership o el formulario de tickets del [Centro de ayuda](/ayuda), recibimos lo que escribes: nombre, correo electrónico, teléfono, nombre de la clínica, el mensaje y, en los tickets, el archivo que adjuntes. Lo usamos solo para responderte.

Esos mensajes nos llegan por WhatsApp (Meta Platforms) o por correo electrónico, según el canal disponible. Te pedimos **no incluir datos de pacientes** en esos formularios.

> **[COMPLETAR]** Si se activa el registro automático de tickets (Google Apps Script, Google Sheets y aviso por Telegram o WhatsApp), agregar esos servicios a la tabla de la sección 4.

### 2.7 Lo que NO recopilamos

Para que quede explícito, la plataforma **no** recopila:

- Datos de geolocalización.
- Identificadores de dispositivo ni huella digital del navegador.
- Métricas de comportamiento o analítica de uso. No usamos Google Analytics, Hotjar, Mixpanel ni herramientas equivalentes.
- Píxeles de seguimiento publicitario de ninguna red.

Tampoco enviamos correos de marketing: toda comunicación por correo es transaccional (bienvenida, confirmación de cita, recordatorio y liquidaciones).

## 3. Para qué usamos los datos

Los datos se usan exclusivamente para prestar el servicio contratado por la clínica:

1. Agenda y gestión de citas.
2. Ficha clínica y registro de la consulta por etapas.
3. Cobros y liquidaciones de profesionales.
4. Recordatorios y confirmaciones.
5. CRM y bandeja unificada de mensajería.
6. Soporte técnico a petición de la clínica.
7. Responder las consultas y tickets enviados desde este sitio.

**No vendemos ni cedemos datos personales a terceros con fines comerciales.**

**No usamos datos de pacientes ni de usuarios para entrenar modelos de inteligencia artificial.** A la fecha de esta política la plataforma no incorpora ninguna integración de IA.

## 4. Con quién compartimos datos

Operamos con los siguientes subencargados, cada uno con acceso limitado a lo necesario para su función:

| Proveedor | Función | Ubicación |
|---|---|---|
| Neon (PostgreSQL) | Base de datos principal | Estados Unidos (`us-east-1`) |
| MongoDB Atlas | Bandeja de mensajería del CRM | Pendiente de confirmar la región |
| Cloudinary | Almacenamiento de archivos e imágenes clínicas | Estados Unidos |
| Gmail SMTP (Google) | Envío de correos transaccionales | Estados Unidos |
| Meta Platforms | Mensajería de WhatsApp, Instagram y Messenger | Estados Unidos |
| Vercel | Hosting de la aplicación | Estados Unidos |
| Google Fonts (Google) | Tipografías del sitio web. Recibe la dirección IP del visitante al cargar la página. | Estados Unidos |

### 4.1 Transferencia internacional

Como se desprende de la tabla anterior, **los datos se almacenan y procesan fuera de Chile**, principalmente en Estados Unidos. Al contratar el servicio, la clínica toma conocimiento de esta transferencia internacional y la autoriza en su calidad de responsable del tratamiento.

> **[COMPLETAR]** El instrumento jurídico que respalda la transferencia internacional (cláusulas contractuales tipo o mecanismo equivalente) debe quedar documentado y referenciado en esta sección tras la revisión legal.

## 5. Cookies

El sitio web no usa cookies: solo guarda en tu navegador si prefieres el modo claro u oscuro. La plataforma usa únicamente **dos cookies, ambas estrictamente necesarias** para el funcionamiento de la sesión:

| Cookie | Función | Duración |
|---|---|---|
| `mg_session` | Mantiene la sesión autenticada. Es `httpOnly` y viene firmada. | 8 horas |
| `mg_clinic` | Recuerda la sede activa del usuario. | Sesión |

No usamos cookies de analítica, publicidad ni de terceros. Por tratarse exclusivamente de cookies técnicas necesarias, no se requiere consentimiento previo ni banner de cookies. El detalle está en la [Política de cookies](/legal/cookies).

## 6. Seguridad

Las medidas vigentes son:

- **Cifrado en tránsito:** la aplicación se sirve sobre HTTPS en producción y la cookie de sesión está marcada como `secure`.
- **Cifrado en reposo:** provisto por los proveedores de infraestructura (Neon, MongoDB Atlas y Cloudinary).
- **Cifrado a nivel de aplicación:** las credenciales de integración con Meta se cifran con AES-GCM.
- **Contraseñas:** se almacenan con el algoritmo de hashing `bcrypt`. Nunca se guardan en texto claro.
- **Control de acceso:** por rol, limitado a la sede correspondiente.
- **Respaldos:** automáticos y diarios.

Para ser transparentes sobre el estado actual, el inicio de sesión **todavía no cuenta con** segundo factor de autenticación, límite de intentos fallidos ni flujo de recuperación de contraseña. Estas tres capacidades están en nuestro plan de trabajo y, hasta su implementación, la gestión de contraseñas depende del administrador de cada clínica.

Zensya no declara contar con certificaciones de seguridad vigentes (como ISO 27001 o SOC 2). Sí seguimos los estándares de interoperabilidad **HL7 / FHIR R4** para la estructura de los datos clínicos.

Los problemas de seguridad y las vulnerabilidades se reportan a {{email.security}}. El resumen de estas medidas, en lenguaje simple, está en la página de [Seguridad](/seguridad).

> **[COMPLETAR]** Retención de los respaldos diarios, plan de recuperación y procedimiento de notificación de brechas de seguridad a los titulares y a la autoridad.

## 7. Conservación de los datos

Mientras la clínica mantenga su contrato vigente, los datos se conservan para permitir la continuidad de la atención.

Al eliminar un paciente, el sistema lo **desactiva** si tiene información clínica asociada —de modo que el historial no se pierda— o lo **borra junto con sus citas** si no la tiene.

> **[COMPLETAR]** Plazos concretos de conservación tras el término del contrato, política de eliminación o devolución del respaldo final, y plazos de retención exigibles a la ficha clínica por la normativa sanitaria chilena. Deben fijarse antes de publicar.

## 8. Tus derechos

Como titular de datos tienes derecho a **acceder** a tus datos, **rectificarlos** si son inexactos, solicitar su **eliminación**, **oponerte** a ciertos tratamientos y pedir la **portabilidad** de tu información.

**Si eres paciente de una clínica que usa Zensya,** tu solicitud debe dirigirse en primer lugar a la clínica, que es la responsable del tratamiento y la única que puede resolver sobre los datos clínicos. Zensya colaborará con la clínica para hacerla efectiva.

**Si eres usuario del sistema** o nos contactaste desde este sitio, puedes escribirnos directamente.

Canal de contacto: **privacidad@zensya.cl**

> **[COMPLETAR]** El flujo de atención de solicitudes de titulares no está implementado en el producto: hoy se resuelve manualmente a través del personal de la clínica. Debe definirse el procedimiento interno, el plazo de respuesta comprometido y confirmarse la casilla de correo antes de publicar.

## 9. Menores de edad

La plataforma no está dirigida a menores de edad como usuarios: las cuentas corresponden a personal de la clínica.

Sin embargo, **los pacientes registrados pueden ser menores de edad**. El sistema almacena su fecha de nacimiento y un contacto de emergencia, pero no valida la edad ni gestiona el consentimiento del representante legal. La obtención de ese consentimiento es responsabilidad de la clínica tratante.

## 10. Marco legal aplicable

Esta política se enmarca en la **Ley N° 19.628** sobre protección de la vida privada y, a partir de su entrada en vigencia, en la **Ley N° 21.719** que crea la Agencia de Protección de Datos Personales y actualiza el régimen chileno de protección de datos.

> **Nota sobre vigencia.** La Ley 21.719 tiene vigencia legal prevista para el **1 de diciembre de 2026**, con un proyecto de postergación en trámite. Esta política deberá revisarse cuando se confirme la fecha definitiva.

## 11. Cambios a esta política

Si modificamos esta política publicaremos la versión actualizada en esta página con su nueva fecha. Cuando los cambios sean sustanciales, avisaremos a las clínicas contratantes por correo electrónico.

## 12. Contacto

Para cualquier consulta sobre privacidad o protección de datos: **{{email.privacy}}**

Para asuntos legales: {{legal.email}}

---

> **Aviso.** Este documento es un borrador elaborado a partir de la ficha técnica del producto (octubre 2026) y **no constituye asesoría legal**. Debe ser revisado y aprobado por un abogado antes de su publicación, en particular respecto de la Ley 21.719, los plazos de retención de la ficha clínica y el respaldo de la transferencia internacional de datos.
