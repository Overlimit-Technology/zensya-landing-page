// Lógica del comparador de planes (página /planes). La Home solo usa capacidadCorta, para las tarjetas de precios.
// Todo sale de src/lib/plans.js y src/framer/planes-data.js: si cambias un precio, un límite o qué plan
// incluye algo, el comparador se actualiza solo. Aquí no hay precios ni límites escritos a mano.
import { plans, getPlanPrice } from '../../lib/plans';
import { MODULOS, PROBLEMAS, TODAS } from '../funcionalidades-data';
import { CAPACIDAD, LIMITES, SEGMENTACION, SOPORTE, IA_MODULOS, IA_DESCUENTO_ENTERPRISE, fmtNum } from '../planes-data';

export const PLANES = plans;
export { PROBLEMAS, fmtNum };

// Texto sin tildes ni mayúsculas, para buscar "telemedicína", "TELEMEDICINA" o "telemedicina" por igual
export const norm = (t) => String(t).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
export const usd = (n) => `$${fmtNum(n)}`;
const incluido = (v) => v !== false && v != null;
const POR_ID = Object.fromEntries(TODAS.map((f) => [f.id, f]));

// ── Índice para el buscador ───────────────────────────────────────────────────
// Palabras extra para que encuentre lo que la gente escribe de verdad (no cambian lo que incluye cada plan).
const SINONIMOS = {
  'agendamiento-online': 'reserva reservas agendar online web enlace link citas autoagenda',
  confirmaciones: 'recordatorio recordatorios whatsapp correo email confirmar inasistencias',
  'ficha-clinica': 'historia clinica historial evoluciones diagnosticos',
  consentimientos: 'firma consentimiento papel tableta',
  'firma-electronica': 'firma firmar certificado certificados receta digital qr',
  vademecum: 'receta recetas medicamentos remedios',
  documentos: 'plantillas informes certificados ordenes presupuestos',
  telemedicina: 'video videollamada teleconsulta online remoto a distancia',
  'ficha-estetica': 'estetica facial rostro esquema',
  'agenda-medica': 'agenda calendario citas horarios turnos',
  recursos: 'box boxes salas equipos',
  inventario: 'stock insumos bodega bodegas productos',
  'pagos-gastos': 'gastos pagos finanzas egresos',
  remuneraciones: 'sueldos honorarios liquidaciones profesionales',
  laboratorios: 'examenes laboratorio resultados ordenes',
  convenios: 'empresas convenio tarifas isapre',
  'eventos-adversos': 'incidentes seguridad del paciente',
  rips: 'reporte regulatorio',
  'tareas-automaticas': 'automatizacion automatico reglas flujos',
  reportes: 'estadisticas informes metricas datos exportar',
  'chat-interno': 'chat mensajes equipo comunicacion',
  'flujo-caja': 'caja dinero finanzas ingresos',
  sucursales: 'sedes sede sucursal multisede locales',
  facturadores: 'factura facturas facturacion electronica sii',
  recaudacion: 'caja cajas cobros pagos cierre',
  boletas: 'boleta sii cobro cobrar',
  campanas: 'campañas marketing publicidad',
  'panel-desempeno': 'dashboard indicadores kpi metricas',
  'email-marketing': 'correo mailing promociones marketing',
  encuestas: 'satisfaccion opinion nps',
  pipeline: 'crm embudo ventas leads',
  'historial-contacto': 'crm conversaciones mensajes',
  segmentacion: 'crm grupos filtros',
  seguimiento: 'crm tratamientos',
  'tareas-crm': 'crm recordatorios pendientes',
};
const SIN_CAPACIDAD = ['usuarios personas cuentas equipo profesionales adicionales', 'sedes sucursales locales adicionales', 'pacientes fichas', 'whatsapp mensajes', 'archivos espacio gb almacenamiento'];
const ICONO_CAPACIDAD = ['Users', 'Building2', 'UserRound', 'MessageCircle', 'HardDrive'];
const SIN_SOPORTE = ['soporte ayuda atencion', 'onboarding capacitacion implementacion migracion puesta en marcha', 'api integraciones integracion', 'sla disponibilidad uptime', 'prueba gratis gratuita trial'];
const ICONO_SOPORTE = ['LifeBuoy', 'GraduationCap', 'Plug', 'ShieldCheck', 'Gift'];
const MOD_CAPACIDAD = { id: 'capacidad', label: 'Límites y capacidad', corto: 'Capacidad' };
const MOD_SOPORTE = { id: 'soporte', label: 'Soporte y servicio', corto: 'Soporte' };
const MOD_IA = MODULOS.find((m) => m.nuevo) || { id: 'ia', label: 'Módulos de IA', corto: 'IA' };

