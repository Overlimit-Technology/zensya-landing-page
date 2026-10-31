// Datos de ejemplo de la demo interactiva (todo inventado; nada se envía ni se guarda en ningún servidor).
// Las fechas se calculan alrededor de la semana actual para que la demo siempre se vea "en vivo".

export const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
export const parseIso = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
export const lunesDe = (d) => { const x = new Date(d); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); x.setHours(0, 0, 0, 0); return x; };

// Si hoy es domingo, la demo parte desde el lunes (la agenda es de lunes a sábado)
export function hoyDemo() {
  const h = new Date(); h.setHours(0, 0, 0, 0);
  if (h.getDay() === 0) h.setDate(h.getDate() + 1);
  return h;
}

export const ESTADOS_CITA = {
  SCHEDULED: { label: 'Agendada', tone: 'sky' },
  CONFIRMED: { label: 'Confirmada', tone: 'teal' },
  COMPLETED: { label: 'Completada', tone: 'emerald' },
  CANCELLED: { label: 'Cancelada', tone: 'slate' },
  NO_SHOW: { label: 'No asistió', tone: 'rose' },
};

export const MEDICOS = [
  { id: 'm1', nombre: 'Dra. Camila Rojas', esp: 'Medicina general', box: 'Box 1' },
  { id: 'm2', nombre: 'Dr. Matías Fuentes', esp: 'Cardiología', box: 'Box 2' },
  { id: 'm3', nombre: 'Dra. Valentina Soto', esp: 'Pediatría', box: 'Box 3' },
  { id: 'm4', nombre: 'Dr. Benjamín Muñoz', esp: 'Traumatología', box: 'Box 4' },
];

export const MOTIVOS = ['Control', 'Primera consulta', 'Resultados de exámenes', 'Chequeo preventivo', 'Control post operatorio', 'Receta'];
export const PREVISIONES = ['Fonasa', 'Isapre Colmena', 'Isapre Banmédica', 'Isapre Cruz Blanca', 'Particular'];
export const VALOR_CONSULTA = { m1: 32000, m2: 48000, m3: 36000, m4: 45000 };

export const PACIENTES_BASE = [
  ['Sofía González', 34, 'F', 'Fonasa', 'm1', 'Hipertensión controlada. Control cada 3 meses.'],
  ['Martín Muñoz', 8, 'M', 'Isapre Colmena', 'm3', 'Alergia a la penicilina.'],
  ['Emilia Rojas', 52, 'F', 'Fonasa', 'm2', 'Seguimiento de arritmia leve.'],
  ['Lucas Díaz', 41, 'M', 'Isapre Banmédica', 'm4', 'Post operatorio de rodilla izquierda.'],
  ['Agustina Pérez', 29, 'F', 'Particular', 'm1', 'Sin observaciones.'],
  ['Mateo Soto', 5, 'M', 'Fonasa', 'm3', 'Control de crecimiento al día.'],
  ['Josefa Contreras', 63, 'F', 'Isapre Cruz Blanca', 'm2', 'Diabetes tipo 2 en tratamiento.'],
  ['Diego Silva', 38, 'M', 'Fonasa', 'm4', 'Lumbalgia crónica.'],
  ['Catalina Martínez', 47, 'F', 'Isapre Colmena', 'm1', 'Solicitar exámenes de sangre.'],
  ['Felipe Sepúlveda', 71, 'M', 'Fonasa', 'm2', 'Hipertensión y colesterol alto.'],
  ['Trinidad Morales', 12, 'F', 'Isapre Banmédica', 'm3', 'Asma leve.'],
  ['Ignacio Fuentes', 55, 'M', 'Particular', 'm4', 'Tendinitis de hombro.'],
  ['Amanda Torres', 31, 'F', 'Fonasa', 'm1', 'Control anual al día.'],
  ['Cristóbal Araya', 44, 'M', 'Isapre Cruz Blanca', 'm2', 'Chequeo cardiovascular.'],
];

const ATENCIONES_TIPO = [
  ['Control', 'Paciente estable. Se mantiene el tratamiento actual y se indica control en 3 meses.'],
  ['Resultados de exámenes', 'Se revisan exámenes de laboratorio dentro de los rangos esperados. Se refuerzan hábitos saludables.'],
  ['Primera consulta', 'Anamnesis completa y examen físico. Se solicitan exámenes de apoyo y se agenda control.'],
  ['Chequeo preventivo', 'Sin hallazgos relevantes. Se actualizan antecedentes y vacunas.'],
];

