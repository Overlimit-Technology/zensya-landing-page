// Medición propia del sitio: visitas por página, conversiones, origen (UTM) y tests A/B. Lo ve el dashboard (/admin).
// Respeta el consentimiento: si en el dashboard está activado "pedir permiso para medir", no se envía nada hasta que
// la persona acepta (lo que pasó antes de decidir se guarda y se envía solo si acepta).
//
// Conversiones automáticas: clic en WhatsApp, correo o teléfono, formularios que abren WhatsApp/correo (openContact)
// y tickets. Para marcar otro botón como conversión: <a data-conversion="nombre">.
import { configPublica, enviarEventos, modo } from './backend';
import { leerConsentimiento } from './consentimiento';
import { cargarPixeles, pixelConversion, pixelVideo, pixelVisita } from './pixeles';

let cfg = null;
let cola = [];
let espera = []; // eventos antes de que la persona decida sobre las cookies
let temporizador = null;
let iniciado = null;

const azar = () => (crypto.randomUUID ? crypto.randomUUID() : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`);
function idGuardado(store, clave) {
  try { let v = store.getItem(clave); if (!v) { v = azar(); store.setItem(clave, v); } return v; } catch { return 'sin-almacenamiento'; }
}
const visitante = () => idGuardado(localStorage, 'zs-vid');
const sesion = () => idGuardado(sessionStorage, 'zs-sid');
const dispositivo = () => (innerWidth < 810 ? 'celular' : innerWidth < 1200 ? 'tablet' : 'escritorio');
const corto = (t, n) => (t ? String(t).slice(0, n) : null);

// Origen de la visita: se toma en la primera página de la sesión (UTM de la campaña, gclid/fbclid y sitio de referencia)
function origen() {
  try {
    const guardado = sessionStorage.getItem('zs-utm');
    if (guardado) return JSON.parse(guardado);
    const q = new URLSearchParams(location.search);
    const ref = document.referrer && !document.referrer.startsWith(location.origin) ? document.referrer : null;
    const o = {
      utm_source: corto(q.get('utm_source') || (q.get('gclid') ? 'google' : q.get('fbclid') ? 'facebook' : null), 120),
      utm_medium: corto(q.get('utm_medium') || (q.get('gclid') ? 'cpc' : null), 120),
      utm_campaign: corto(q.get('utm_campaign'), 160),
      referente: corto(ref, 300),
    };
    sessionStorage.setItem('zs-utm', JSON.stringify(o));
    return o;
  } catch { return { utm_source: null, utm_medium: null, utm_campaign: null, referente: null }; }
}

const requierePermiso = () => cfg?.medicion_requiere_consentimiento !== false;
const ruta = () => location.pathname.replace(/\/+$/, '') || '/';

function evento(tipo, { etiqueta = null, experimento = null, variante = null, extra = null, en = ruta() } = {}) {
  if (modo() === 'apagado' || en.startsWith('/admin')) return;
  try { if (localStorage.getItem('zs-no-medir') === '1') return; } catch { /* nada */ } // navegador del equipo
  const e = {
    visitante: visitante(), sesion: sesion(), tipo, ruta: corto(en, 300), etiqueta: corto(etiqueta, 120),
    experimento, variante: corto(variante, 20), ...origen(), dispositivo: dispositivo(), extra,
  };
  const c = leerConsentimiento();
  if (requierePermiso() && !c) { espera.push(e); return; }
  if (requierePermiso() && !c.medicion) return;
  cola.push(e);
  clearTimeout(temporizador);
  temporizador = setTimeout(vaciar, 1500);
}

function vaciar() {
  clearTimeout(temporizador);
  if (!cola.length) return;
  const lote = cola;
  cola = [];
  enviarEventos(lote);
}

function alConsentir(c) {
  if (c.medicion && espera.length) { cola.push(...espera); vaciar(); }
  espera = [];
  if (c.publicidad) { cargarPixeles(cfg); pixelVisita(ruta(), { landing: ruta().startsWith('/l/') }); }
}

// Detecta clics que son conversiones
function alHacerClic(ev) {
  const a = ev.target.closest?.('a[href], [data-conversion]');
  if (!a) return;
  const marcada = a.getAttribute('data-conversion');
  const href = a.getAttribute('href') || '';
  const etiqueta = marcada || (/wa\.me|api\.whatsapp\.com|web\.whatsapp\.com/.test(href) ? 'whatsapp' : href.startsWith('mailto:') ? 'email' : href.startsWith('tel:') ? 'telefono' : null);
  if (etiqueta) registrarConversion(etiqueta);
}

export function iniciarMedicion() {
  if (iniciado) return iniciado;
  iniciado = (async () => {
    if (modo() === 'apagado') return;
    try { cfg = await configPublica(); } catch { cfg = null; }
    document.addEventListener('click', alHacerClic, true);
    window.addEventListener('zs-conversion', (e) => registrarConversion(e.detail?.etiqueta || 'otro'));
    window.addEventListener('zs-consent', (e) => alConsentir(e.detail));
    addEventListener('pagehide', vaciar);
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') vaciar(); });
    const c = leerConsentimiento();
    if (c?.publicidad) cargarPixeles(cfg);
  })();
  return iniciado;
}

export const configActual = () => cfg;

export async function registrarVisita(en = ruta()) {
  await iniciarMedicion();
  evento('visita', { en });
  if (leerConsentimiento()?.publicidad) pixelVisita(en, { landing: en.startsWith('/l/') });
}

export function registrarConversion(etiqueta) {
  evento('conversion', { etiqueta });
  if (leerConsentimiento()?.publicidad) pixelConversion(etiqueta);
}

export function registrarExposicion(exp, variante) {
  evento('ab_exposicion', { experimento: exp.id, variante: variante.clave });
}

export function registrarVideo(hito) {
  evento('video', { etiqueta: hito });
  if (leerConsentimiento()?.publicidad) pixelVideo(hito);
}
