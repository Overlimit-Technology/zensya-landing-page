// Segmentación de las funcionalidades de Zensya por plan (página /planes). Fuente: documento de planes de octubre de 2026.
// Estrategia: Basic = ordenar la consulta · Pro = crecer y automatizar (WhatsApp, finanzas completas, telemedicina) · Enterprise = redes y centros grandes.
// Crecimiento vertical: cada plan desbloquea módulos. Crecimiento horizontal: ampliaciones con precio unitario (profesionales, sedes, CRM…).
// Los módulos de IA se contratan aparte. Precios en US$ por mes salvo que se indique. Todos los valores son editables aquí.
//
// Valores por plan [Basic, Pro, Enterprise]: true = incluido · false = no incluido · texto = incluido con límite.

// Capacidad de cada plan en números [Basic, Pro, Enterprise]. La calculadora de planes calcula con esto
// y las filas de LIMITES se arman desde aquí: cambia solo estos valores.
// Infinity = ilimitado · extra = precio por cada uno adicional (null = no se pueden sumar más) · max = tope total con extras
export const CAPACIDAD = {
  profesionales: { incluidos: [7, 15, 30], extra: [12, 8, 6], max: [20, Infinity, Infinity] },
  apoyo: [3, Infinity, Infinity],
  sedes: { incluidos: [1, 2, Infinity], extra: [null, 49, null] },
  boxes: [5, Infinity, Infinity],
  boletas: [150, Infinity, Infinity],
  almacenamiento: ['10 GB', '100 GB', '1 TB'],
};

// Ampliación que lleva el CRM de Basic al nivel de Pro (bandeja con WhatsApp y embudo completo)
export const CRM_BASIC = { precio: 49, ids: ['bandeja-omnicanal', 'pipeline', 'historial-contacto', 'tareas-crm'] };

// Número con formato chileno: 1000 → "1.000" · 1.5 → "1,5"
export const fmtNum = (n) => {
  const [ent, dec] = String(Math.round(n * 100) / 100).split('.');
  return ent.replace(/\B(?=(\d{3})+(?!\d))/g, '.') + (dec ? `,${dec}` : '');
};
const ilimitado = (n) => n === Infinity;
const P = CAPACIDAD.profesionales;

// Límites y capacidad (lo que se amplía pagando más, sin cambiar de plan)
export const LIMITES = [
  ['Profesionales incluidos', ...P.incluidos.map((n, i) => `${fmtNum(n)} · +$${fmtNum(P.extra[i])} c/u extra${ilimitado(P.max[i]) ? '' : ` (hasta ${fmtNum(P.max[i])})`}`)],
  ['Usuarios de apoyo', ...CAPACIDAD.apoyo.map((n) => (ilimitado(n) ? 'Ilimitados' : `${fmtNum(n)}`))],
  ['Sedes', ...CAPACIDAD.sedes.incluidos.map((n, i) => (ilimitado(n) ? 'Ilimitadas' : CAPACIDAD.sedes.extra[i] == null ? fmtNum(n) : `${fmtNum(n)} · +$${fmtNum(CAPACIDAD.sedes.extra[i])} c/u extra`))],
  ['Boxes', ...CAPACIDAD.boxes.map((n) => (ilimitado(n) ? 'Ilimitados' : `Hasta ${fmtNum(n)}`))],
  ['Pacientes', 'Ilimitados', 'Ilimitados', 'Ilimitados'],
  ['Almacenamiento de archivos', ...CAPACIDAD.almacenamiento],
];

