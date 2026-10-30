// Lógica del comparador de planes (página /planes). La Home solo usa capacidadCorta, para las tarjetas de precios.
// Todo sale de src/lib/plans.js y src/framer/planes-data.js: si cambias un precio, un límite o qué plan
// incluye algo, el comparador se actualiza solo. Aquí no hay precios ni límites escritos a mano.
import { plans, getPlanPrice } from '../../lib/plans';
import { MODULOS, PROBLEMAS, TODAS } from '../funcionalidades-data';
import { CAPACIDAD, CRM_BASIC, LIMITES, SEGMENTACION, SOPORTE, IA_MODULOS, fmtNum } from '../planes-data';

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
  'agendamiento-online': 'reserva reservas agendar online web enlace link citas autoagenda instagram',
  confirmaciones: 'recordatorio recordatorios whatsapp correo email confirmar inasistencias',
  'autogestion-citas': 'reagendar cancelar confirmar paciente link',
  'sala-espera': 'llegada recepcion espera aviso',
  'consulta-guiada': 'consulta signos vitales diagnostico atencion',
  'ficha-clinica': 'historia clinica historial evoluciones diagnosticos pacientes',
  'imagenes-paciente': 'fotos radiografias imagenes almacenamiento gb espacio',
  consentimientos: 'firma consentimiento papel tableta celular',
  'firma-electronica': 'firma firmar certificado certificados receta digital qr',
  vademecum: 'receta recetas medicamentos remedios',
  documentos: 'plantillas informes certificados ordenes',
  telemedicina: 'video videollamada teleconsulta online remoto a distancia',
  'lista-espera': 'cancelaciones cupos espera',
  'citas-grupales': 'talleres grupos turnos primer profesional disponible',
  'ficha-dental': 'dental odontologia odontograma dientes dentista',
  'ficha-estetica': 'estetica facial rostro esquema',
  dicom: 'dicom radiografia escaner imagenologia visor',
  'portal-paciente': 'portal paciente documentos pagos',
  'agenda-medica': 'agenda calendario citas horarios turnos',
  recursos: 'box boxes salas equipos',
  inventario: 'stock insumos bodega bodegas productos lotes vencimientos',
  'pagos-gastos': 'gastos pagos finanzas egresos centros de costo cuentas por pagar contador',
  remuneraciones: 'sueldos honorarios liquidaciones profesionales bonos descuentos',
  'boletas-honorarios': 'boleta honorarios retencion sii liquidacion contador',
  'tratamientos-presupuestos': 'presupuesto presupuestos tratamientos catalogo precios etapas',
  laboratorios: 'examenes laboratorio resultados ordenes',
  convenios: 'empresas convenio tarifas',
  'equipos-medicos': 'equipos mantenciones mantencion',
  'eventos-adversos': 'incidentes seguridad del paciente acreditacion calidad',
  rem: 'rem minsal reporte regulatorio estadistica',
  'tareas-automaticas': 'automatizacion automatizaciones automatico reglas flujos',
  reportes: 'estadisticas informes metricas datos exportar historial',
  'chat-interno': 'chat mensajes equipo comunicacion',
  'alertas-internas': 'alertas avisos choques notificaciones',
  'vacaciones-equipo': 'vacaciones licencias ausencias permisos',
  'plantillas-correo': 'correo email plantillas logo',
  'flujo-caja': 'caja dinero finanzas ingresos proyeccion contador',
  sucursales: 'sedes sede sucursal multisede locales',
  facturadores: 'factura facturas facturacion electronica sii',
  recaudacion: 'caja cajas cobros pagos cierre arqueo turno',
  boletas: 'boleta sii cobro cobrar',
  'paneles-medida': 'dashboard paneles graficos indicadores',
  'conexion-apps': 'integraciones zapier apps conectar',
  campanas: 'campañas marketing publicidad origen',
  'panel-desempeno': 'dashboard indicadores kpi metricas metas',
  'email-marketing': 'correo mailing promociones marketing',
  encuestas: 'satisfaccion opinion nps',
  'redes-sociales': 'instagram facebook tiktok linkedin publicaciones redes',
  'landing-pages': 'landing formularios campañas leads',
  'lead-paciente': 'crm lead convertir paciente',
  'bandeja-omnicanal': 'whatsapp instagram facebook messenger correo bandeja mensajes crm',
  'chat-web': 'chat web sitio burbuja',
  pipeline: 'crm embudo ventas leads contactos',
  'historial-contacto': 'crm conversaciones mensajes',
  segmentacion: 'crm grupos filtros segmentos',
  seguimiento: 'crm tratamientos controles',
  'tareas-crm': 'crm recordatorios pendientes tareas',
  'pagos-online': 'webpay mercado pago link de pago pagos online tarjeta',
  'google-calendar': 'google calendar calendario sincronizar',
  imed: 'imed fonasa isapre bonos licencias medicas',
  recemed: 'recemed receta electronica',
  fhir: 'fhir hl7 interoperabilidad',
  'api-webhooks': 'api webhooks integraciones desarrolladores',
  'asistente-reserva': 'ia asistente reserva bot',
  'respuestas-sugeridas': 'ia respuestas sugeridas',
  'puntaje-leads': 'ia puntaje leads prioridad',
  'agente-crm': 'agente bot whatsapp laboratorio web asistente',
  'notas-ia': 'dictado voz transcripcion privada',
};
const SIN_CAPACIDAD = ['profesionales medicos doctores usuarios adicionales', 'usuarios apoyo recepcion administracion secretaria', 'sedes sucursales locales adicionales', 'boxes salas', 'pacientes fichas', 'archivos espacio gb almacenamiento'];
const ICONO_CAPACIDAD = ['Stethoscope', 'Users', 'Building2', 'DoorOpen', 'UserRound', 'HardDrive'];
const SIN_SOPORTE = ['soporte ayuda atencion whatsapp', 'onboarding capacitacion implementacion migracion puesta en marcha', 'prueba gratis gratuita trial', 'prueba plan superior'];
const ICONO_SOPORTE = ['LifeBuoy', 'GraduationCap', 'Gift', 'Gift'];
const MOD_CAPACIDAD = { id: 'capacidad', label: 'Límites y capacidad', corto: 'Capacidad' };
const MOD_SOPORTE = { id: 'soporte', label: 'Soporte y servicio', corto: 'Soporte' };
const MOD_IA = MODULOS.find((m) => m.nuevo) || { id: 'ia', label: 'Módulos de IA', corto: 'IA' };

