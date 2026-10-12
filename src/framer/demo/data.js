// Datos de ejemplo de la demo interactiva de Zensya (todo ficticio).
// Se generan con una semilla fija para que la demo se vea igual en cada visita;
// las citas se calculan alrededor de la semana actual para que siempre se vea "en vivo".

let seed = 7;
const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
const pick = (a) => a[Math.floor(rnd() * a.length)];
const int = (a, b) => a + Math.floor(rnd() * (b - a + 1));

export const AV = ['07', '08', '09', '12', '13', '14', '15', '16', '17', '18', '19', '20', '21', '22', '23', '24', '25', '26', '27', '28', '06', '11']
  .map((n) => `/framer-assets/${n}.png`);
export const ME = { name: 'Rodrigo Soto', role: 'Admin', avatar: '/framer-assets/10.png' };

const phone = () => `+56 9 ${int(4000, 9999)} ${int(1000, 9999)}`;
const rut = () => `${int(8, 24)}.${int(100, 999)}.${int(100, 999)}-${pick(['1', '2', '3', '4', '5', '6', '7', '8', '9', 'K'])}`;

export const ESPECIALIDADES = ['Medicina general', 'Pediatría', 'Cardiología', 'Dermatología', 'Traumatología', 'Ginecología', 'Oftalmología', 'Neurología'];

export const MEDICOS = [
  ['Dra. Camila Rojas', 'Medicina general'], ['Dr. Matías Fuentes', 'Cardiología'], ['Dra. Valentina Soto', 'Pediatría'],
  ['Dr. Benjamín Muñoz', 'Traumatología'], ['Dra. Isidora Contreras', 'Dermatología'], ['Dr. Tomás Araya', 'Neurología'],
  ['Dra. Antonia Silva', 'Ginecología'], ['Dr. Joaquín Morales', 'Oftalmología'], ['Dra. Florencia Díaz', 'Medicina general'],
  ['Dr. Vicente Espinoza', 'Cardiología'], ['Dra. Javiera Castillo', 'Pediatría'], ['Dr. Agustín Reyes', 'Traumatología'],
].map(([name, esp], i) => ({
  id: `m${i}`, name, esp, avatar: AV[(i * 5 + 2) % AV.length], phone: phone(),
  rating: (4.5 + rnd() * 0.5).toFixed(1), pacientes: int(60, 240), disponible: rnd() > 0.3,
  agenda: Array.from({ length: 6 }, () => int(20, 100)), // ocupación % lun-sáb
  box: `Box ${int(1, 14)}`,
}));

const NOMBRES = ['Sofía', 'Martín', 'Emilia', 'Lucas', 'Agustina', 'Mateo', 'Josefa', 'Diego', 'Catalina', 'Felipe', 'Trinidad', 'Ignacio',
  'Amanda', 'Cristóbal', 'Maite', 'Sebastián', 'Renata', 'Gabriel', 'Fernanda', 'Nicolás', 'Paz', 'Alonso', 'Constanza', 'Maximiliano', 'Rocío', 'Pablo'];
const APELLIDOS = ['González', 'Muñoz', 'Rojas', 'Díaz', 'Pérez', 'Soto', 'Contreras', 'Silva', 'Martínez', 'Sepúlveda', 'Morales', 'Rodríguez',
  'López', 'Fuentes', 'Hernández', 'Torres', 'Araya', 'Flores', 'Espinoza', 'Valenzuela', 'Castillo', 'Tapia', 'Reyes', 'Gutiérrez'];
const PREVISION = ['Fonasa', 'Fonasa', 'Fonasa', 'Isapre Colmena', 'Isapre Banmédica', 'Isapre Cruz Blanca', 'Isapre Consalud', 'Particular'];
export const ESTADOS_PACIENTE = ['Activo', 'En tratamiento', 'Alta'];
const NOTAS = ['Control en 3 meses.', 'Alergia a la penicilina.', 'Hipertensión controlada.', 'Solicitar exámenes de sangre.', 'Derivado desde urgencia.', 'Sin observaciones.'];