const valoresTxt = (v) => v.filter((x) => typeof x === 'string').join(' ');
const iaValores = (m) => m.disponible.map((ok, i) => (ok ? `+${usd(i === 2 ? Math.round(m.precio * (1 - IA_DESCUENTO_ENTERPRISE) * 10) / 10 : m.precio)}/mes` : false));

export const INDICE = [
  ...TODAS.filter((f) => SEGMENTACION[f.id]).map((f) => ({
    id: f.id, tipo: 'funcion', nombre: f.name, desc: f.desc, icon: f.icon, modulo: f.mod, valores: SEGMENTACION[f.id],
    buscar: norm(`${f.name} ${f.desc} ${f.mod.label} ${SINONIMOS[f.id] || ''} ${valoresTxt(SEGMENTACION[f.id])}`),
  })),
  ...LIMITES.map(([nombre, ...valores], i) => ({
    id: `cap-${i}`, tipo: 'capacidad', nombre, desc: 'Cuánto incluye cada plan.', icon: ICONO_CAPACIDAD[i] || 'Gauge', modulo: MOD_CAPACIDAD, valores,
    buscar: norm(`${nombre} ${SIN_CAPACIDAD[i] || ''} ${valoresTxt(valores)}`),
  })),
  ...SOPORTE.map(([nombre, ...valores], i) => ({
    id: `sop-${i}`, tipo: 'soporte', nombre, desc: 'Atención y servicio incluidos.', icon: ICONO_SOPORTE[i] || 'LifeBuoy', modulo: MOD_SOPORTE, valores,
    buscar: norm(`${nombre} ${SIN_SOPORTE[i] || ''} ${valoresTxt(valores)}`),
  })),
  ...IA_MODULOS.map((m) => {
    const f = POR_ID[m.id] || { name: m.id, desc: '', icon: 'Sparkles' };
    return {
      id: m.id, tipo: 'ia', nombre: f.name, desc: `${f.desc} Se contrata aparte, ${m.unidad}.`, icon: f.icon, modulo: MOD_IA, valores: iaValores(m),
      buscar: norm(`${f.name} ${f.desc} ia inteligencia artificial ${m.unidad} ${SINONIMOS[m.id] || ''}`),
    };
  }),
];

// Grupos para explorar sin escribir (en el orden del sitio)
export const GRUPOS = [
  ...MODULOS.filter((m) => !m.nuevo).map((m) => ({ id: m.id, label: m.corto, icon: m.icon })),
  { id: 'ia', label: 'IA', icon: 'Sparkles' },
  { id: 'capacidad', label: 'Capacidad', icon: 'Gauge' },
  { id: 'soporte', label: 'Soporte', icon: 'LifeBuoy' },
];
export const delGrupo = (id) => INDICE.filter((e) => (e.tipo === 'ia' ? id === 'ia' : e.modulo.id === id));

export const SUGERENCIAS = ['WhatsApp', 'Telemedicina', 'Boletas', 'Recetas', 'Inventario', 'Sedes', 'Firma', 'Reportes'];

