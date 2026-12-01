# Datos pendientes antes de publicar

Lista de lo que falta completar para Partnership, las páginas legales y el contacto por WhatsApp.
Adaptada de la rama `feat/partnership-legales-precios-whatsapp` (pabitoo) a la estructura de esta rama.

Mientras un dato falte, la página **no publica nada roto**: un WhatsApp sin número hace que el botón
abra un correo (`mailto:`) con el mismo mensaje.

---

## 1. Contacto y WhatsApp — `src/lib/site.js`

Se completan directo en el archivo o con variables de entorno `VITE_*` (ver `.env.example`).

| Dato | Dónde | Formato |
|---|---|---|
| WhatsApp de ventas (formulario de contacto y botones de planes) | `site.whatsapp.sales` | E.164 **sin** `+` ni espacios: `56912345678` |
| WhatsApp de partnership (formulario de /partnership) | `site.whatsapp.partnership` | Igual. Puede ser el mismo número de ventas. |
| Razón social | `site.legal.razonSocial` | Para los documentos legales |

- [x] Correos (1 de diciembre de 2026): por ahora el único es `contacto@zensya.cl`; soporte, privacidad, seguridad y partners apuntan ahí.
- [ ] Teléfono, redes sociales y horario de soporte: todo en `src/lib/site.js` (siteConfig). Las redes sin URL no se muestran. (La dirección y los datos legales quedaron listos el 1 de diciembre de 2026.)
- [ ] Marcadores `[COMPLETAR: …]`: se ven resaltados en `/seguridad` y en los legales. Lista completa con `grep -rn "COMPLETAR" src docs`.
- [ ] Tickets automáticos que llegan a WhatsApp: `docs/tickets/LEEME.md`.

---

## 2. Textos legales — `src/content/legal/*.md`

Cambiar un texto legal es reemplazar el archivo: no hay que tocar componentes ni rutas.

| Archivo | URL |
|---|---|
| `src/content/legal/privacidad.md` | `/legal/privacidad` |
| `src/content/legal/terminos.md` | `/legal/terminos` |
| `src/content/legal/cookies.md` | `/legal/cookies` |

Lo que la ficha técnica marcaba como **Sin definir** aparece en la página como un recuadro
«Pendiente de definición», para que nadie publique sin verlo.

**Privacidad**

- [x] Razón social, RUT y domicilio legal: Horizon Group SpA, 78.553.077-2, Reina Ana 210, Pudahuel.
- [ ] Plazos de conservación tras el término del contrato y los que exige la normativa sanitaria para la ficha clínica.
- [ ] Procedimiento y plazo de respuesta a solicitudes de titulares (hoy se resuelve a mano).
- [ ] Política de respaldos, plan de recuperación y procedimiento de notificación de brechas.
- [ ] Canal de reporte de vulnerabilidades.
- [ ] Instrumento jurídico de la transferencia internacional de datos (Neon, MongoDB Atlas y Cloudinary están fuera de Chile).

**Términos**

- [ ] Modalidad de cobro, moneda y qué incluye cada plan (**el producto hoy no implementa el cobro**).
- [ ] Condiciones de la prueba gratuita, reembolsos, cancelación y reajuste de precios.
- [ ] Usos prohibidos, causales de suspensión y exportación de datos al término del contrato.
- [ ] Límite de responsabilidad, ley aplicable y tribunales competentes.
- [ ] SLA por plan, ventanas de mantención, canales y horario de soporte.

> Los tres documentos son borradores y **no son asesoría legal**. Deben pasar por un abogado antes de
> publicarse, sobre todo por la Ley 21.719.

---

## 3. Programa de partnership — `src/framer/partnership-data.js`

Cada modalidad tiene un campo `terms` vacío. Mientras lo esté, la tarjeta dice que las condiciones se
conversan caso a caso, en vez de publicar un porcentaje inventado.

- [x] **Embajador**: 10% de la venta + 4 meses de descuento para la clínica que refiere.
- [ ] **Embajador**: % del descuento de esos 4 meses, y si el 10% se paga una vez o por cada mes facturado.
- [x] **Socio comercial / agencia**: 20% de comisión por venta.
- [ ] **Socio comercial**: si el 20% es sobre el primer pago o recurrente mientras el cliente siga activo.
- [ ] Precio del **CRM vendido por separado** (hoy no aparece en los planes).
- [ ] Condiciones del **socio tecnológico**.

---

## 4. Afirmaciones comerciales a revisar

Según la ficha técnica que usó pabitoo, estas afirmaciones del sitio **no están respaldadas hoy por el
producto**. Conviene decidirlas antes de publicar (exposición ante el SERNAC). No se cambiaron: es una
decisión comercial.

| Dónde | Dice | Qué dice la ficha |
|---|---|---|
| `src/framer/planes-data.js` → `IA_MODULOS` y `/planes` | Módulos de IA con precio | «Hoy no existe ninguna integración de IA.» |
| `src/lib/plans.js` → Pro | «Soporte prioritario 24/7» | Horario de soporte: sin definir. |
| `src/lib/plans.js` → Enterprise | «SLA 99,9%» | Ningún SLA declarado. |
| Precios en la Home y `/planes` | «14 días de prueba gratuita» | Prueba gratis: sin definir. |