const rutDe = (i) => { const n = 9000000 + i * 1837211; const s = String(n); return `${s.slice(0, s.length - 6)}.${s.slice(-6, -3)}.${s.slice(-3)}-${(i * 7 + 3) % 10}`; };

export function crearPacientes() {
  const hoy = hoyDemo();
  return PACIENTES_BASE.map(([nombre, edad, sexo, prev, medico, nota], i) => ({
    id: `p${i + 1}`, nombre, edad, sexo, prevision: prev, medicoId: medico, nota, rut: rutDe(i + 1),
    telefono: `+56 9 ${5000 + i * 137} ${1000 + i * 391}`.replace(/(\d{4}) (\d{4})$/, '$1 $2'),
    atenciones: Array.from({ length: 2 + (i % 3) }, (_, k) => {
      const [motivo, texto] = ATENCIONES_TIPO[(i + k) % ATENCIONES_TIPO.length];
      return { id: `a${i + 1}-${k}`, fecha: iso(addDays(hoy, -(18 + k * 47 + i * 3))), medicoId: medico, motivo, texto };
    }),
  }));
}

// Plantillas semanales de citas: [díaSemana 0=lun, hora, duración, pacienteIdx, médico, motivo, estado base]
const PLANTILLA = [
  [0, '09:00', 30, 0, 'm1', 0], [0, '10:00', 30, 4, 'm1', 3], [0, '09:30', 45, 2, 'm2', 0], [0, '11:00', 30, 5, 'm3', 0], [0, '15:00', 60, 3, 'm4', 4],
  [1, '08:30', 30, 8, 'm1', 2], [1, '10:30', 45, 6, 'm2', 0], [1, '12:00', 30, 10, 'm3', 0], [1, '16:00', 30, 7, 'm4', 0],
  [2, '09:00', 30, 12, 'm1', 3], [2, '11:30', 30, 9, 'm2', 0], [2, '14:00', 30, 1, 'm3', 0], [2, '15:30', 45, 11, 'm4', 0], [2, '10:00', 30, 0, 'm1', 0],
  [3, '08:00', 30, 13, 'm2', 3], [3, '09:30', 30, 4, 'm1', 1], [3, '13:00', 45, 2, 'm2', 0], [3, '14:30', 30, 5, 'm3', 0], [3, '17:00', 30, 3, 'm4', 0],
  [4, '09:00', 30, 8, 'm1', 0], [4, '10:00', 30, 10, 'm3', 0], [4, '11:00', 45, 6, 'm2', 0], [4, '16:30', 30, 7, 'm4', 0],
  [5, '09:00', 30, 12, 'm1', 3], [5, '10:30', 30, 1, 'm3', 0], [5, '12:00', 30, 11, 'm4', 0],
];

export function crearCitas() {
  const hoy = hoyDemo();
  const lunes = lunesDe(hoy);
  const out = [];
  let n = 0;
  for (const semana of [-1, 0, 1]) {
    for (const [dia, hora, dur, pi, med, mi] of PLANTILLA) {
      const fecha = addDays(lunes, semana * 7 + dia);
      const pasado = fecha < hoy;
      const k = n++;
      let estado = pasado ? (k % 9 === 4 ? 'NO_SHOW' : k % 11 === 6 ? 'CANCELLED' : 'COMPLETED') : (k % 3 === 0 ? 'CONFIRMED' : 'SCHEDULED');
      if (!pasado && iso(fecha) === iso(hoy) && hora < '11:00') estado = k % 2 ? 'COMPLETED' : 'CONFIRMED';
      out.push({ id: `c${k}`, pacienteId: `p${pi + 1}`, medicoId: med, fecha: iso(fecha), hora, dur, motivo: MOTIVOS[mi % MOTIVOS.length], estado });
    }
  }
  return out;
}

export const CANALES = { instagram: 'Instagram', whatsapp: 'WhatsApp', web: 'Sitio web', referido: 'Referido', telefono: 'Teléfono' };
export const PRIORIDADES = { alta: { label: 'Alta', color: '#ef4444' }, media: { label: 'Media', color: '#f59e0b' }, baja: { label: 'Baja', color: '#94a3b8' } };

export const COLUMNAS_CRM = [
  { id: 'nuevo', label: 'Nuevo', color: '#64748b' },
  { id: 'contactado', label: 'Contactado', color: '#0ea5e9' },
  { id: 'interesado', label: 'Interesado', color: '#8b5cf6' },
  { id: 'agendado', label: 'Cita agendada', color: '#19b3bc' },
  { id: 'paciente', label: 'Paciente', color: '#10b981' },
];

