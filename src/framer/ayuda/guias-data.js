// Guías paso a paso del Centro de ayuda (/ayuda y /ayuda/guias/<slug>).
// Para agregar una guía: copia un objeto de GUIAS, cambia el slug (será la URL) y escribe los pasos.
// Aparece sola en /ayuda, en el buscador, en su categoría y en el sitemap.
//
// [COMPLETAR] Los nombres de menús y botones son de ejemplo: revísalos contra la plataforma antes de publicar.
// Este archivo no importa nada del resto del sitio a propósito: vite.config.js lo lee para armar el sitemap.

// Categorías del Centro de ayuda. faqs = ids de preguntas de src/framer/faq-data.jsx (no se copian, se referencian).
export const CATEGORIAS_AYUDA = [
  { id: 'primeros-pasos', titulo: 'Primeros pasos', icon: 'Rocket', desc: 'Crea tu cuenta, suma a tu equipo y deja lista tu clínica para atender.', faqs: ['implementacion', 'prueba-gratis', 'diferencias'] },
  { id: 'agenda', titulo: 'Agenda y citas', icon: 'CalendarDays', desc: 'Citas, reservas en línea, recordatorios y confirmaciones.', faqs: ['agenda-recordatorios', 'reserva-online'] },
  { id: 'pagos', titulo: 'Pagos', icon: 'CreditCard', desc: 'Cobros a pacientes, medios de pago y boletas.', faqs: ['medios-pago'] },
  { id: 'fichas', titulo: 'Fichas clínicas', icon: 'FileHeart', desc: 'Ficha clínica, permisos por rol, recetas y licencias.', faqs: ['permisos', 'seguridad-datos', 'licencias-recetas'] },
  { id: 'integraciones', titulo: 'Integraciones', icon: 'Plug', desc: 'IMED, Recemed, Google Calendar, WhatsApp y medios de pago.', faqs: ['integraciones-disponibles', 'licencias-recetas'] },
  { id: 'cuenta', titulo: 'Cuenta y facturación', icon: 'ReceiptText', desc: 'Tu plan, cambios de plan, facturación y soporte.', faqs: ['precio-planes', 'cambiar-plan', 'soporte-mantenimiento'] },
];

