## 1. Objeto

Estos términos regulan el acceso y uso de **Zensya**, plataforma web de gestión clínica multi-sede que incluye agenda, gestión de pacientes, ficha clínica por etapas, cobros, liquidaciones de profesionales y CRM con bandeja unificada de WhatsApp, Instagram y Messenger.

Al crear una cuenta o usar la plataforma, la clínica contratante y su personal aceptan estos términos.

El servicio lo presta **{{legal.razonSocial}}**, RUT {{legal.rut}}, con domicilio en {{legal.domicilio}} (en adelante, «Zensya»).

## 2. A quién va dirigido

Zensya es un servicio **para empresas**: clínicas y centros de salud. No está disponible para personas naturales que no actúen en el marco de una organización de salud.

El acceso se organiza en tres roles: **Admin**, **Doctor/Profesional** y **Secretaria**. La plataforma es web responsive; **no existe aplicación móvil nativa**.

## 3. Cuentas de usuario

- **No hay auto-registro.** Las cuentas las crea el administrador de la clínica.
- Al crearse una cuenta se emite una contraseña temporal que el usuario debe cambiar.
- Cada usuario es responsable de la confidencialidad de sus credenciales y de toda actividad realizada bajo su cuenta.
- La clínica es responsable de mantener actualizada la lista de usuarios activos y de dar de baja a quienes dejen de formar parte de su equipo.

Dado que la plataforma **aún no dispone de recuperación de contraseña autoservicio ni de segundo factor**, el restablecimiento de credenciales se gestiona a través del administrador de la clínica.

## 4. Titularidad del contenido

Los datos que la clínica carga en la plataforma —fichas clínicas, datos de pacientes, imágenes, plantillas y registros de cobros— **son de la clínica**. Zensya no adquiere derechos sobre ellos y los trata únicamente para prestar el servicio, conforme a la [Política de privacidad](/legal/privacidad).

El software, su código, su diseño y su marca son de titularidad de Zensya. El contrato otorga un derecho de uso, no una cesión de propiedad intelectual.

> **[COMPLETAR]** Condiciones de exportación y devolución de los datos al término del contrato (formato, plazo y costo, si aplica).

## 5. Uso aceptable

La clínica y sus usuarios se obligan a:

- Usar la plataforma conforme a la legislación chilena aplicable, en especial la normativa sanitaria y de protección de datos personales.
- Cargar únicamente datos respecto de los cuales cuenten con base legal para tratarlos.
- No intentar acceder a datos de otras clínicas o sedes, ni a cuentas de terceros.
- No realizar ingeniería inversa, extracción masiva automatizada de datos, ni pruebas de intrusión sin autorización escrita previa.
- No usar el CRM para enviar comunicaciones no solicitadas en infracción de la normativa aplicable ni de las políticas de Meta.

> **[COMPLETAR]** Listado cerrado de usos prohibidos y consecuencias específicas de cada infracción.

## 6. Disponibilidad del servicio

El servicio se presta sobre infraestructura de terceros (Neon, MongoDB Atlas, Cloudinary y el proveedor de hosting). Su disponibilidad depende en parte de esos proveedores.

Zensya **no compromete hoy un nivel de servicio (SLA) contractual** salvo que así se haya pactado por escrito en el contrato particular de la clínica. Podemos realizar mantenciones programadas, procurando avisar con antelación razonable y escogiendo ventanas de bajo impacto.

> **[COMPLETAR]** Niveles de servicio por plan, ventanas de mantención y compensaciones por incumplimiento.

## 7. Precios, facturación y prueba gratuita