// Busca palabra por palabra (todas deben aparecer) por inicio de palabra: "firma" encuentra "firma" y "firmar",
// pero no "confirmaciones". Las búsquedas de 2 letras ("IA") deben ser la palabra completa. Tolera plurales.
const PALABRAS = new Map(INDICE.map((e) => [e, e.buscar.split(/[^a-z0-9ñ]+/).filter(Boolean)]));
export function buscar(q) {
  const palabras = norm(q).trim().split(/\s+/).filter((w) => w.length >= 2);
  if (!palabras.length) return [];
  const raiz = (w) => (w.length > 4 && w.endsWith('es') ? w.slice(0, -2) : w.length > 3 && w.endsWith('s') ? w.slice(0, -1) : w);
  const esta = (ws, w) => (w.length <= 2 ? ws.includes(w) : ws.some((x) => x.startsWith(w) || x.startsWith(raiz(w))));
  return INDICE
    .map((e) => {
      if (!palabras.every((w) => esta(PALABRAS.get(e), w))) return null;
      const n = norm(e.nombre);
      const puntos = palabras.reduce((s, w) => s + (n.startsWith(w) ? 6 : n.includes(w) ? 4 : 1), 0) + (e.tipo === 'funcion' ? 0.5 : 0);
      return { e, puntos };
    })
    .filter(Boolean)
    .sort((a, b) => b.puntos - a.puntos)
    .map((x) => x.e);
}

// Resumen en una frase de en qué planes está algo
export function resumen(e) {
  const on = e.valores.map(incluido);
  const primero = on.findIndex(Boolean);
  if (e.tipo === 'ia') return { texto: primero === 0 ? 'Se suma aparte, en cualquier plan' : `Se suma aparte, desde ${PLANES[primero].name}`, nivel: 'ia' };
  if (primero === -1) return { texto: 'No incluido', nivel: 'no' };
  if (on.every(Boolean)) return e.valores.every((v) => v === e.valores[0]) ? { texto: 'Incluido en todos los planes', nivel: 'todos' } : { texto: 'En todos, con distinto alcance', nivel: 'todos' };
  if (primero === PLANES.length - 1) return { texto: `Solo en ${PLANES[primero].name}`, nivel: 'top' };
  return { texto: `Desde ${PLANES[primero].name}`, nivel: 'desde' };
}

// Capacidad clave de un plan en tres frases cortas (tarjetas de precios)
export function capacidadCorta(i) {
  const u = CAPACIDAD.usuarios.incluidos[i], s = CAPACIDAD.sedes.incluidos[i], w = CAPACIDAD.whatsapp[i];
  return [
    { icon: 'Users', texto: u === Infinity ? 'Usuarios ilimitados' : `${fmtNum(u)} usuarios` },
    { icon: 'Building2', texto: s === Infinity ? 'Sedes ilimitadas' : `${s === 1 ? '1 sede' : `${fmtNum(s)} sedes`}` },
    { icon: 'MessageCircle', texto: w ? `${fmtNum(w)} WhatsApp/mes` : 'Sin WhatsApp' },
  ];
}

// ── Recomendador ──────────────────────────────────────────────────────────────
// "Imprescindibles": cosas que la gente pide por nombre, aparte de los problemas que quiere resolver.
const SOP_API = SOPORTE.findIndex(([n]) => /api/i.test(n));
export const IMPRESCINDIBLES = [
  { id: 'whatsapp', label: 'WhatsApp con pacientes', icon: 'MessageCircle', nombre: 'Mensajes de WhatsApp', cumple: (i) => CAPACIDAD.whatsapp[i] > 0 },
  { id: 'telemedicina', label: 'Telemedicina', icon: 'Video' },
  { id: 'facturadores', label: 'Facturación electrónica', icon: 'CloudUpload' },
  { id: 'firma-electronica', label: 'Firma electrónica', icon: 'FileSignature' },
  { id: 'inventario', label: 'Inventario', icon: 'Package' },
  ...(SOP_API >= 0 ? [{ id: 'api', label: 'API e integraciones', icon: 'Plug', nombre: SOPORTE[SOP_API][0], cumple: (i) => incluido(SOPORTE[SOP_API][i + 1]) }] : []),
].map((x) => ({ ...x, nombre: x.nombre || POR_ID[x.id]?.name || x.label, cumple: x.cumple || ((i) => incluido(SEGMENTACION[x.id]?.[i])) }));

const IA_IDS = new Set(IA_MODULOS.map((m) => m.id));

