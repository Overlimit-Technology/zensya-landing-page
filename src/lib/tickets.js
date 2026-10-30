// Envío de tickets de soporte del Centro de ayuda (/ayuda). Todo el envío pasa por submitTicket():
// para cambiar de servicio (Formspree, Supabase, Resend…) solo hay que tocar este archivo.
//
// Hoy funciona de dos formas, según siteConfig (src/lib/site.js):
//   1) Con site.soporte.ticketEndpoint (VITE_TICKET_ENDPOINT): envía el ticket a un Google Apps Script gratuito que
//      lo guarda en una planilla, guarda el adjunto en Drive y avisa al equipo por Telegram o WhatsApp (ver docs/tickets/LEEME.md).
//   2) Sin endpoint: abre WhatsApp de soporte (o un correo) con el ticket ya escrito. El adjunto no viaja: se pide
//      mandarlo en ese mismo chat.
import { site, contactLink } from './site';

export const TICKET_CATEGORIAS = ['Primeros pasos', 'Agenda y citas', 'Pagos', 'Fichas clínicas', 'Integraciones', 'Cuenta y facturación', 'Otro'];

export const TICKET_PRIORIDADES = [
  { id: 'baja', label: 'Baja', desc: 'Una duda o una mejora que puede esperar' },
  { id: 'media', label: 'Media', desc: 'Algo no funciona, pero puedo seguir trabajando' },
  { id: 'alta', label: 'Alta', desc: 'Un problema me impide usar una parte importante' },
  { id: 'urgente', label: 'Urgente', desc: 'No puedo atender pacientes' },
];

export const ADJUNTO_MAX_MB = 5;
export const ADJUNTO_TIPOS = '.png,.jpg,.jpeg,.webp,.pdf';

// Número de ticket legible: ZS-AAMMDD-XXXX (la parte final es aleatoria)
export function numeroTicket(fecha = new Date()) {
  const p = (n) => String(n).padStart(2, '0');
  const dia = `${String(fecha.getFullYear()).slice(2)}${p(fecha.getMonth() + 1)}${p(fecha.getDate())}`;
  const azar = Array.from(crypto.getRandomValues(new Uint8Array(4)), (b) => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[b % 32]).join('');
  return `ZS-${dia}-${azar}`;
}

export const prioridadLabel = (id) => TICKET_PRIORIDADES.find((p) => p.id === id)?.label || id;

export function mensajeTicket(numero, d, adjunto) {
  return [
    `*Ticket de soporte ${numero}*`,
    '',
    `*Asunto:* ${d.asunto.trim()}`,
    `*Categoría:* ${d.categoria}`,
    `*Prioridad:* ${prioridadLabel(d.prioridad)}`,
    `*Clínica:* ${d.clinica.trim()}`,
    `*Nombre:* ${d.nombre.trim()}`,
    `*Email:* ${d.email.trim()}`,
    '',
    d.descripcion.trim(),
    ...(adjunto ? ['', `(Adjunto: ${adjunto.name}. Lo envío en este chat.)`] : []),
  ].join('\n');
}

const aBase64 = (archivo) => new Promise((ok, mal) => {
  const r = new FileReader();
  r.onload = () => ok(String(r.result).split(',')[1]);
  r.onerror = () => mal(new Error('No pudimos leer el archivo adjunto.'));
  r.readAsDataURL(archivo);
});

/**
 * Envía un ticket. Devuelve { numero, canal } con canal 'sistema' (llegó al endpoint), 'whatsapp' o 'email'.
 * En los dos últimos casos también devuelve `link` ({ href, channel }) para abrirlo con openContact().
 * @param {{ nombre, email, clinica, categoria, prioridad, asunto, descripcion }} datos
 * @param {File | null} adjunto
 */
export async function submitTicket(datos, adjunto = null) {
  const numero = numeroTicket();
  const endpoint = site.soporte.ticketEndpoint;

  if (endpoint) {
    const cuerpo = {
      numero,
      ...datos,
      prioridad: prioridadLabel(datos.prioridad),
      pagina: window.location.href,
      adjunto: adjunto ? { nombre: adjunto.name, tipo: adjunto.type, base64: await aBase64(adjunto) } : null,
    };
    // text/plain evita la consulta previa CORS que Apps Script no responde
    const r = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(cuerpo) });
    const res = await r.json().catch(() => ({}));
    if (!r.ok || !res.ok) throw new Error(res.error || 'No pudimos registrar el ticket.');
    window.dispatchEvent(new CustomEvent('zs-conversion', { detail: { etiqueta: 'ticket' } }));
    return { numero, canal: 'sistema' };
  }

  const link = contactLink(site.whatsapp.soporte || site.whatsapp.sales, mensajeTicket(numero, datos, adjunto), {
    email: site.email.soporte,
    subject: `Ticket ${numero} · ${datos.asunto.trim()}`,
  });
  return { numero, canal: link.channel, link };
}