const hoy = new Date(); hoy.setHours(0, 0, 0, 0);
if (hoy.getDay() === 0) hoy.setDate(hoy.getDate() + 1); // la clínica no atiende domingo: la demo muestra el lunes
const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };

export const PACIENTES = Array.from({ length: 36 }, (_, i) => {
  const nombre = `${NOMBRES[i % NOMBRES.length]} ${APELLIDOS[(i * 7) % APELLIDOS.length]}`;
  const med = MEDICOS[i % MEDICOS.length];
  return {
    id: `p${i}`, name: nombre, avatar: AV[i % AV.length], rut: rut(), edad: int(4, 82), sexo: rnd() > 0.5 ? 'F' : 'M',
    phone: phone(), prevision: pick(PREVISION), medico: med.name, esp: med.esp,
    ultima: addDays(hoy, -int(1, 120)), estado: ESTADOS_PACIENTE[int(0, 2)], nota: pick(NOTAS),
  };
});

// Citas: semana actual y las dos siguientes (lunes a sábado, 08:00 a 18:00)
const iso = (x) => `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`;
export const lunesDe = (d) => { const x = new Date(d); const k = (x.getDay() + 6) % 7; x.setDate(x.getDate() - k); x.setHours(0, 0, 0, 0); return x; };
const MOTIVOS = ['Control', 'Primera consulta', 'Resultados de exámenes', 'Control post operatorio', 'Chequeo preventivo', 'Receta'];
let cid = 0;
export const CITAS = (() => {
  const out = []; const base = addDays(lunesDe(hoy), -7);
  for (let day = 0; day < 28; day++) {
    const d = addDays(base, day); if (d.getDay() === 0) continue;
    const n = d.getDay() === 6 ? int(2, 4) : int(5, 9); const usados = new Set();
    const horas = [];
    for (let k = 0; k < n; k++) { let h; do { h = int(8, 17); } while (usados.has(h)); usados.add(h); horas.push(h); }
    for (const h of horas) {
      const p = PACIENTES[int(0, PACIENTES.length - 1)]; const m = MEDICOS[int(0, MEDICOS.length - 1)];
      const pasada = d < hoy;
      out.push({
        id: `c${cid++}`, fecha: iso(d), hora: h, min: pick([0, 0, 30]), dur: !usados.has(h + 1) && h < 17 && rnd() > 0.6 ? 60 : 30,
        paciente: p.name, pacienteId: p.id, avatar: p.avatar, medico: m.name, esp: m.esp,
        tipo: rnd() > 0.75 ? 'Teleconsulta' : 'Presencial', motivo: pick(MOTIVOS),
        estado: pasada ? (rnd() > 0.1 ? 'Atendida' : 'Cancelada') : (rnd() > 0.35 ? 'Confirmada' : rnd() > 0.2 ? 'Pendiente' : 'Cancelada'),
      });
    }
  }
  return out;
})();

export const DEPARTAMENTOS = [
  ['Medicina general', 18], ['Pediatría', 12], ['Cardiología', 9], ['Traumatología', 11], ['Ginecología', 8], ['Oftalmología', 7], ['Dermatología', 6], ['Neurología', 5],
].map(([name, total], i) => ({
  id: `d${i}`, name, total,
  jefe: MEDICOS.find((m) => m.esp === name)?.name || MEDICOS[i].name,
  miembros: Array.from({ length: 7 }, (_, k) => {
    const doc = MEDICOS.filter((m) => m.esp === name)[k];
    return doc ? { name: doc.name, phone: doc.phone, avatar: doc.avatar, cargo: 'Médico' }
      : { name: `${NOMBRES[(i * 3 + k * 5) % NOMBRES.length]} ${APELLIDOS[(i * 5 + k * 3) % APELLIDOS.length]}`, phone: phone(), avatar: AV[(i * 4 + k * 3) % AV.length], cargo: pick(['Enfermera/o', 'TENS', 'Recepción', 'Médico']) };
  }),
}));