export function crearLeads() {
  const hoy = hoyDemo();
  const h = (n) => iso(addDays(hoy, -n));
  const L = (id, nombre, etapa, canal, prioridad, interes, presupuesto, dias, etiquetas, notas) => ({
    id, nombre, etapa, canal, prioridad, interes, presupuesto, ultimo: h(dias), etiquetas,
    historial: notas.map(([d, t]) => ({ fecha: h(d), texto: t })),
  });
  return [
    L('l1', 'Valeria Aguirre', 'nuevo', 'instagram', 'media', 'Evaluación kinésica', 45000, 0, ['Kinesiología'], [[0, 'Escribió por mensaje directo preguntando por horarios.']]),
    L('l2', 'Rodrigo Parra', 'nuevo', 'web', 'alta', 'Chequeo cardiovascular', 85000, 1, ['Cardiología'], [[1, 'Completó el formulario del sitio web.']]),
    L('l3', 'Daniela Vera', 'nuevo', 'whatsapp', 'baja', 'Control pediátrico', 36000, 2, ['Pediatría'], [[2, 'Consultó si atienden con Isapre.']]),
    L('l4', 'Pablo Herrera', 'contactado', 'whatsapp', 'alta', 'Consulta traumatología', 45000, 1, ['Traumatología'], [[3, 'Primer mensaje por WhatsApp.'], [1, 'Se le respondió con valores y horarios disponibles.']]),
    L('l5', 'Francisca Lagos', 'contactado', 'telefono', 'media', 'Control ginecológico', 52000, 2, ['Ginecología'], [[2, 'Llamó a recepción; quedó de confirmar disponibilidad.']]),
    L('l6', 'Jorge Palma', 'interesado', 'referido', 'alta', 'Cirugía de rodilla (evaluación)', 120000, 3, ['Traumatología', 'Referido'], [[6, 'Derivado por un paciente.'], [3, 'Pidió presupuesto de evaluación.']]),
    L('l7', 'Antonia Bravo', 'interesado', 'instagram', 'media', 'Dermatología estética', 70000, 4, ['Dermatología'], [[5, 'Comentó una publicación.'], [4, 'Pidió valores por mensaje directo.']]),
    L('l8', 'Sebastián Cortés', 'agendado', 'whatsapp', 'alta', 'Primera consulta medicina general', 32000, 1, ['Medicina general'], [[4, 'Pidió hora por WhatsApp.'], [1, 'Hora agendada con la Dra. Rojas.']]),
    L('l9', 'Camila Ibáñez', 'agendado', 'web', 'media', 'Control pediátrico', 36000, 2, ['Pediatría'], [[3, 'Reservó desde el sitio web.']]),
    L('l10', 'Tomás Navarro', 'paciente', 'referido', 'baja', 'Chequeo preventivo', 38000, 6, ['Medicina general'], [[10, 'Referido por un paciente.'], [6, 'Asistió a su primera consulta.']]),
    L('l11', 'Isidora Campos', 'paciente', 'instagram', 'media', 'Control cardiológico', 48000, 8, ['Cardiología'], [[12, 'Contacto por Instagram.'], [8, 'Se convirtió en paciente.']]),
  ];
}

// Etapas simplificadas de la cita clínica (el software completo tiene más campos por etapa)
export const ETAPAS_CONSULTA = [
  { id: 'recepcion', label: 'Recepción', caption: 'Identifica al paciente y registra por qué viene.' },
  { id: 'vitales', label: 'Signos vitales', caption: 'Registra las mediciones de la atención.' },
  { id: 'evaluacion', label: 'Evaluación', caption: 'Anota el examen físico y la evolución.' },
  { id: 'diagnostico', label: 'Diagnóstico', caption: 'Define el diagnóstico y las indicaciones.' },
  { id: 'cierre', label: 'Cierre y cobro', caption: 'Revisa el resumen y finaliza la atención.' },
];

export const SECCIONES_NO_DISPONIBLES = {
  seguimiento: { titulo: 'Seguimiento', texto: 'Da seguimiento a tratamientos, controles pendientes y pacientes que dejaron de venir, con recordatorios y estados por paciente.' },
  mensajeria: { titulo: 'Mensajería interna', texto: 'Chat entre recepción, médicos y administración para coordinar la atención sin salir del sistema.' },
  configuracion: { titulo: 'Configuración', texto: 'Horarios, boxes, servicios, valores, plantillas de fichas, usuarios y permisos de tu centro.' },
  clinica: { titulo: 'Mi Clínica', texto: 'Indicadores de toda la clínica: ocupación por profesional, ingresos, cobros y desempeño por sede.' },
};