const valoresTxt = (v) => v.filter((x) => typeof x === 'string').join(' ');
const iaValores = (m) => m.disponible.map((ok, i) => (ok ? `+${usd(m.precio)}/mes${i === 0 && m.prueba ? ' · prueba incluida' : ''}` : false));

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
    const extra = (m.incluye || []).map((id) => POR_ID[id]?.name).filter(Boolean);
    return {
      id: m.id, tipo: 'ia', nombre: f.name, desc: `${f.desc} Se contrata aparte, ${m.unidad}.${extra.length ? ` Incluye ${extra.join(' y ')}.` : ''}`, icon: f.icon, modulo: MOD_IA, valores: iaValores(m),
      buscar: norm(`${f.name} ${f.desc} ${extra.join(' ')} ia inteligencia artificial ${m.unidad} ${SINONIMOS[m.id] || ''}`),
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
// En "IA" van los módulos de pago y también la IA que ya viene en los planes
export const delGrupo = (id) => INDICE.filter((e) => (id === 'ia' ? e.tipo === 'ia' || e.modulo.id === 'ia' : e.tipo !== 'ia' && e.modulo.id === id));

export const SUGERENCIAS = ['WhatsApp', 'Honorarios', 'Boletas', 'Telemedicina', 'Odontograma', 'Arqueo', 'Sedes', 'IMED'];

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
  const p = CAPACIDAD.profesionales.incluidos[i], s = CAPACIDAD.sedes.incluidos[i], a = CAPACIDAD.apoyo[i];
  return [
    { icon: 'Stethoscope', texto: `${fmtNum(p)} profesionales` },
    { icon: 'Users', texto: a === Infinity ? 'Apoyo ilimitado' : `${fmtNum(a)} de apoyo` },
    { icon: 'Building2', texto: s === Infinity ? 'Sedes ilimitadas' : s === 1 ? '1 sede' : `${fmtNum(s)} sedes` },
    { icon: 'HardDrive', texto: CAPACIDAD.almacenamiento[i] },
  ];
}