// Lista de requisitos (sin repetir) a partir de lo que eligió la persona
function requisitos(problemas, imprescindibles) {
  const mapa = new Map();
  for (const pid of problemas) {
    const p = PROBLEMAS.find((x) => x.id === pid);
    for (const fid of p?.items || []) {
      if (IA_IDS.has(fid) || !SEGMENTACION[fid] || mapa.has(fid)) continue;
      mapa.set(fid, { id: fid, nombre: POR_ID[fid].name, cumple: (i) => incluido(SEGMENTACION[fid][i]) });
    }
  }
  for (const id of imprescindibles) {
    const x = IMPRESCINDIBLES.find((r) => r.id === id);
    if (x && !mapa.has(x.id)) mapa.set(x.id, { id: x.id, nombre: x.nombre, cumple: x.cumple });
  }
  return [...mapa.values()];
}

const lista = (xs, max = 3) => {
  const n = xs.slice(0, max);
  const resto = xs.length - n.length;
  const txt = n.length > 1 ? `${n.slice(0, -1).join(', ')} y ${n[n.length - 1]}` : n[0] || '';
  return resto > 0 ? `${n.join(', ')} y ${resto} más` : txt;
};

// Calcula, para cada plan, cuánto costaría y si alcanza; elige el más barato que cubre todo.
export function recomendar({ usuarios, sedes, pacientesAltos, problemas = [], imprescindibles = [] }, ciclo = 'monthly') {
  const reqs = requisitos(problemas, imprescindibles);
  const porPlan = PLANES.map((plan, i) => {
    const incU = CAPACIDAD.usuarios.incluidos[i], extU = CAPACIDAD.usuarios.extra[i];
    const incS = CAPACIDAD.sedes.incluidos[i], extS = CAPACIDAD.sedes.extra[i];
    const bloqueos = [];
    if (sedes > incS && extS == null) bloqueos.push(`incluye ${incS === 1 ? '1 sede' : `${fmtNum(incS)} sedes`} y tienes ${fmtNum(sedes)}`);
    if (pacientesAltos && CAPACIDAD.pacientes[i] !== Infinity) bloqueos.push(`llega hasta ${fmtNum(CAPACIDAD.pacientes[i])} pacientes activos`);
    if (usuarios > incU && extU == null && incU !== Infinity) bloqueos.push(`incluye ${fmtNum(incU)} usuarios`);
    const base = getPlanPrice(plan, ciclo);
    const uExtra = incU === Infinity ? 0 : Math.max(0, usuarios - incU);
    const sExtra = incS === Infinity || extS == null ? 0 : Math.max(0, sedes - incS);
    const costoU = uExtra * (extU || 0), costoS = sExtra * (extS || 0);
    const cubiertos = reqs.filter((r) => r.cumple(i)), faltan = reqs.filter((r) => !r.cumple(i));
    return {
      plan, i, base, uExtra, costoU, sExtra, costoS, total: Math.round((base + costoU + costoS) * 10) / 10,
      bloqueos, cubiertos, faltan, cobertura: reqs.length ? cubiertos.length / reqs.length : 1,
      valido: !bloqueos.length && !faltan.length,
    };
  });
  const validos = porPlan.filter((p) => p.valido);
  const rec = validos.reduce((m, p) => (p.total < m.total ? p : m), validos[0] || porPlan[porPlan.length - 1]);

  // Por qué este plan y no otro (frases cortas y concretas)
  const razones = [];
  for (const p of porPlan.filter((x) => x.i < rec.i)) {
    if (p.bloqueos.length) razones.push({ tipo: 'no', texto: `${p.plan.name} ${p.bloqueos[0]}.` });
    else if (p.faltan.length) razones.push({ tipo: 'no', texto: `${p.plan.name} no incluye ${lista(p.faltan.map((r) => r.nombre))}.` });
  }
  const masCaro = porPlan.find((x) => x.i < rec.i && x.valido && x.total > rec.total);
  if (masCaro) razones.push({ tipo: 'si', texto: `Con ${fmtNum(usuarios)} usuarios, ${rec.plan.name} te sale más barato que ${masCaro.plan.name} (${usd(masCaro.total)} con usuarios extra).` });
  if (reqs.length === 1) razones.push({ tipo: 'si', texto: `Incluye ${reqs[0].nombre}.` });
  const incU = CAPACIDAD.usuarios.incluidos[rec.i];
  if (incU === Infinity) razones.push({ tipo: 'si', texto: 'Usuarios y sedes ilimitados: creces sin pagar extra.' });
  else if (rec.uExtra) razones.push({ tipo: 'mas', texto: `Sumas ${fmtNum(rec.uExtra)} ${rec.uExtra === 1 ? 'usuario extra' : 'usuarios extra'} (+${usd(rec.costoU)}/mes).` });
  else razones.push({ tipo: 'si', texto: `Incluye ${fmtNum(incU)} usuarios: alcanza para tu equipo de ${fmtNum(usuarios)}.` });
  if (rec.sExtra) razones.push({ tipo: 'mas', texto: `Sumas ${fmtNum(rec.sExtra)} ${rec.sExtra === 1 ? 'sede extra' : 'sedes extra'} (+${usd(rec.costoS)}/mes).` });

  // Alternativa más económica: cubre la mayor parte y no tiene bloqueos de tamaño
  const alt = porPlan
    .filter((p) => p.i < rec.i && !p.bloqueos.length && p.cobertura >= 0.6 && p.total < rec.total)
    .sort((a, b) => b.cobertura - a.cobertura || a.total - b.total)[0] || null;

  // Módulos de IA opcionales relacionados con lo que quiere resolver
  const ia = [...new Set(problemas.flatMap((pid) => PROBLEMAS.find((x) => x.id === pid)?.items || []).filter((id) => IA_IDS.has(id)))]
    .map((id) => {
      const m = IA_MODULOS.find((x) => x.id === id);
      const precio = m.disponible[rec.i] ? (rec.i === 2 ? Math.round(m.precio * (1 - IA_DESCUENTO_ENTERPRISE) * 10) / 10 : m.precio) : null;
      return { id, nombre: POR_ID[id]?.name || id, precio, unidad: m.unidad, desde: PLANES[m.disponible.findIndex(Boolean)]?.name };
    });

  return { porPlan, rec, alt, razones, reqs, ia };
}