// Funcionalidades por módulo (ids de funcionalidades-data.js; los módulos de IA de pago van aparte en IA_MODULOS)
export const SEGMENTACION = {
  // Gestión de Pacientes
  'agenda-medica': [true, true, true],
  'agendamiento-online': ['1 link con la marca Zensya', 'Sin marca, con botón para Instagram y WhatsApp', 'Sin marca, con botón para Instagram y WhatsApp'],
  'confirmaciones': ['Por correo', 'Correo y WhatsApp', 'Correo y WhatsApp'],
  'autogestion-citas': ['Confirmar y cancelar', 'Confirmar, cancelar y reagendar', 'Confirmar, cancelar y reagendar'],
  'sala-espera': [true, true, true],
  'consulta-guiada': [true, true, true],
  'ficha-clinica': [true, true, true],
  'imagenes-paciente': ['10 GB', '100 GB', '1 TB'],
  'vademecum': ['Recetas con plantilla', 'Con vademécum', 'Con vademécum'],
  'documentos': ['3 plantillas', 'Ilimitados', 'Ilimitados'],
  'consentimientos': ['En el box · 3 modelos', 'También desde el celular', 'También desde el celular'],
  'recursos': ['Hasta 5 boxes', 'Boxes ilimitados', 'Boxes ilimitados'],
  'firma-electronica': [false, true, true],
  'telemedicina': [false, true, true],
  'lista-espera': [false, true, true],
  'citas-grupales': [false, true, true],
  'ficha-dental': [false, true, true],
  'ficha-estetica': [false, true, true],
  'dicom': [false, true, true],
  'portal-paciente': [false, false, true],
  // Gestión Clínica
  'tratamientos-presupuestos': ['Catálogo con precios', 'Planes por etapas y presupuesto en PDF', 'Planes por etapas y presupuesto en PDF'],
  'pagos-gastos': ['Ingresos y egresos', 'Centros de costo y cuentas por pagar', 'Centros de costo y cuentas por pagar'],
  'remuneraciones': ['1 porcentaje fijo por profesional', 'Completas: descuentos, bonos y exportación', 'Completas: descuentos, bonos y exportación'],
  'boletas-honorarios': ['Registro de boletas', 'Liquidación automática con retención', 'Liquidación automática con retención'],
  'laboratorios': ['Orden de exámenes en PDF', 'Resultados dentro de la ficha', 'Resultados dentro de la ficha'],
  'inventario': ['1 bodega · 50 productos', '3 bodegas · 500 productos', 'Ilimitado, con lotes y vencimientos'],
  'convenios': [false, true, true],
  'equipos-medicos': [false, true, true],
  'eventos-adversos': [false, false, true],
  'rem': [false, false, true],
  // Control de Operaciones
  'recaudacion': ['Caja diaria con cierre', 'Caja por usuario y turno, con arqueo guiado', 'Caja por usuario y turno, con arqueo guiado'],
  'boletas': ['Hasta 150 al mes', 'Sin tope', 'Sin tope'],
  'flujo-caja': ['Saldo del día y del mes', 'Proyección a 30 días y gráficos', 'Proyección, comparación entre periodos y exportación'],
  'chat-interno': [true, true, true],
  'alertas-internas': [true, true, true],
  'vacaciones-equipo': [true, true, true],
  'reportes': ['3 meses de historial', '12 meses de historial', 'Historial completo'],
  'tareas-automaticas': ['2 listas: recordatorio y confirmación', '10 propias', 'Ilimitadas'],
  'plantillas-correo': ['Con tu logo', 'Editables', 'Editables'],
  'facturadores': [false, true, true],
  'sucursales': ['1 sede', '2 sedes · +$49 c/u extra', 'Ilimitadas'],
  'panel-desempeno': [false, false, true],
  'paneles-medida': [false, false, true],
  'conexion-apps': [false, false, true],
  // Fidelización y Retención
  'campanas': ['Origen de cada paciente', 'Medición por campaña', 'Medición por campaña'],
  'email-marketing': ['200 correos al mes', '1.000 correos al mes', '10.000 correos al mes'],
  'encuestas': ['Encuesta NPS', 'Resultados por profesional', 'Resultados por profesional'],
  'redes-sociales': [false, true, true],
  'landing-pages': [false, true, true],
  // CRM
  'lead-paciente': [true, true, true],
  'bandeja-omnicanal': ['Messenger', 'WhatsApp, Instagram, Facebook, correo y chat web', 'WhatsApp, Instagram, Facebook, correo y chat web'],
  'chat-web': ['Con la marca Zensya', 'Sin marca', 'Sin marca'],
  'pipeline': ['Hasta 100 contactos', 'Completo', 'Completo'],
  'historial-contacto': ['Últimos 90 días', 'Completo', 'Completo'],
  'tareas-crm': ['Hasta 50 tareas', 'Ilimitadas', 'Ilimitadas'],
  'seguimiento': ['Alerta de controles vencidos', 'Seguimiento automático', 'Seguimiento automático'],
  'segmentacion': ['Filtros simples', 'Filtros simples', 'Segmentos que se actualizan solos'],
  // Conectividad
  'pagos-online': ['1 medio de pago', 'Todos los medios de pago', 'Todos los medios de pago'],
  'google-calendar': ['De Zensya a Google', 'En ambos sentidos', 'En ambos sentidos'],
  'imed': [false, true, true],
  'recemed': [false, true, true],
  'fhir': [false, false, true],
  'api-webhooks': [false, false, true],
  // IA incluida en los planes (Basic la trae de prueba)
  'asistente-reserva': ['30 conversaciones al mes', true, true],
  'respuestas-sugeridas': ['50 al mes', true, true],
  'puntaje-leads': [false, true, true],
};

