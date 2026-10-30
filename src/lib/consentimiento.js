// Consentimiento de cookies y medición (banner en src/framer/BannerCookies.jsx).
// Dos permisos opcionales: "medicion" (estadísticas propias y tests A/B) y "publicidad" (pixel de Meta, Google Ads/Analytics).
// Se guarda en el navegador (zs-consent) y se puede cambiar en cualquier momento desde el link "Preferencias de cookies".
const CLAVE = 'zs-consent';
const VERSION = 1; // si cambian las finalidades, subir el número para volver a preguntar

export function leerConsentimiento() {
  try {
    const c = JSON.parse(localStorage.getItem(CLAVE) || 'null');
    return c && c.v === VERSION ? c : null;
  } catch { return null; }
}

export function guardarConsentimiento({ medicion, publicidad }) {
  const c = { v: VERSION, medicion: !!medicion, publicidad: !!publicidad, fecha: new Date().toISOString() };
  try { localStorage.setItem(CLAVE, JSON.stringify(c)); } catch { /* sin almacenamiento */ }
  window.dispatchEvent(new CustomEvent('zs-consent', { detail: c }));
  return c;
}

export const abrirPreferencias = () => window.dispatchEvent(new Event('zs-consent-abrir'));
