# Datos pendientes antes de publicar

Todo lo de abajo está **centralizado**: no hay que buscar por el código. Cada dato
se completa en un solo lugar y la página se actualiza sola.

Mientras un dato falte, la página **no publica nada roto**:

- una red social sin URL no muestra su icono,
- el teléfono sin número no aparece en el footer,
- un WhatsApp sin número hace que el botón caiga automáticamente a `mailto:`.

---

## 1. Contacto y redes — `lib/site.ts`

Se pueden poner directo en el archivo o inyectar por variables de entorno en
Netlify (ver `.env.example`). Las variables de entorno ganan sobre el archivo.

| Dato | Dónde | Formato |
|---|---|---|
| WhatsApp de ventas | `site.whatsapp.sales` | E.164 **sin** `+` ni espacios: `56912345678` |
| WhatsApp de partnership | `site.whatsapp.partnership` | Igual. Puede ser el mismo número de ventas. |
| Teléfono público (para `tel:`) | `site.phone.e164` | `+56912345678` |
| Teléfono público (en pantalla) | `site.phone.display` | `+56 9 1234 5678` |
| Instagram, LinkedIn, Facebook, X, YouTube, TikTok | `site.social.*` | URL completa. Deja en `''` las que no existan. |
| Razón social | `site.legal.companyName` | Para los documentos legales |

Los correos `hola@`, `privacidad@` y `partners@zensya.cl` ya están configurados:
**confirmar que las tres casillas existen y que alguien las lee.**

---

## 2. Textos legales — `content/legal/*.md`

Son tres archivos markdown. Cambiar el texto legal es reemplazar el archivo: no
hay que tocar componentes ni rutas.

| Archivo | URL publicada |
|---|---|
| `content/legal/privacidad.md` | `/legal/privacidad` |
| `content/legal/terminos.md` | `/legal/terminos` |
| `content/legal/cookies.md` | `/legal/cookies` |

Están redactados a partir de la ficha técnica del producto (octubre 2026). Todo
lo que la ficha marcaba como **Sin definir** quedó visible en la página como un
recuadro «Pendiente de definición», para que nadie publique sin verlo.

### Lo que falta decidir

**Privacidad**

- [ ] Razón social, RUT y domicilio legal.
- [ ] Plazos de conservación tras el término del contrato, y los plazos que la
      normativa sanitaria chilena exige para la ficha clínica.
- [ ] Procedimiento y plazo de respuesta para solicitudes de titulares (hoy no
      existe flujo: se resuelve a mano).
- [ ] Política de respaldos y plan de recuperación.
- [ ] Procedimiento de notificación de brechas.
- [ ] Canal de reporte de vulnerabilidades.
- [ ] Instrumento jurídico que respalda la transferencia internacional (Neon en
      `us-east-1`, MongoDB Atlas y Cloudinary están fuera de Chile).
- [ ] Región de MongoDB Atlas (la ficha no la tenía).

**Términos**

- [ ] Modalidad de cobro, moneda y qué incluye cada plan. **El producto hoy no
      implementa el cobro de la suscripción.**
- [ ] Condiciones de la prueba gratuita. Ver el punto 4 de este documento.
- [ ] Reembolsos, cancelación y reajuste de precios.
- [ ] Usos prohibidos y causales de suspensión.
- [ ] Condiciones de exportación de datos al término del contrato.
- [ ] Límite de responsabilidad.
- [ ] Ley aplicable y tribunales competentes.
- [ ] SLA por plan, ventanas de mantención y compensaciones.
- [ ] Canales de soporte y horario de atención.

> Los tres documentos son borradores y **no son asesoría legal**. Deben pasar por
> abogado antes de publicarse, sobre todo por la Ley 21.719.

---

## 3. Programa de partnership — `lib/partnership.ts`

Cada modalidad tiene un campo `terms` que está en `''`. Mientras esté vacío, la
tarjeta dice que las condiciones se conversan caso a caso, en vez de publicar un
porcentaje inventado.

- [ ] Comisión del **referidor**.
- [ ] Margen o descuento del **revendedor**.
- [ ] Condiciones del **integrador**.
- [ ] Condiciones preferentes del convenio **gremial**.

---

## 4. Afirmaciones comerciales a revisar

Esto no es un detalle de redacción: son afirmaciones publicadas que, según la
ficha técnica, **el producto no respalda hoy**. Conviene decidirlas antes de
publicar, por exposición ante el SERNAC.

| Dónde | Dice | Qué dice la ficha |
|---|---|---|
| `lib/plans.ts` → plan Pro | «Integración con IA» | «No. Hoy no existe ninguna integración de IA.» |
| `app/layout.tsx` (meta) y hero | «Potenciado con inteligencia artificial» | Lo mismo. |
| `lib/plans.ts` → plan Pro | «Soporte prioritario 24/7» | Horario de soporte: **Sin definir**. |
| `components/sections/Pricing.tsx` | «14 días de prueba gratuita» | Prueba gratis: **Sin definir**. El super-admin muestra 30 días que **no se hacen cumplir**. |
| `lib/plans.ts` → plan Enterprise | «SLA garantizado» | Ninguna certificación ni SLA declarado. |

Se dejaron **tal cual**, sin tocarlas: cambiar un argumento de venta es decisión
comercial, no técnica. La tabla comparativa nueva, en cambio, se construyó sólo
con módulos que el producto sí tiene.

---

## 5. Seguridad del SaaS (`app.zensya.cl`) — fuera de este repositorio

La ficha lista hallazgos **A-01 a A-06** y varias brechas que viven en la
aplicación, no en la landing. Quedan anotados acá para que no se pierdan:

- [ ] A-01: los permisos por módulo hoy no restringen nada.
- [ ] A-02 a A-06: IDOR de doctores, endpoint de email sin autenticación,
      exposición de `passwordHash`.
- [ ] Sin 2FA, sin límite de intentos de login y sin recuperación de contraseña.
- [ ] Sin política de respaldos documentada.