// ── Cara a cara ───────────────────────────────────────────────────────────────
const txt = (v) => (v === true ? 'Incluido' : v === false ? 'No incluye' : v);

// Qué cambia al pasar del plan a al plan b (a más barato que b)
export function comparar(a, b, ciclo = 'monthly') {
  const [lo, hi] = a < b ? [a, b] : [b, a];
  const capacidad = LIMITES.filter(([, ...v]) => v[lo] !== v[hi]).map(([nombre, ...v], k) => ({ nombre, de: txt(v[lo]), a: txt(v[hi]), icon: ICONO_CAPACIDAD[LIMITES.findIndex((r) => r[0] === nombre)] || ICONO_CAPACIDAD[k] }));
  const suma = [], mejoras = [], comunes = [];
  for (const m of MODULOS.filter((x) => !x.nuevo)) {
    const nuevas = [];
    for (const it of m.items) {
      const v = SEGMENTACION[it.id];
      if (!v) continue;
      if (!incluido(v[lo]) && incluido(v[hi])) nuevas.push({ ...it, valor: v[hi] === true ? null : v[hi] });
      else if (incluido(v[lo]) && incluido(v[hi]) && v[lo] !== v[hi]) mejoras.push({ nombre: it.name, icon: it.icon, de: txt(v[lo]), a: txt(v[hi]) });
      else if (incluido(v[lo])) comunes.push({ nombre: it.name, icon: it.icon });
    }
    if (nuevas.length) suma.push({ modulo: m, items: nuevas });
  }
  const soporte = SOPORTE.filter(([, ...v]) => v[lo] !== v[hi]).map(([nombre, ...v]) => ({ nombre, de: txt(v[lo]), a: txt(v[hi]) }));
  const ia = IA_MODULOS.filter((m) => !m.disponible[lo] && m.disponible[hi]).map((m) => POR_ID[m.id]?.name || m.id);
  const dif = Math.round((getPlanPrice(PLANES[hi], ciclo) - getPlanPrice(PLANES[lo], ciclo)) * 10) / 10;
  return { lo, hi, capacidad, suma, mejoras, comunes, soporte, ia, dif, nuevas: suma.reduce((n, g) => n + g.items.length, 0), descuentoIA: hi === 2 && lo !== 2 ? IA_DESCUENTO_ENTERPRISE : 0 };
}
