// Conexión del sitio público con el marketing de la plataforma (app.zensya.cl, base de datos Neon).
// El panel para administrarlo está en app.zensya.cl/super-admin/marketing (login de super-admin).
//
// Endpoints de la app (medical-saas, src/app/api/marketing/*):
//   GET  /api/marketing/publico        pixeles configurados y tests A/B activos
//   GET  /api/marketing/landing/<slug> contenido de una landing publicada
//   POST /api/marketing/eventos        visitas, conversiones, exposiciones a tests y avance de videos
//
// VITE_MARKETING_API = dirección de la app (ej: https://app.zensya.cl). Vacía = no se mide nada y el sitio funciona igual.
const API = (import.meta.env.VITE_MARKETING_API || '').trim().replace(/\/$/, '');

export const modo = () => (API ? 'api' : 'apagado');

// Caché corta en la sesión para no consultar la app en cada página
async function conCache(clave, minutos, fn) {
  try {
    const c = JSON.parse(sessionStorage.getItem(clave) || 'null');
    if (c && Date.now() - c.t < minutos * 60000) return c.v;
  } catch { /* sin almacenamiento */ }
  const v = await fn();
  try { sessionStorage.setItem(clave, JSON.stringify({ t: Date.now(), v })); } catch { /* sin almacenamiento */ }
  return v;
}

const publico = () => (API ? conCache('zs-mk', 2, async () => {
  const r = await fetch(`${API}/api/marketing/publico`);
  if (!r.ok) return { config: null, experimentos: [] };
  const j = await r.json();
  return { config: j.config || null, experimentos: j.experimentos || [] };
}).catch(() => ({ config: null, experimentos: [] })) : Promise.resolve({ config: null, experimentos: [] }));

export const configPublica = async () => (await publico()).config;
export const experimentosActivos = async () => (await publico()).experimentos;

export async function landingPublicada(slug) {
  if (!API) return null;
  const r = await fetch(`${API}/api/marketing/landing/${encodeURIComponent(slug)}`);
  if (!r.ok) return null;
  return (await r.json()).landing || null;
}

export function enviarEventos(lista) {
  if (!API || !lista.length) return;
  // text/plain evita la consulta previa (CORS) y permite keepalive: el envío termina aunque se cierre la pestaña
  fetch(`${API}/api/marketing/eventos`, {
    method: 'POST', body: JSON.stringify(lista), keepalive: true, headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
  }).catch(() => {});
}