// ── Recomendador ──────────────────────────────────────────────────────────────
// Lo que la persona quiere dejar de hacer a mano, agrupado por quién lo sufre. Cada necesidad pide funcionalidades.
// Regla: la funcionalidad cumple si el plan la trae MEJOR que la versión limitada de Basic (o, con pleno: true,
// en su versión más completa). crm: true = también se resuelve con el CRM completo para Basic.
export const ROLES = [
  { id: 'profesional', label: 'Profesionales', icon: 'Stethoscope' },
  { id: 'recepcion', label: 'Recepción', icon: 'Headset' },
  { id: 'contador', label: 'Contabilidad', icon: 'Calculator' },
  { id: 'dueno', label: 'Dueño o administración', icon: 'Briefcase' },
];
export const NECESIDADES = [
  { id: 'honorarios', rol: 'profesional', icon: 'Calculator', label: 'Que mis honorarios se calculen solos', ids: ['remuneraciones', 'boletas-honorarios'] },
  { id: 'firma', rol: 'profesional', icon: 'FileSignature', label: 'Firmar recetas y certificados sin papel', ids: ['firma-electronica', 'recemed'] },
  { id: 'vademecum', rol: 'profesional', icon: 'Pill', label: 'Recetar con vademécum', ids: ['vademecum'] },
  { id: 'telemedicina', rol: 'profesional', icon: 'Video', label: 'Atender por videollamada', ids: ['telemedicina'] },
  { id: 'imed', rol: 'profesional', icon: 'IdCard', label: 'Bonos y licencias con IMED', ids: ['imed'] },
  { id: 'whatsapp', rol: 'recepcion', icon: 'Inbox', label: 'WhatsApp e Instagram en una sola bandeja', ids: ['bandeja-omnicanal'], crm: true },
  { id: 'embudo', rol: 'recepcion', icon: 'Kanban', label: 'Seguir a todos los interesados, sin tope', ids: ['pipeline', 'historial-contacto'], crm: true },
  { id: 'inasistencias', rol: 'recepcion', icon: 'CalendarX2', label: 'Confirmar por WhatsApp y llenar cancelaciones', ids: ['confirmaciones', 'lista-espera'] },
  { id: 'reagendar', rol: 'recepcion', icon: 'CalendarClock', label: 'Que el paciente reagende solo', ids: ['autogestion-citas'] },
  { id: 'grupales', rol: 'recepcion', icon: 'UsersRound', label: 'Talleres o citas grupales', ids: ['citas-grupales'] },
  { id: 'costos', rol: 'contador', icon: 'PieChart', label: 'Centros de costo y cuentas por pagar', ids: ['pagos-gastos'] },
  { id: 'facturas', rol: 'contador', icon: 'CloudUpload', label: 'Facturas electrónicas y boletas sin tope', ids: ['facturadores', 'boletas'] },
  { id: 'exportar', rol: 'contador', icon: 'FileSpreadsheet', label: 'Exportar toda la información financiera', ids: ['flujo-caja', 'reportes'], pleno: true },
  { id: 'arqueo', rol: 'dueno', icon: 'Wallet', label: 'Arqueo de caja por turno, sin cuadrar a mano', ids: ['recaudacion', 'flujo-caja'] },
  { id: 'automatizar', rol: 'dueno', icon: 'Workflow', label: 'Crear mis propias automatizaciones', ids: ['tareas-automaticas'] },
  { id: 'marketing', rol: 'dueno', icon: 'Megaphone', label: 'Medir campañas, redes y landing pages', ids: ['campanas', 'redes-sociales', 'landing-pages'] },
  { id: 'lotes', rol: 'dueno', icon: 'Package', label: 'Inventario con lotes y vencimientos', ids: ['inventario'], pleno: true },
  { id: 'portal', rol: 'dueno', icon: 'LayoutDashboard', label: 'Portal para mis pacientes', ids: ['portal-paciente'] },
  { id: 'metas', rol: 'dueno', icon: 'Gauge', label: 'Paneles con metas e indicadores', ids: ['panel-desempeno', 'paneles-medida'] },
  { id: 'integrar', rol: 'dueno', icon: 'Code2', label: 'API, FHIR o reportes al Minsal', ids: ['api-webhooks', 'fhir', 'rem'] },
];
export const ESPECIALIDADES = [
  { id: 'general', label: 'Medicina', icon: 'Stethoscope', ids: [] },
  { id: 'dental', label: 'Odontología', icon: 'SmilePlus', ids: ['ficha-dental'] },
  { id: 'estetica', label: 'Estética', icon: 'Sparkles', ids: ['ficha-estetica'] },
  { id: 'terapias', label: 'Kinesiología, psicología o nutrición', icon: 'HeartPulse', ids: [] },
  { id: 'imagen', label: 'Imagenología', icon: 'ScanLine', ids: ['dicom'] },
];

// ¿El plan i trae esta funcionalidad como la necesita?
function cubre(id, i, pleno) {
  const v = SEGMENTACION[id];
  if (!v || !incluido(v[i])) return false;
  if (pleno) return v[i] === v[v.length - 1];
  return v[0] === true || v[0] === false || (i > 0 && v[i] !== v[0]);
}

