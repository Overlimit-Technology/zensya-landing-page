// Configuración central del sitio: teléfonos, WhatsApp, correos y datos legales.
// Es el único archivo que hay que editar para cambiar esos datos (ver TODO-DATOS-PENDIENTES.md).
//
// Los campos en '' no se muestran en la página:
//   · un WhatsApp sin número hace que el botón abra un correo (mailto) en vez de WhatsApp
//   · así nada se publica roto mientras falten los datos definitivos.
//
// También se pueden definir con variables de entorno VITE_* (ver .env.example) sin tocar este archivo.

const env = (value, fallback = '') => (value ?? fallback).trim();
const e = import.meta.env;

export const site = {
  name: 'Zensya',

  // Destino del botón "Ingresar"
  app: { url: env(e.VITE_APP_URL, 'https://app.zensya.cl'), loginPath: '/login' },

  email: {
    general: env(e.VITE_EMAIL_GENERAL, 'contacto@zensya.cl'),
    // Canal para ejercer los derechos del titular (Ley 19.628 / 21.719)
    privacy: env(e.VITE_EMAIL_PRIVACY, 'privacidad@zensya.cl'),
    partnership: env(e.VITE_EMAIL_PARTNERSHIP, 'partners@zensya.cl'),
  },

  // Números de WhatsApp en formato E.164 sin '+' ni espacios. Ej: 56912345678. ⚠️ PENDIENTE
  whatsapp: {
    sales: env(e.VITE_WHATSAPP_SALES),
    partnership: env(e.VITE_WHATSAPP_PARTNERSHIP),
  },

  legal: {
    // Razón social. ⚠️ PENDIENTE de confirmar con el equipo
    companyName: env(e.VITE_LEGAL_COMPANY, 'Zensya'),
    lastUpdated: '19 de octubre de 2026',
  },
};

export const loginUrl = `${site.app.url}${site.app.loginPath}`;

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
export function openContact(link) {
  if (link.channel === 'whatsapp') window.open(link.href, '_blank', 'noopener,noreferrer');
  else window.location.href = link.href;
}
