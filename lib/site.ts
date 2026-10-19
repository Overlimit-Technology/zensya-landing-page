/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  CONFIGURACIÓN CENTRAL DEL SITIO
 * ─────────────────────────────────────────────────────────────────────────────
 *  Único archivo que hay que editar para cambiar teléfonos, WhatsApp, redes
 *  sociales, correos y el año del footer.
 *
 *  ⚠️  DATOS PENDIENTES  —  ver TODO-DATOS-PENDIENTES.md
 *  Los campos que están en '' (string vacío) NO se renderizan en la página:
 *    · una red social sin URL no muestra su icono
 *    · el teléfono sin número no aparece en el footer
 *    · un WhatsApp sin número hace que el botón caiga a mailto automáticamente
 *  Así nada se publica roto mientras falten los datos definitivos.
 *
 *  También se pueden inyectar por variables de entorno en Netlify
 *  (ver .env.example) sin tocar este archivo.
 * ─────────────────────────────────────────────────────────────────────────────
 */

const env = (value: string | undefined, fallback = '') => (value ?? fallback).trim();

/** Número de WhatsApp en formato E.164 sin '+' ni espacios. Ej: 56912345678 */
type WhatsAppNumber = string;

export const site = {
  name: 'Zensya',

  /** Software as a Service — destino del botón "Iniciar sesión". */
  app: {
    url: env(process.env.NEXT_PUBLIC_APP_URL, 'https://app.zensya.cl'),
    loginPath: '/login',
  },

  email: {
    general: env(process.env.NEXT_PUBLIC_EMAIL_GENERAL, 'hola@zensya.cl'),
    /** Canal de ejercicio de derechos del titular (Ley 19.628 / 21.719). */
    privacy: env(process.env.NEXT_PUBLIC_EMAIL_PRIVACY, 'privacidad@zensya.cl'),
    partnership: env(process.env.NEXT_PUBLIC_EMAIL_PARTNERSHIP, 'partners@zensya.cl'),
  },

  /** ⚠️ PENDIENTE: teléfono público de Zensya. */
  phone: {
    /** Para el href="tel:" — formato E.164, ej: +56912345678 */
    e164: env(process.env.NEXT_PUBLIC_PHONE_E164),
    /** Para mostrar en pantalla, ej: +56 9 1234 5678 */
    display: env(process.env.NEXT_PUBLIC_PHONE_DISPLAY),
  },

  /** ⚠️ PENDIENTE: números de WhatsApp. Formato E.164 sin '+'. */
  whatsapp: {
    sales: env(process.env.NEXT_PUBLIC_WHATSAPP_SALES) as WhatsAppNumber,
    partnership: env(process.env.NEXT_PUBLIC_WHATSAPP_PARTNERSHIP) as WhatsAppNumber,
  },

  /** ⚠️ PENDIENTE: dejar en '' las redes que no existan — no se renderizan. */
  social: {
    instagram: env(process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM),
    linkedin: env(process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN),
    facebook: env(process.env.NEXT_PUBLIC_SOCIAL_FACEBOOK),
    x: env(process.env.NEXT_PUBLIC_SOCIAL_X),
    youtube: env(process.env.NEXT_PUBLIC_SOCIAL_YOUTUBE),
    tiktok: env(process.env.NEXT_PUBLIC_SOCIAL_TIKTOK),
  },

  /** Año que muestra el aviso de copyright del footer. */
  copyrightYear: 2027,

  legal: {
    /** Razón social — ⚠️ PENDIENTE de confirmar con el equipo. */
    companyName: env(process.env.NEXT_PUBLIC_LEGAL_COMPANY, 'Zensya'),
    lastUpdated: '19 de octubre de 2026',
  },
} as const;

/** URL completa de inicio de sesión del SaaS. */
export const loginUrl = `${site.app.url}${site.app.loginPath}`;

/**
 * Construye un enlace de WhatsApp con el mensaje ya redactado.
 * Devuelve `null` si el número no está configurado, para que quien llama
 * pueda degradar a mailto en vez de publicar un enlace roto.
 */
export function waLink(number: WhatsAppNumber, message?: string): string | null {
  const digits = number.replace(/\D/g, '');
  if (!digits) return null;
  const query = message ? `?text=${encodeURIComponent(message)}` : '';
  return `https://wa.me/${digits}${query}`;
}

/**
 * Enlace de contacto con degradación: WhatsApp si hay número, mailto si no.
 * `subject` sólo se usa en la variante mailto.
 */
export function contactLink(
  number: WhatsAppNumber,
  message: string,
  { email = site.email.general, subject = 'Contacto desde zensya.cl' } = {}
): { href: string; channel: 'whatsapp' | 'email' } {
  const wa = waLink(number, message);
  if (wa) return { href: wa, channel: 'whatsapp' };
  return {
    href: `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`,
    channel: 'email',
  };
}

/** Redes sociales efectivamente configuradas, en orden de aparición. */
export type SocialKey = keyof typeof site.social;

export const socialOrder: SocialKey[] = [
  'instagram',
  'linkedin',
  'facebook',
  'x',
  'youtube',
  'tiktok',
];

export const socialLabels: Record<SocialKey, string> = {
  instagram: 'Instagram',
  linkedin: 'LinkedIn',
  facebook: 'Facebook',
  x: 'X',
  youtube: 'YouTube',
  tiktok: 'TikTok',
};

export function activeSocials(): { key: SocialKey; label: string; href: string }[] {
  return socialOrder
    .filter((key) => Boolean(site.social[key]))
    .map((key) => ({ key, label: socialLabels[key], href: site.social[key] }));
}
