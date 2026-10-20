// Segmentación de las funcionalidades de Zensya por plan (página /planes).
// Estrategia: Basic = operar la consulta · Pro = crecer (más canales, automatización, CRM inicial) · Enterprise = red de clínicas.
// Crecimiento vertical: cada plan desbloquea módulos. Crecimiento horizontal: ampliaciones con precio unitario (usuarios, sedes, mensajes…).
// Los módulos de IA se contratan aparte. Precios en US$ por mes salvo que se indique. Todos los valores son editables aquí.
//
// Valores por plan [Basic, Pro, Enterprise]: true = incluido · false = no incluido · texto = incluido con límite.

// Capacidad de cada plan en números [Basic, Pro, Enterprise]. El comparador de planes calcula con esto
// (usuarios y sedes extra, pacientes, WhatsApp) y las filas de LIMITES se arman desde aquí: cambia solo estos valores.
// Infinity = ilimitado · extra null = no se pueden sumar más (hay que cambiar de plan)
export const CAPACIDAD = {
  usuarios: { incluidos: [5, 15, Infinity], extra: [2, 1.5, null] },
  sedes: { incluidos: [1, 3, Infinity], extra: [null, 15, null] },
  pacientes: [1000, Infinity, Infinity],
  whatsapp: [0, 500, 3000],
};

// Número con formato chileno: 1000 → "1.000" · 1.5 → "1,5"
export const fmtNum = (n) => {
  const [ent, dec] = String(Math.round(n * 100) / 100).split('.');
  return ent.replace(/\B(?=(\d{3})+(?!\d))/g, '.') + (dec ? `,${dec}` : '');
};
const ilimitado = (n) => n === Infinity;

// Límites y capacidad (lo que se amplía pagando más, sin cambiar de plan)
export const LIMITES = [
  ['Usuarios incluidos', ...CAPACIDAD.usuarios.incluidos.map((n, i) => (ilimitado(n) ? 'Ilimitados' : `${fmtNum(n)} · +$${fmtNum(CAPACIDAD.usuarios.extra[i])} c/u extra`))],
  ['Sedes', ...CAPACIDAD.sedes.incluidos.map((n, i) => (ilimitado(n) ? 'Ilimitadas' : CAPACIDAD.sedes.extra[i] == null ? fmtNum(n) : `Hasta ${fmtNum(n)} · +$${fmtNum(CAPACIDAD.sedes.extra[i])} c/u extra`))],
  ['Pacientes activos', ...CAPACIDAD.pacientes.map((n) => (ilimitado(n) ? 'Ilimitados' : `Hasta ${fmtNum(n)}`))],
  ['Mensajes de WhatsApp al mes', ...CAPACIDAD.whatsapp.map((n) => (n ? fmtNum(n) : false))],
  ['Almacenamiento de archivos', '5 GB', '50 GB', '500 GB'],
];

// Funcionalidades por módulo (ids de funcionalidades-data.js; el módulo de IA va aparte en IA_MODULOS)
export const SEGMENTACION = {
  // Gestión de Pacientes
  'agenda-medica': [true, true, true],
  'agendamiento-online': [true, true, true],
  'confirmaciones': ['Por email', 'Email y WhatsApp', 'Email y WhatsApp'],
  'ficha-clinica': [true, true, true],
  'vademecum': [true, true, true],
  'documentos': ['3 plantillas', 'Ilimitadas', 'Ilimitadas'],
  'consentimientos': [false, true, true],
  'firma-electronica': [false, true, true],
  'telemedicina': [false, true, true],
  'ficha-estetica': [false, true, true],
  'recursos': [false, true, true],
  // Gestión Clínica
  'pagos-gastos': [true, true, true],
  'inventario': [false, '1 bodega', 'Bodegas ilimitadas'],
  'laboratorios': [false, true, true],
  'convenios': [false, true, true],
  'remuneraciones': [false, false, true],
  'eventos-adversos': [false, false, true],
  'rips': [false, false, true],
  // Control de Operaciones
  'recaudacion': [true, true, true],
  'boletas': [true, true, true],
  'chat-interno': [true, true, true],
  'reportes': ['Básicos', 'Avanzados', 'Avanzados + exportación'],
  'facturadores': [false, true, true],
  'flujo-caja': [false, true, true],
  'tareas-automaticas': [false, 'Hasta 10 reglas', 'Ilimitadas'],
  'sucursales': [false, 'Hasta 3 sedes', 'Ilimitadas'],
  // Fidelización y Retención
  'encuestas': [false, true, true],
  'email-marketing': [false, '1.000 envíos/mes', '10.000 envíos/mes'],
  'campanas': [false, true, true],
  'panel-desempeno': [false, false, true],
  // CRM
  'historial-contacto': [false, true, true],
  'tareas-crm': [false, true, true],
  'seguimiento': [false, true, true],
  'pipeline': [false, false, true],
  'segmentacion': [false, false, true],
};

export const SOPORTE = [
  ['Soporte por WhatsApp (lun a vie, 8:00 a 20:00)', 'Incluido', 'Prioritario', 'Ejecutivo dedicado'],
  ['Onboarding', 'Guías y videos', 'Sesión de puesta en marcha', 'Personalizado + migración de datos'],
  ['API e integraciones a medida', false, false, true],
  ['SLA garantizado', false, false, '99,9%'],
  ['7 días gratis para cuentas nuevas', true, true, true],
  ['14 días de prueba al subir a este plan', false, true, true],
];

// Módulos de IA: se contratan aparte. disponible = [Basic, Pro, Enterprise]. Enterprise tiene 20% de descuento.
export const IA_MODULOS = [
  { id: 'notas-ia', precio: 19, unidad: 'por profesional', disponible: [true, true, true] },
  { id: 'resumen-clinico', precio: 12, unidad: 'por profesional', disponible: [true, true, true] },
  { id: 'reportes-ia', precio: 15, unidad: 'por centro', disponible: [false, true, true] },
  { id: 'contact-center', precio: 49, unidad: 'por centro · 1.000 conversaciones', disponible: [false, true, true] },
  { id: 'contralor', precio: 29, unidad: 'por centro', disponible: [false, false, true] },
];
export const IA_DESCUENTO_ENTERPRISE = 0.2;

// Ampliaciones (crecimiento horizontal, se suman a cualquier plan compatible)
export const AMPLIACIONES = [
  { icon: 'UserPlus', titulo: 'Usuario extra', precio: 'Desde $1,5', unidad: 'por usuario al mes', detalle: '$2 en Basic · $1,5 en Pro' },
  { icon: 'Building2', titulo: 'Sede extra', precio: '$15', unidad: 'por sede al mes', detalle: 'Disponible en Pro' },
  { icon: 'MessageCircle', titulo: 'Pack WhatsApp', precio: '$10', unidad: 'por 1.000 mensajes', detalle: 'Pro y Enterprise' },
  { icon: 'HardDrive', titulo: 'Almacenamiento', precio: '$5', unidad: 'por 50 GB al mes', detalle: 'Todos los planes' },
  { icon: 'DatabaseZap', titulo: 'Migración asistida', precio: '$99', unidad: 'pago único', detalle: 'Incluida en Enterprise' },
];
