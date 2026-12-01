// siteConfig: configuración central del sitio. Es el ÚNICO archivo que hay que editar para cambiar
// teléfonos, WhatsApp, correos, dirección, redes, horario de soporte, rutas y datos legales.
// Lo leen el footer, contacto, el centro de ayuda (/ayuda), seguridad (/seguridad), las páginas legales y el SEO.
//
// [COMPLETAR] = dato que todavía falta. Se ve resaltado en la página (legales y seguridad) para que nadie
// lo publique sin darse cuenta. Búscalos todos con: grep -rn "COMPLETAR" src
//
// Los campos en '' no se muestran:
//   · un WhatsApp sin número hace que el botón abra un correo (mailto) en vez de WhatsApp
//   · una red social sin URL no aparece en el footer
//
// También se pueden definir con variables de entorno VITE_* (ver .env.example) sin tocar este archivo.

// Una variable vacía (VITE_X=) cuenta como no definida y se usa el valor de este archivo
const env = (value, fallback = '') => (value || '').trim() || fallback;
const e = import.meta.env;

// Marca un dato pendiente: completar('RUT') → "[COMPLETAR: RUT]"
export const completar = (que) => `[COMPLETAR: ${que}]`;
export const esPendiente = (v) => typeof v === 'string' && v.includes('[COMPLETAR');

export const site = {
  name: 'Zensya',
  // Dominio público del sitio (canonical, sitemap y vistas previas al compartir)
  url: env(e.VITE_SITE_URL, 'https://zensya.cl'),

  // Destino del botón "Ingresar"
  app: { url: env(e.VITE_APP_URL, 'https://app.zensya.cl'), loginPath: '/login' },

  // Dirección confirmada el 1 de diciembre de 2026.
  // [COMPLETAR] confirmar el teléfono: hoy el footer y /contact-us mostraban números distintos
  contacto: {
    telefono: env(e.VITE_PHONE, '+56 9 4050 1284'),
    direccion: env(e.VITE_ADDRESS, 'Reina Ana 210, Pudahuel, Región Metropolitana'),
  },

  // Por ahora el único correo es contacto@zensya.cl (1 de diciembre de 2026): soporte, privacidad,
  // seguridad y partners llegan ahí. Si se crea otra casilla, se cambia solo su línea.
  email: {
    general: env(e.VITE_EMAIL_GENERAL, 'contacto@zensya.cl'),
    soporte: env(e.VITE_EMAIL_SUPPORT, 'contacto@zensya.cl'),
    // Canal para ejercer los derechos del titular (Ley 19.628 / 21.719)
    privacy: env(e.VITE_EMAIL_PRIVACY, 'contacto@zensya.cl'),
    // Reporte de vulnerabilidades y problemas de seguridad (/seguridad)
    security: env(e.VITE_EMAIL_SECURITY, 'contacto@zensya.cl'),
    partnership: env(e.VITE_EMAIL_PARTNERSHIP, 'contacto@zensya.cl'),
  },

  // Números de WhatsApp en formato E.164 sin '+' ni espacios. Ej: 56912345678. ⚠️ PENDIENTE
  whatsapp: {
    sales: env(e.VITE_WHATSAPP_SALES),
    partnership: env(e.VITE_WHATSAPP_PARTNERSHIP),
    // Soporte: si queda vacío se usa el de ventas
    soporte: env(e.VITE_WHATSAPP_SUPPORT),
  },

  // Días de prueba gratis: cuentas nuevas y clínicas que suben de plan para probar el superior
  prueba: { nuevos: 7, cambioPlan: 14 },

  // Soporte: es principalmente por WhatsApp (whatsapp.soporte). Horario en FAQ, /ayuda y términos
  soporte: {
    horario: 'lunes a viernes, de 8:00 a 20:00 h',
    horarioCorto: 'Lun a vie · 8:00 a 20:00',
    // Formato schema.org para el SEO
    horarioSchema: 'Mo-Fr 08:00-20:00',
    // Opcional: URL del Google Apps Script que recibe los tickets y avisa por WhatsApp (ver docs/tickets/LEEME.md).
    // Vacío = el ticket se envía abriendo WhatsApp (o un correo) con todo ya escrito.
    ticketEndpoint: env(e.VITE_TICKET_ENDPOINT),
  },

  // Redes sociales: las que queden sin URL no se muestran
  redes: [
    { id: 'instagram', label: 'Instagram', url: env(e.VITE_SOCIAL_INSTAGRAM) },
    { id: 'linkedin', label: 'LinkedIn', url: env(e.VITE_SOCIAL_LINKEDIN) },
    { id: 'facebook', label: 'Facebook', url: env(e.VITE_SOCIAL_FACEBOOK) },
    { id: 'tiktok', label: 'TikTok', url: env(e.VITE_SOCIAL_TIKTOK) },
  ],

  // Rutas que se enlazan desde varios lugares
  rutas: {
    precios: '/planes',
    ayuda: '/ayuda',
    seguridad: '/seguridad',
    faq: '/preguntas-frecuentes',
    contacto: '/contact-us',
    privacidad: '/legal/privacidad',
    terminos: '/legal/terminos',
    cookies: '/legal/cookies',
    tratamiento: '/legal/tratamiento-de-datos',
  },

  // Datos legales (documentos de /legal/*). En los .md se usan como {{legal.razonSocial}}, {{legal.rut}}…
  legal: {
    // Según el estatuto de la sociedad (Registro de Empresas y Sociedades, 7 de noviembre de 2026)
    razonSocial: env(e.VITE_LEGAL_COMPANY, 'Horizon Group SpA'),
    rut: env(e.VITE_LEGAL_RUT, '78.553.077-2'),
    domicilio: env(e.VITE_LEGAL_ADDRESS, 'Reina Ana 210, Pudahuel, Región Metropolitana, Chile'),
    email: env(e.VITE_EMAIL_LEGAL, 'contacto@zensya.cl'),
    // Versión y fecha de los documentos legales (súbela cuando cambies un texto legal)
    version: '1.1',
    ultimaActualizacion: '1 de diciembre de 2026',
  },
};

// Alias con el nombre que usa la documentación
export const siteConfig = site;

export const loginUrl = `${site.app.url}${site.app.loginPath}`;
export const redesActivas = () => site.redes.filter((r) => r.url);
export const telHref = (t = site.contacto.telefono) => `tel:${t.replace(/[^\d+]/g, '')}`;

// Enlace de WhatsApp con el mensaje ya redactado; null si el número no está configurado.
export function waLink(number, message) {
  const digits = (number || '').replace(/\D/g, '');
  if (!digits) return null;
  return `https://wa.me/${digits}${message ? `?text=${encodeURIComponent(message)}` : ''}`;
}

// Enlace de contacto con respaldo: WhatsApp si hay número, si no un correo con el mismo mensaje.
export function contactLink(number, message, { email = site.email.general, subject = 'Contacto desde zensya.cl' } = {}) {
  const wa = waLink(number, message);
  if (wa) return { href: wa, channel: 'whatsapp' };
  return {
    href: `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`,
    channel: 'email',
  };
}

// Abre el canal de contacto en otra pestaña (WhatsApp) o en el cliente de correo.
// Cuenta como conversión en la medición del sitio (src/lib/medicion.js); etiqueta = whatsapp, email o la que se pase.
export function openContact(link, etiqueta = link.channel) {
  window.dispatchEvent(new CustomEvent('zs-conversion', { detail: { etiqueta } }));
  if (link.channel === 'whatsapp') window.open(link.href, '_blank', 'noopener,noreferrer');
  else window.location.href = link.href;
}