// Lista de requisitos (sin repetir) a partir de lo que eligió la persona
function requisitos(necesidades, especialidades) {
  const reqs = [];
  for (const id of necesidades) {
    const n = NECESIDADES.find((x) => x.id === id);
    if (n) reqs.push({ id: n.id, nombre: n.label, crm: !!n.crm, cumple: (i) => n.ids.every((f) => cubre(f, i, n.pleno)) });
  }
  for (const id of especialidades) {
    for (const f of ESPECIALIDADES.find((x) => x.id === id)?.ids || []) {
      if (!reqs.some((r) => r.id === f)) reqs.push({ id: f, nombre: POR_ID[f].name, cumple: (i) => cubre(f, i) });
    }
  }
  return reqs;
}

const lista = (xs, max = 3) => {
  const n = xs.slice(0, max);
  const resto = xs.length - n.length;
  const txt = n.length > 1 ? `${n.slice(0, -1).join(', ')} y ${n[n.length - 1]}` : n[0] || '';
  return resto > 0 ? `${n.join(', ')} y ${resto} más` : txt;
};
const plural = (n, uno, varios) => `${fmtNum(n)} ${n === 1 ? uno : varios}`;
// Para usar un nombre a mitad de frase: "Ficha dental" → "ficha dental", pero "WhatsApp" o "API" quedan igual
const enFrase = (s) => (/^[A-ZÁÉÍÓÚÑ][^A-Z\s,]*(\s|,|$)/.test(s) ? s[0].toLowerCase() + s.slice(1) : s);
// Lo que más se nota al subir de plan va primero
const DESTACADAS = ['lista-espera', 'telemedicina', 'firma-electronica', 'facturadores', 'imed', 'ficha-dental', 'portal-paciente', 'paneles-medida', 'api-webhooks', 'fhir'];
const prioridad = (id) => { const k = DESTACADAS.indexOf(id); return k === -1 ? DESTACADAS.length : k; };

