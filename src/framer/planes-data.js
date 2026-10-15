// Segmentación de las funcionalidades de Zensya por plan (página /planes).
// Estrategia: Basic = operar la consulta · Pro = crecer (más canales, automatización, CRM inicial) · Enterprise = red de clínicas.
// Crecimiento vertical: cada plan desbloquea módulos. Crecimiento horizontal: ampliaciones con precio unitario (usuarios, sedes, mensajes…).
// Los módulos de IA se contratan aparte. Precios en US$ por mes salvo que se indique. Todos los valores son editables aquí.
//
// Valores por plan [Basic, Pro, Enterprise]: true = incluido · false = no incluido · texto = incluido con límite.

// Límites y capacidad (lo que se amplía pagando más, sin cambiar de plan)
export const LIMITES = [
  ['Usuarios incluidos', '5 · +$2 c/u extra', '15 · +$1,5 c/u extra', 'Ilimitados'],
  ['Sedes', '1', 'Hasta 3 · +$15 c/u extra', 'Ilimitadas'],
  ['Pacientes activos', 'Hasta 1.000', 'Ilimitados', 'Ilimitados'],
  ['Mensajes de WhatsApp al mes', false, '500', '3.000'],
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
  ['Soporte', 'Por email', 'Prioritario 24/7', 'Ejecutivo dedicado'],
  ['Onboarding', 'Guías y videos', 'Sesión de puesta en marcha', 'Personalizado + migración de datos'],
  ['API e integraciones a medida', false, false, true],
  ['SLA garantizado', false, false, '99,9%'],
  ['14 días de prueba gratuita', true, true, true],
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
