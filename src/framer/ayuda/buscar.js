// Buscador del Centro de ayuda: busca en las preguntas frecuentes (faq-data.jsx) y en las guías (guias-data.js).
// No copia contenido: arma el índice al cargar, a partir de esos dos archivos.
import { FAQ_CATEGORIAS } from '../faq-data';
import { textoPlano } from '../FaqItem';
import { GUIAS } from './guias-data';

// Texto sin tildes ni mayúsculas: "Recetas", "recéta" y "RECETA" se encuentran igual
export const norm = (t) => String(t).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

const VACIAS = new Set('de la el los las un una unos unas y o en con por para que como mi mis tu tus su sus se al del lo es son hay puedo puede quiero cual cuales donde cuando'.split(' '));
// "recordatorios" → "recordatorio", "citas" → "cita": así el plural encuentra el singular y viceversa
const raiz = (p) => (p.length > 4 && p.endsWith('es') ? p.slice(0, -2) : p.length > 3 && p.endsWith('s') ? p.slice(0, -1) : p);
const palabras = (t) => norm(t).split(/[^a-z0-9ñ]+/).filter(Boolean);

export const FAQS = FAQ_CATEGORIAS.flatMap((c) => c.preguntas.map((p) => ({ ...p, categoria: c.id, categoriaTitulo: c.titulo, texto: textoPlano(p.a) })));
export const faqPorId = (id) => FAQS.find((f) => f.id === id);

const INDICE = [
  ...GUIAS.map((g) => ({ tipo: 'guia', item: g, titulo: palabras(g.titulo), cuerpo: palabras([g.resumen, g.claves, ...g.pasos.flatMap((p) => [p.titulo, p.texto])].join(' ')) })),
  ...FAQS.map((f) => ({ tipo: 'faq', item: f, titulo: palabras(f.q), cuerpo: palabras(`${f.texto} ${f.categoriaTitulo} ${f.claves || ''}`) })),
];

const calza = (lista, t) => lista.some((w) => w.startsWith(t) || raiz(w).startsWith(t));

/** Devuelve { guias, faqs } ordenados por relevancia. Todas las palabras deben aparecer; si nada calza, basta con una. */
export function buscar(q) {
  const terminos = palabras(q).filter((t) => t.length > 1 && !VACIAS.has(t)).map(raiz);
  if (!terminos.length) return { guias: [], faqs: [] };
  const puntuar = (e, todas) => {
    let s = 0, hits = 0;
    for (const t of terminos) {
      const enTitulo = calza(e.titulo, t), enCuerpo = calza(e.cuerpo, t);
      if (enTitulo || enCuerpo) hits++;
      s += enTitulo ? 3 : enCuerpo ? 1 : 0;
    }
    return (todas ? hits === terminos.length : hits > 0) ? s + (e.tipo === 'guia' ? 0.5 : 0) : 0;
  };
  let res = INDICE.map((e) => ({ e, s: puntuar(e, true) })).filter((r) => r.s > 0);
  if (!res.length) res = INDICE.map((e) => ({ e, s: puntuar(e, false) })).filter((r) => r.s > 0);
  res.sort((a, b) => b.s - a.s);
  return {
    guias: res.filter((r) => r.e.tipo === 'guia').map((r) => r.e.item),
    faqs: res.filter((r) => r.e.tipo === 'faq').map((r) => r.e.item),
  };
}

export const SUGERENCIAS = ['Recordatorios', 'Google Calendar', 'Boletas', 'Roles y permisos', 'Recetas', 'Cambiar de plan'];
