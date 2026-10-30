// Preguntas frecuentes de Zensya (página /preguntas-frecuentes).
// Cada pregunta tiene un id que sirve de ancla: /preguntas-frecuentes#seguridad-datos
// Las 4 primeras (agenda, diferencias, soporte, seguridad) son las mismas de la Home.
// destacada: true = aparece en el Centro de ayuda (/ayuda). claves = palabras extra para su buscador (no se muestran). Una categoría con `enlace` muestra ese link bajo su título.
import { site } from '../lib/site';

export const FAQ_CATEGORIAS = [
  {
    id: 'agenda',
    titulo: 'Agenda y citas',
    preguntas: [
      {
        id: 'agenda-recordatorios',
        destacada: true,
        q: '¿Puedo gestionar la agenda y los recordatorios de citas?',
        a: <>Sí. Desde Zensya puedes crear, mover y cancelar citas en cualquier dispositivo, con la agenda de cada profesional en una vista diaria o semanal. Los recordatorios se envían solos por correo y WhatsApp antes de cada hora, y el paciente puede confirmar o avisar si no asistirá. Tu equipo deja de llamar uno por uno y los cupos que se liberan se pueden volver a ocupar.</>,
      },
      {
        id: 'reserva-online',
        q: '¿Mis pacientes pueden reservar hora en línea?',
        a: <>Sí. Cada centro tiene un enlace de reserva que puedes compartir en tu sitio web, Instagram o WhatsApp. El paciente ve solo los horarios disponibles, elige profesional y recibe la confirmación al instante. La cita aparece de inmediato en la agenda y, si lo activas, también en Google Calendar.</>,
      },
    ],
  },
  {
    id: 'pagos',
    titulo: 'Pagos',
    preguntas: [
      {
        id: 'medios-pago',
        claves: 'boleta boletas factura caja cobro tarjeta webpay link de pago',
        q: '¿Cómo cobro las consultas a mis pacientes?',
        a: <>Puedes registrar pagos en efectivo o transferencia, y cobrar con tarjeta o enviar links de pago gracias a las integraciones con Klap, Transbank (Webpay) y Mercado Pago. Cada pago queda asociado a la cita y a la ficha del paciente, y los ingresos se reflejan en el resumen y en los reportes del centro.</>,
      },
      {
        id: 'precio-planes',
        q: '¿Cuánto cuesta Zensya y cómo se cobra?',
        a: <>Hay tres planes mensuales: Basic (USD 59, con 7 profesionales), Pro (USD 149, con 15 profesionales) y Enterprise (desde USD 259, con 30 profesionales). Si eliges pago anual obtienes un 20% de descuento. Puedes ver el detalle de cada plan, calcular cuál te conviene y compararlos en <a href={site.rutas.precios}>Planes</a>.</>,
      },
    ],
  },
  {
    id: 'seguridad',
    titulo: 'Seguridad de datos',
    enlace: { href: site.rutas.seguridad, label: 'Cómo protegemos los datos de tu clínica' },
    preguntas: [
      {
        id: 'seguridad-datos',
        destacada: true,
        q: '¿Están seguros los datos de mis pacientes en una plataforma médica?',
        a: <>Sí. Toda la información se almacena en servidores con cifrado AES-256 y cumplimos con la Ley N° 19.628 sobre protección de la vida privada vigente en Chile. Además, hacemos respaldos automáticos para que no pierdas información ante cualquier imprevisto. Conoce todas las medidas en <a href={site.rutas.seguridad}>Seguridad</a>.</>,
      },
      {
        id: 'permisos',
        q: '¿Quién puede ver las fichas clínicas?',
        a: <>Solo las personas que tú autorices. Cada usuario tiene su propio acceso y un rol (por ejemplo, médico, recepción o administración) que define qué puede ver y editar. Así, recepción puede gestionar la agenda sin acceder al detalle clínico, y cada profesional ve solo lo que necesita. Más ejemplos en <a href={`${site.rutas.seguridad}#roles`}>Control de acceso por roles</a>.</>,
      },
    ],
  },
  {
    id: 'integraciones',
    titulo: 'Integraciones',
    preguntas: [
      {
        id: 'integraciones-disponibles',
        q: '¿Con qué herramientas se integra Zensya?',
        a: <>Zensya se conecta con las plataformas que ya usa tu centro: WhatsApp e Instagram para la mensajería, Google Calendar, Zoom, Google Meet y Microsoft Teams para la agenda y las teleconsultas, y Klap, Transbank y Mercado Pago para los pagos, entre otras. Revisa la lista completa en <a href="/integraciones">Integraciones</a>.</>,
      },
      {
        id: 'licencias-recetas',
        q: '¿Puedo emitir licencias médicas y recetas electrónicas?',
        a: <>Sí, a través de las integraciones con IMED, para licencias médicas electrónicas y bonos Fonasa e Isapre, y con Recemed, para recetas médicas electrónicas que llegan al paciente al instante. Todo queda registrado en la ficha del paciente.</>,
      },
    ],
  },
  {
    id: 'soporte',
    titulo: 'Soporte',
    preguntas: [
      {
        id: 'soporte-mantenimiento',
        destacada: true,
        q: '¿Qué tipo de soporte y mantenimiento ofrecen?',
        a: <>Te atendemos principalmente por WhatsApp, y también por correo y teléfono, en horario hábil: {site.soporte.horario}. El plan Enterprise incluye además una implementación dedicada. Las actualizaciones y el mantenimiento están incluidos en todos los planes, sin costo adicional. Si necesitas ayuda, entra al <a href="/ayuda">Centro de ayuda</a>.</>,
      },
      {
        id: 'implementacion',
        q: '¿Cuánto cuesta y cuánto demora empezar a usar Zensya?',
        a: <>No hay costo de instalación: creas tu cuenta y puedes empezar a agendar el mismo día. Nuestro equipo te ayuda a cargar tus profesionales y pacientes, y el plan Enterprise incluye una implementación dedicada para tu equipo.</>,
      },
    ],
  },
  {
    id: 'planes',
    titulo: 'Planes',
    preguntas: [
      {
        id: 'diferencias',
        q: '¿En qué se diferencia esta plataforma de otras?',
        a: <>Zensya está pensado para el sistema de salud chileno: trabaja con Fonasa e Isapres, usa el RUT para identificar a los pacientes y se integra con servicios locales como IMED, Recemed y Transbank. Además, no solo guarda información: se encarga de lo operativo (recordatorios, honorarios, boletas, arqueos de caja) y se adapta tanto a consultas pequeñas como a clínicas con varios profesionales.</>,
      },
      {
        id: 'prueba-gratis',
        destacada: true,
        q: '¿Puedo probar Zensya antes de pagar?',
        a: <>Sí. Si eres nuevo, tienes {site.prueba.nuevos} días gratis para probar Zensya, sin ingresar una tarjeta de crédito. Y si ya lo usas y quieres subir de plan, puedes probar el plan superior durante {site.prueba.cambioPlan} días antes de decidir.</>,
      },
      {
        id: 'cambiar-plan',
        destacada: true,
        q: '¿Puedo cambiar de plan o cancelar cuando quiera?',
        a: <>Sí. No hay contratos largos: puedes subir o bajar de plan a medida que tu centro crece, y cancelar cuando quieras desde tu cuenta.</>,
      },
    ],
  },
];