// Calcula, para cada plan, cuánto costaría y si alcanza; elige el más barato que cubre todo.
export function recomendar({ profesionales, apoyo, sedes, boxes, boletasAltas, especialidades = [], necesidades = [] }, ciclo = 'monthly') {
  const reqs = requisitos(necesidades, especialidades);
  const P = CAPACIDAD.profesionales;
  const porPlan = PLANES.map((plan, i) => {
    const incS = CAPACIDAD.sedes.incluidos[i], extS = CAPACIDAD.sedes.extra[i];
    const bloqueos = [];
    if (profesionales > P.max[i]) bloqueos.push(`llega hasta ${plural(P.max[i], 'profesional', 'profesionales')} y tienes ${fmtNum(profesionales)}`);
    if (apoyo > CAPACIDAD.apoyo[i]) bloqueos.push(`incluye ${plural(CAPACIDAD.apoyo[i], 'usuario de apoyo', 'usuarios de apoyo')} y necesitas ${fmtNum(apoyo)}`);
    if (sedes > incS && extS == null) bloqueos.push(`incluye ${plural(incS, 'sede', 'sedes')} y tienes ${fmtNum(sedes)}`);
    if (boxes > CAPACIDAD.boxes[i]) bloqueos.push(`llega hasta ${plural(CAPACIDAD.boxes[i], 'box', 'boxes')}`);
    if (boletasAltas && CAPACIDAD.boletas[i] !== Infinity) bloqueos.push(`incluye hasta ${fmtNum(CAPACIDAD.boletas[i])} boletas al mes`);
    const base = getPlanPrice(plan, ciclo);
    const pExtra = Math.max(0, profesionales - P.incluidos[i]);
    const sExtra = incS === Infinity || extS == null ? 0 : Math.max(0, sedes - incS);
    const costoP = pExtra * P.extra[i], costoS = sExtra * (extS || 0);
    let cubiertos = reqs.filter((r) => r.cumple(i)), faltan = reqs.filter((r) => !r.cumple(i));
    // Basic puede sumar el CRM completo si lo único que le falta es eso
    const conCrm = i === 0 && faltan.length > 0 && faltan.every((r) => r.crm);
    if (conCrm) { cubiertos = reqs; faltan = []; }
    const costoCrm = conCrm ? CRM_BASIC.precio : 0;
    return {
      plan, i, base, pExtra, costoP, sExtra, costoS, costoCrm, total: Math.round((base + costoP + costoS + costoCrm) * 10) / 10,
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
    else if (p.faltan.length) razones.push({ tipo: 'no', texto: `${p.plan.name} no incluye: ${lista(p.faltan.map((r) => enFrase(r.nombre)))}.` });
  }
  const masCaro = porPlan.find((x) => x.i < rec.i && x.valido && x.total > rec.total);
  if (masCaro) razones.push({ tipo: 'si', texto: `Con ${plural(profesionales, 'profesional', 'profesionales')}, ${rec.plan.name} te sale más barato que ${masCaro.plan.name} (${usd(masCaro.total)} con profesionales extra).` });
  if (rec.cubiertos.length) razones.push({ tipo: 'si', texto: `Resuelve: ${lista(rec.cubiertos.map((r) => enFrase(r.nombre)), 2)}.` });
  const incP = P.incluidos[rec.i];
  if (rec.pExtra) razones.push({ tipo: 'mas', texto: `Sumas ${plural(rec.pExtra, 'profesional extra', 'profesionales extra')} (+${usd(rec.costoP)}/mes).` });
  else razones.push({ tipo: 'si', texto: `Incluye ${fmtNum(incP)} profesionales: alcanza para tu equipo de ${fmtNum(profesionales)}.` });
  if (CAPACIDAD.apoyo[rec.i] === Infinity && apoyo > 0) razones.push({ tipo: 'si', texto: 'Recepción, administración y contabilidad entran sin costo extra.' });
  if (rec.sExtra) razones.push({ tipo: 'mas', texto: `Sumas ${plural(rec.sExtra, 'sede extra', 'sedes extra')} (+${usd(rec.costoS)}/mes).` });
  if (rec.costoCrm) razones.push({ tipo: 'mas', texto: `Sumas el CRM completo (+${usd(rec.costoCrm)}/mes) para tener WhatsApp en la bandeja.` });

  // Alternativa más económica: cubre la mayor parte y no tiene bloqueos de tamaño
  const alt = porPlan
    .filter((p) => p.i < rec.i && !p.bloqueos.length && p.cobertura >= 0.6 && p.total < rec.total)
    .sort((a, b) => b.cobertura - a.cobertura || a.total - b.total)[0] || null;

  // Qué ganarías subiendo un plan (para que la decisión sea informada, no para empujar)
  const sig = porPlan[rec.i + 1];
  const siguiente = sig && !sig.bloqueos.length ? {
    plan: sig.plan, dif: Math.round((sig.total - rec.total) * 10) / 10,
    nuevas: TODAS.filter((f) => SEGMENTACION[f.id] && !incluido(SEGMENTACION[f.id][rec.i]) && incluido(SEGMENTACION[f.id][sig.i]))
      .sort((a, b) => prioridad(a.id) - prioridad(b.id)).slice(0, 3).map((f) => enFrase(f.name)),
  } : null;

  // Módulos de IA opcionales, con su costo para el tamaño de este centro
  const quiere = new Set(['notas-ia', 'resumen-clinico']);
  if (necesidades.some((id) => ['whatsapp', 'embudo', 'inasistencias'].includes(id))) quiere.add('agente-crm');
  const ia = IA_MODULOS.filter((m) => quiere.has(m.id)).map((m) => {
    const veces = m.porProfesional ? profesionales : m.porSede ? sedes : 1;
    return { id: m.id, nombre: POR_ID[m.id]?.name || m.id, precio: m.disponible[rec.i] ? m.precio * veces : null, unidad: m.unidad, desde: PLANES[m.disponible.findIndex(Boolean)]?.name };
  });

  return { porPlan, rec, alt, razones, reqs, ia, siguiente };
}

// ── Cara a cara ───────────────────────────────────────────────────────────────
const txt = (v) => (v === true ? 'Incluido' : v === false ? 'No incluye' : v);

// Qué cambia al pasar del plan a al plan b (a más barato que b)
export function comparar(a, b, ciclo = 'monthly') {
  const [lo, hi] = a < b ? [a, b] : [b, a];
  const capacidad = LIMITES.map((fila, k) => [fila, k]).filter(([[, ...v]]) => v[lo] !== v[hi]).map(([[nombre, ...v], k]) => ({ nombre, de: txt(v[lo]), a: txt(v[hi]), icon: ICONO_CAPACIDAD[k] }));
  const suma = [], mejoras = [], comunes = [];
  for (const m of MODULOS) {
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
  return { lo, hi, capacidad, suma, mejoras, comunes, soporte, ia, dif, nuevas: suma.reduce((n, g) => n + g.items.length, 0) };
}