export const SOPORTE = [
  ['Soporte por WhatsApp y correo (lun a vie, 8:00 a 20:00)', true, true, true],
  ['Puesta en marcha', 'Guías y videos', 'Guías y videos', 'Implementación dedicada'],
  ['7 días gratis para cuentas nuevas', true, true, true],
  ['14 días de prueba al subir a este plan', false, true, true],
];

// Módulos de IA: se contratan aparte. disponible = [Basic, Pro, Enterprise] · prueba = lo que Basic trae gratis para probar.
// incluye = funcionalidades que vienen con el módulo.
export const IA_MODULOS = [
  { id: 'notas-ia', precio: 15, unidad: 'por profesional', porProfesional: true, disponible: [true, true, true], prueba: '10 dictados al mes en Basic', incluye: ['transcripcion-privada'] },
  { id: 'resumen-clinico', precio: 9, unidad: 'por profesional', porProfesional: true, disponible: [true, true, true], prueba: '5 resúmenes al mes en Basic' },
  { id: 'agente-crm', precio: 49, unidad: 'por centro', disponible: [false, true, true], incluye: ['laboratorio-agente', 'asistente-web'] },
  { id: 'contact-center', precio: 99, unidad: 'por sede', porSede: true, disponible: [false, true, true] },
  { id: 'reportes-ia', precio: 15, unidad: 'por centro', disponible: [false, true, true] },
  { id: 'contralor', precio: 29, unidad: 'por centro', disponible: [false, false, true] },
];

// Ampliaciones (crecimiento horizontal, se suman al plan sin cambiarlo)
export const AMPLIACIONES = [
  { icon: 'UserPlus', titulo: 'Profesional extra', precio: 'Desde $6', unidad: 'por profesional al mes', detalle: `$${P.extra[0]} en Basic (hasta ${P.max[0]}) · $${P.extra[1]} en Pro · $${P.extra[2]} en Enterprise` },
  { icon: 'Building2', titulo: 'Sede extra', precio: `$${CAPACIDAD.sedes.extra[1]}`, unidad: 'por sede al mes', detalle: 'En Pro. Enterprise trae sedes ilimitadas' },
  { icon: 'Inbox', titulo: 'CRM completo para Basic', precio: `$${CRM_BASIC.precio}`, unidad: 'al mes', detalle: 'Bandeja con WhatsApp y embudo al nivel de Pro' },
  { icon: 'MessageCircle', titulo: 'Mensajes de WhatsApp', precio: 'Saldo prepago', unidad: 'pagas solo lo que envías', detalle: 'Disponible en todos los planes' },
];
