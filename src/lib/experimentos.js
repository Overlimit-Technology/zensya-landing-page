// Tests A/B en el sitio: asigna una variante a cada visitante (siempre la misma) y aplica sus cambios.
// Tipos: "contenido" (cambia textos de elementos) y "url" (manda a parte del tráfico a otra página).
// Vista previa de una variante: agrega ?zs_ab=<id del test>:<letra> a la dirección (el dashboard arma el link).
import { experimentosActivos, modo } from './backend';
import { selectorDe } from './ab-elementos';

const CLAVE = 'zs-ab';
const leer = (store, k) => { try { return JSON.parse(store.getItem(k) || '{}'); } catch { return {}; } };
const escribir = (store, k, v) => { try { store.setItem(k, JSON.stringify(v)); } catch { /* sin almacenamiento */ } };

function forzadas() {
  const f = leer(sessionStorage, 'zs-ab-forzada');
  const q = new URLSearchParams(location.search).get('zs_ab');
  if (q && q.includes(':')) { const [id, clave] = q.split(':'); f[id] = clave; escribir(sessionStorage, 'zs-ab-forzada', f); }
  return f;
}

function elegir(exp) {
  const variantes = exp.variantes || [];
  if (!variantes.length) return null;
  const forzada = forzadas()[exp.id];
  if (forzada) return variantes.find((v) => v.clave === forzada) || variantes[0];
  const asign = leer(localStorage, CLAVE);
  const previa = variantes.find((v) => v.clave === asign[exp.id]);
  if (previa) return previa;
  // Sorteo según el peso (% del tráfico) de cada variante; sin pesos, reparte por igual
  const pesos = variantes.map((v) => Math.max(0, Number(v.peso) || 0));
  const usar = pesos.some((p) => p > 0) ? pesos : variantes.map(() => 1);
  let r = Math.random() * usar.reduce((a, b) => a + b, 0);
  let i = 0;
  for (; i < usar.length - 1; i++) { r -= usar[i]; if (r < 0) break; }
  const elegida = variantes[i];
  asign[exp.id] = elegida.clave;
  escribir(localStorage, CLAVE, asign);
  return elegida;
}

// Mientras se cargan los tests se ocultan los elementos marcados para que no "salte" el texto (máximo 900 ms)
export function esperarTests() {
  if (modo() === 'apagado') return;
  document.documentElement.classList.add('zs-ab-espera');
  setTimeout(() => document.documentElement.classList.remove('zs-ab-espera'), 900);
}

let observador = null;
function aplicarCambios(cambios) {
  observador?.disconnect();
  const lista = (cambios || []).filter((c) => c.elemento && typeof c.texto === 'string');
  if (!lista.length) return;
  const aplicar = () => {
    for (const c of lista) {
      let els = [];
      try { els = document.querySelectorAll(selectorDe(c.elemento)); } catch { continue; }
      els.forEach((el) => { if (el.textContent !== c.texto) el.textContent = c.texto; });
    }
  };
  aplicar();
  // Las páginas cargan después de la ruta y algunas secciones se vuelven a dibujar: se reaplica cuando cambia el DOM
  let pendiente = false;
  observador = new MutationObserver(() => { if (pendiente) return; pendiente = true; requestAnimationFrame(() => { pendiente = false; aplicar(); }); });
  observador.observe(document.body, { childList: true, subtree: true, characterData: true });
}

/** Aplica los tests activos de la ruta. Devuelve true si redirigió a otra página (test de URL). */
export async function aplicarExperimentos(ruta, alExponer) {
  observador?.disconnect();
  let lista = [];
  try { lista = await experimentosActivos(); } catch { lista = []; }
  document.documentElement.classList.remove('zs-ab-espera');
  const cambios = [];
  for (const exp of lista.filter((e) => e.pagina === ruta)) {
    const v = elegir(exp);
    if (!v) continue;
    alExponer(exp, v);
    if (exp.tipo === 'url') {
      const destino = (v.url || '').trim();
      if (destino && destino !== ruta) { setTimeout(() => location.replace(destino + location.search), 120); return true; }
    } else {
      cambios.push(...(v.cambios || []));
    }
  }
  aplicarCambios(cambios);
  return false;
}