export const GUIAS = [
  {
    slug: 'crear-tu-primera-cita',
    titulo: 'Cómo crear tu primera cita',
    categoria: 'agenda',
    resumen: 'Agenda una hora para un paciente nuevo o existente en menos de un minuto.',
    duracion: '2 min',
    plan: 'Todos los planes',
    claves: 'agendar hora reservar turno paciente nuevo calendario',
    pasos: [
      { titulo: 'Abre la agenda', texto: 'En el menú lateral entra a Agenda. Verás los horarios del día de cada profesional.' },
      { titulo: 'Elige profesional y horario', texto: 'Selecciona el profesional arriba y haz clic en un bloque libre. Puedes cambiar a la vista semanal si buscas otro día.' },
      { titulo: 'Busca o crea al paciente', texto: 'Escribe el nombre o el RUT. Si el paciente es nuevo, presiona Crear paciente y completa sus datos de contacto.' },
      { titulo: 'Define el tipo de atención', texto: 'Elige la prestación y la duración. Si tienes varias sedes o boxes, selecciona dónde será la atención.' },
      { titulo: 'Guarda la cita', texto: 'Presiona Guardar. La cita aparece en la agenda y el paciente recibe la confirmación por correo (y por WhatsApp si lo tienes activado).' },
    ],
    consejos: ['Para mover una cita, arrástrala a otro horario: el paciente recibe el aviso del cambio.'],
  },
  {
    slug: 'conectar-google-calendar',
    titulo: 'Cómo conectar Google Calendar',
    categoria: 'integraciones',
    resumen: 'Sincroniza la agenda de cada profesional con su Google Calendar para ver sus citas en el celular.',
    duracion: '3 min',
    plan: 'Todos los planes',
    claves: 'google calendar sincronizar calendario gmail celular integracion',
    pasos: [
      { titulo: 'Entra a tus integraciones', texto: 'Ve a Configuración → Integraciones y busca Google Calendar.' },
      { titulo: 'Inicia sesión con Google', texto: 'Presiona Conectar e ingresa con la cuenta de Google del profesional. Acepta los permisos para que Zensya pueda crear eventos en su calendario.' },
      { titulo: 'Elige el calendario', texto: 'Selecciona en qué calendario se publicarán las citas. Te recomendamos uno exclusivo para la consulta.' },
      { titulo: 'Revisa la sincronización', texto: 'Crea una cita de prueba en Zensya y verifica que aparezca en Google Calendar en pocos segundos.' },
    ],
    consejos: ['Cada profesional conecta su propia cuenta: así nadie ve el calendario personal de otro.', 'Si desconectas Google Calendar, las citas siguen intactas en Zensya.'],
  },
  {
    slug: 'recordatorios-por-whatsapp',
    titulo: 'Cómo configurar los recordatorios por WhatsApp',
    categoria: 'agenda',
    resumen: 'Envía recordatorios automáticos y deja que tus pacientes confirmen o cancelen con un mensaje.',
    duracion: '5 min',
    plan: 'Desde el plan Pro',
    claves: 'recordatorio whatsapp confirmar confirmacion inasistencias mensaje automatico',
    pasos: [
      { titulo: 'Conecta el WhatsApp de tu clínica', texto: 'En Configuración → Integraciones conecta el número de WhatsApp de la clínica. La conexión se hace a través de Meta y solo se configura una vez.' },
      { titulo: 'Activa los recordatorios', texto: 'Ve a Configuración → Recordatorios y activa el canal WhatsApp. Los recordatorios por correo siguen funcionando en paralelo.' },
      { titulo: 'Elige cuándo se envían', texto: 'Define la anticipación, por ejemplo 24 horas antes de la cita. Puedes agregar un segundo recordatorio el mismo día.' },
      { titulo: 'Personaliza el mensaje', texto: 'Edita el texto y usa los campos automáticos (nombre del paciente, fecha, hora, profesional y dirección).' },
      { titulo: 'Haz una prueba', texto: 'Envía el mensaje de prueba a tu propio número. Cuando el paciente confirma o cancela, la cita cambia de estado sola en la agenda.' },
    ],
    consejos: ['Cada plan incluye una cantidad de mensajes al mes; revisa tu saldo en Configuración → WhatsApp.'],
  },
  {
    slug: 'sumar-a-tu-equipo',
    titulo: 'Cómo sumar a tu equipo y asignar roles',
    categoria: 'primeros-pasos',
    resumen: 'Crea los usuarios de tus profesionales y de recepción, cada uno con los permisos que necesita.',
    duracion: '3 min',
    plan: 'Todos los planes',
    claves: 'usuario usuarios equipo invitar rol roles permisos recepcion medico administrador contraseña',
    pasos: [
      { titulo: 'Abre la gestión de usuarios', texto: 'Con tu cuenta de administrador entra a Configuración → Usuarios y presiona Nuevo usuario.' },
      { titulo: 'Completa sus datos', texto: 'Ingresa nombre, correo, RUT y teléfono. El correo será su usuario para ingresar.' },
      { titulo: 'Asigna el rol', texto: 'Elige el rol: profesional (médico), recepción o administración. El rol define qué puede ver y editar, por ejemplo, recepción gestiona la agenda sin ver el detalle clínico.' },
      { titulo: 'Envía el acceso', texto: 'Al guardar, la persona recibe un correo de bienvenida con una contraseña temporal que debe cambiar al primer ingreso.' },
    ],
    consejos: ['Cuando alguien deje tu equipo, desactiva su usuario el mismo día.', 'Asigna a cada persona solo el rol que necesita para su trabajo.'],
  },
];

export const guiaPorSlug = (slug) => GUIAS.find((g) => g.slug === slug);
export const categoriaPorId = (id) => CATEGORIAS_AYUDA.find((c) => c.id === id);