> **[COMPLETAR] — crítico.** A la fecha de este documento, el producto **no implementa el cobro de la suscripción**. Antes de publicar y de comercializar deben definirse y documentarse aquí:
>
> - Modalidad de cobro (mensual, anual o por uso) y moneda de facturación.
> - Qué incluye exactamente cada plan y cómo se cuentan los usuarios.
> - Condiciones de la **prueba gratuita**: el sitio ofrece **{{prueba.nuevos}} días gratis a las cuentas nuevas** y **{{prueba.cambioPlan}} días para probar un plan superior** a las clínicas que suben de plan. Hoy el panel de super-admin muestra un período de 30 días que **no se hace cumplir técnicamente**: el sistema debe aplicar los mismos plazos que se comunican, y hay que definir qué pasa al terminar la prueba.
> - Política de **reembolsos**.
> - Condiciones de **cancelación**: plazo de aviso, efectos sobre los datos y facturación del período en curso.
> - Reajuste de precios y aviso previo.
>
> Mientras estos puntos no estén definidos, las condiciones económicas son las que se pacten por escrito en cada contrato particular, que prevalecen sobre cualquier información publicada en el sitio web.

## 8. Suspensión y término

El Super Admin puede dejar una cuenta de usuario en estado `SUSPENDED`, con lo que pierde acceso a la plataforma.

> **[COMPLETAR]** Causales concretas de suspensión de una cuenta o de una clínica completa, procedimiento de aviso previo, posibilidad de subsanar y plazo de conservación de los datos tras el término.

## 9. Soporte

El soporte se presta en horario hábil, **{{soporte.horario}}**, principalmente **por WhatsApp**, y también por correo ({{email.soporte}}), teléfono y el formulario de tickets del [Centro de ayuda](/ayuda).

- **Todos los planes:** soporte por WhatsApp.
- **Pro:** atención prioritaria dentro del horario de soporte.
- **Enterprise:** ejecutivo dedicado.

El soporte no se presta fuera de ese horario ni en días festivos.

> **[COMPLETAR]** Tiempos de respuesta comprometidos por plan y por prioridad del ticket.

## 10. Integraciones con terceros

La plataforma puede conectarse con WhatsApp, Instagram y Messenger a través de las APIs de **Meta Platforms**. El uso de esas integraciones queda sujeto además a los términos de Meta. La clínica es responsable de contar con las autorizaciones necesarias sobre las cuentas que conecte.

Zensya no responde por cambios, restricciones o interrupciones que Meta u otros proveedores introduzcan en sus servicios.

## 11. API e interoperabilidad

Zensya expone endpoints internos y recursos **FHIR R4** (`Patient`, `Appointment`, `Observation`) autenticados por cookie de sesión. **No se trata de una API pública:** no hay llaves de API, documentación publicada ni límites de uso comprometidos. Su uso por sistemas externos requiere acuerdo previo por escrito.

## 12. Responsabilidad

Zensya es una herramienta de gestión. **No presta servicios de salud, no emite diagnósticos ni sustituye el juicio clínico del profesional tratante.** La responsabilidad por las decisiones clínicas, por el contenido de las fichas y por la exactitud de los datos cargados recae en la clínica y en sus profesionales.

En la máxima medida permitida por la ley, la responsabilidad de Zensya se limita a lo pactado en el contrato particular y no alcanza a daños indirectos, lucro cesante ni pérdida de datos imputable a causas ajenas a su control.

> **[COMPLETAR]** Límite cuantitativo de responsabilidad e indemnidades recíprocas.

## 13. Modificaciones a estos términos

Podemos actualizar estos términos. La versión vigente estará siempre publicada en esta página con su fecha. Los cambios sustanciales se comunicarán a las clínicas contratantes por correo electrónico con antelación razonable.

## 14. Ley aplicable y jurisdicción

> **[COMPLETAR]** Ley aplicable y tribunales o mecanismo de resolución de conflictos competente. En su defecto, rige la legislación chilena y son competentes los tribunales ordinarios del domicilio del prestador.

## 15. Contacto

**{{email.general}}**

Asuntos legales: {{legal.email}}

---

> **Aviso.** Este documento es un borrador elaborado a partir de la ficha técnica del producto (octubre 2026) y **no constituye asesoría legal**. Varias cláusulas económicas y de responsabilidad están pendientes de definición de negocio. Debe ser revisado y aprobado por un abogado antes de su publicación.
