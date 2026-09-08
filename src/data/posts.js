const ARTICLES = [
  {
    slug: "digitalizar-ficha-clinica",
    category: "Gestión Clínica",
    title: "5 Señales de Que Tu Clínica Necesita Digitalizar la Ficha Clínica",
    excerpt: "Si tu equipo aún busca papeles para revisar el historial de un paciente, esto te interesa.",
    date: "12 Ago 2026",
    author: "Equipo Zensya",
    content: [
      "Muchas clínicas siguen dependiendo de carpetas físicas o planillas sueltas para llevar el historial de sus pacientes. El problema aparece cuando dos especialistas necesitan revisar la misma ficha al mismo tiempo, o cuando un documento simplemente se traspapela.",
      "Digitalizar la ficha clínica no significa solo escanear papeles: significa tener un registro estructurado, buscable y compartido entre todos los departamentos de tu institución, con control de quién accede a qué información.",
      "Si notas que tu equipo repite exámenes porque no encuentra resultados anteriores, o que coordinar entre especialidades toma llamadas y correos innecesarios, probablemente sea momento de dar el salto.",
    ],
  },
  {
    slug: "reducir-inasistencias",
    category: "Agenda",
    title: "Cómo Reducir las Inasistencias a Citas Médicas en un 40%",
    excerpt: "Los recordatorios automáticos cambian por completo la tasa de asistencia de tus pacientes.",
    date: "3 Ago 2026",
    author: "Equipo Zensya",
    content: [
      "Las inasistencias no solo generan pérdidas económicas: también dejan espacios vacíos que otro paciente podría haber ocupado.",
      "Un recordatorio simple por WhatsApp o SMS, enviado 24 horas antes de la cita, reduce significativamente el ausentismo. La clave está en automatizarlo para que no dependa de que alguien del equipo se acuerde de enviarlo.",
      "Además, permitir que el paciente confirme o reagende con un clic reduce la fricción y mejora la experiencia general.",
    ],
  },
  {
    slug: "telemedicina-latam",
    category: "Telemedicina",
    title: "El Estado de la Telemedicina en Latinoamérica en 2026",
    excerpt: "Un panorama de adopción, regulación y oportunidades para clínicas pequeñas y medianas.",
    date: "22 Jul 2026",
    author: "Equipo Zensya",
    content: [
      "La adopción de telemedicina en la región ha crecido sostenidamente desde 2020, pero la regulación varía bastante entre países.",
      "Para clínicas pequeñas y medianas, ofrecer consultas remotas ya no es un diferenciador: se está convirtiendo en una expectativa básica de los pacientes.",
      "La clave está en integrar la telemedicina con el resto de la operación clínica, para que una consulta remota deje el mismo registro que una presencial.",
    ],
  },
  {
    slug: "seguridad-datos-salud",
    category: "Seguridad",
    title: "Qué Debes Exigirle a Cualquier Software de Gestión Clínica",
    excerpt: "Cifrado, respaldo y control de acceso: la checklist antes de elegir una plataforma.",
    date: "9 Jul 2026",
    author: "Equipo Zensya",
    content: [
      "Los datos de salud son información sensible por definición. Antes de elegir cualquier software, vale la pena preguntar cómo se almacenan y quién puede acceder a ellos.",
      "Como mínimo, busca cifrado de datos en tránsito y en reposo, respaldos automáticos periódicos, y un sistema de permisos por rol que evite que cualquier persona del equipo vea toda la información.",
      "Pregunta también qué pasa con tus datos si decides cambiar de proveedor: la portabilidad de la información es tan importante como su seguridad.",
    ],
  },
  {
    slug: "equipo-clinico-eficiente",
    category: "Equipos",
    title: "Cómo Organizar Turnos Sin Perder Horas en WhatsApp",
    excerpt: "Un panel centralizado evita los cruces de horario entre médicos y enfermería.",
    date: "28 Jun 2026",
    author: "Equipo Zensya",
    content: [
      "Coordinar turnos por grupos de WhatsApp funciona al principio, pero se vuelve inmanejable a medida que crece el equipo.",
      "Un panel centralizado donde cada persona vea su horario, pueda solicitar cambios y reciba notificaciones automáticas elimina la mayoría de los cruces de horario.",
      "Esto también facilita detectar rápidamente quién está disponible para cubrir una ausencia de último minuto.",
    ],
  },
  {
    slug: "facturacion-electronica",
    category: "Facturación",
    title: "Facturación Electrónica en Consultorios: Guía Rápida",
    excerpt: "Lo mínimo que necesitas saber para emitir boletas y facturas sin dolores de cabeza.",
    date: "14 Jun 2026",
    author: "Equipo Zensya",
    content: [
      "La facturación electrónica es obligatoria en la mayoría de los países de la región, pero muchos consultorios pequeños siguen gestionándola de forma manual.",
      "Integrar la facturación con tu sistema de citas evita el doble ingreso de datos y reduce errores al emitir boletas o facturas.",
      "Además, tener un historial centralizado de pagos facilita la conciliación contable a fin de mes.",
    ],
  },
];

const PHOTOS = [
  'photo-1576091160399-112ba8d25d1d',
  'photo-1576091160550-2173dba999ef',
  'photo-1521737711867-e3b97375f902',
  'photo-1522071820081-009f0129c71c',
  'photo-1559839734-2b71ea197ec2',
  'photo-1450101499163-c8848c66ca85',
];

export const POSTS = ARTICLES.map((post, index) => ({
  ...post,
  image: `https://images.unsplash.com/${PHOTOS[index]}?auto=format&fit=crop&w=1400&q=85`,
  imageAlt: ['Profesional de salud atendiendo a una paciente', 'Equipo médico revisando información clínica', 'Profesionales colaborando en una reunión', 'Equipo trabajando en una oficina', 'Profesional médica en su consulta', 'Equipo revisando documentos'][index],
  highlights: [
    'Centraliza la información que necesita tu equipo.',
    'Simplifica las tareas diarias de tu consultorio.',
    'Facilita la comunicación entre profesionales.',
    'Dedica más tiempo a la experiencia de tus pacientes.',
  ],
}));