export const ROLES = ['Recepción', 'Enfermería', 'TENS', 'Administración', 'Contabilidad', 'Farmacia'];
export const EMPLEADOS = Array.from({ length: 18 }, (_, i) => ({
  id: `e${i}`, name: `${NOMBRES[(i * 5 + 3) % NOMBRES.length]} ${APELLIDOS[(i * 11 + 2) % APELLIDOS.length]}`,
  avatar: AV[(i * 3 + 1) % AV.length], rol: ROLES[i % ROLES.length], area: DEPARTAMENTOS[i % DEPARTAMENTOS.length].name,
  turno: pick(['Mañana', 'Tarde', 'Completo']), phone: phone(), ingreso: 2018 + int(0, 7), activo: rnd() > 0.15,
}));

export const MEDICAMENTOS = [
  ['Paracetamol 500 mg', 'Analgésico', 420, 150, 1990], ['Ibuprofeno 400 mg', 'Antiinflamatorio', 95, 120, 2490],
  ['Amoxicilina 500 mg', 'Antibiótico', 210, 100, 4990], ['Losartán 50 mg', 'Antihipertensivo', 60, 80, 3590],
  ['Metformina 850 mg', 'Antidiabético', 300, 120, 2990], ['Omeprazol 20 mg', 'Gastroprotector', 180, 100, 2190],
  ['Salbutamol inhalador', 'Broncodilatador', 34, 40, 5990], ['Atorvastatina 20 mg', 'Hipolipemiante', 140, 90, 6490],
  ['Loratadina 10 mg', 'Antialérgico', 260, 80, 1790], ['Clonazepam 0,5 mg', 'Ansiolítico', 22, 30, 3990],
  ['Suero fisiológico 500 ml', 'Insumo', 75, 60, 1290], ['Jeringa 5 ml', 'Insumo', 900, 300, 190],
].map(([name, cat, stock, min, precio], i) => ({
  id: `f${i}`, name, cat, stock, min, precio, vence: addDays(hoy, int(20, 540)), lote: `L${int(10000, 99999)}`,
}));

// Estadísticas del gráfico (pacientes atendidos vs hospitalizados) por período
export const SERIES = {
  semana: { labels: ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'], a: [62, 78, 71, 94, 88, 46, 18], b: [8, 11, 9, 14, 12, 6, 3] },
  mes: { labels: ['S1', 'S2', 'S3', 'S4', 'S5'], a: [310, 365, 342, 401, 288], b: [41, 52, 47, 58, 39] },
  anio: { labels: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'], a: [980, 870, 1120, 1240, 1310, 1190, 1280, 1350, 1220, 1400, 1330, 1240], b: [120, 98, 141, 150, 163, 149, 158, 171, 152, 180, 166, 155] },
};
export const KPIS = {
  semana: { medicos: 42, pacientes: 457, citas: 145, ingresos: 8450000, d: [4, 12, 9, 15] },
  mes: { medicos: 48, pacientes: 1240, citas: 612, ingresos: 38290000, d: [8, 30, 15, 22] },
  anio: { medicos: 52, pacientes: 9860, citas: 7230, ingresos: 412500000, d: [15, 41, 28, 34] },
};

export const NOTIFICACIONES = [
  { t: 'Nueva cita agendada por WhatsApp', s: 'Sofía González · mañana 10:30', hace: '2 min' },
  { t: 'Stock bajo: Salbutamol inhalador', s: 'Quedan 34 unidades', hace: '1 h' },
  { t: 'Licencia médica emitida (IMED)', s: 'Diego Pérez · 5 días', hace: '3 h' },
];

export const clp = (n) => '$' + Math.round(n).toLocaleString('es-CL');
export const HOY = hoy;
export { addDays };
