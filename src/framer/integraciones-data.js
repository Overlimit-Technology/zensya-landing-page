// Catálogo de integraciones de Zensya (página /integraciones).
// logo: versión a color para tema claro · logoDark: versión a color para tema oscuro (si cambia)
// mono: versión blanca que se muestra en tema oscuro hasta pasar el cursor.
// wide: logotipos horizontales (marca + nombre).

export const CATEGORIAS = [
  { id: 'salud', label: 'Salud en Chile' },
  { id: 'mensajeria', label: 'Mensajería y redes' },
  { id: 'pagos', label: 'Pagos' },
  { id: 'agenda', label: 'Agenda y telemedicina' },
  { id: 'productividad', label: 'Productividad' },
  { id: 'datos', label: 'Datos y marketing' },
  { id: 'infra', label: 'Infraestructura y API' },
];

export const INTEGRACIONES = [
  // Salud en Chile
  { name: 'IMED', cat: 'salud', logo: 'logo-imed.svg', logoDark: 'logo-imed-dark.svg', mono: 'logo-imed-mono.svg', wide: true,
    desc: 'Licencias médicas electrónicas y venta de bonos Fonasa e Isapre en línea.' },
  { name: 'Recemed', cat: 'salud', logo: 'logo-recemed.svg', mono: 'logo-recemed-mono.svg', wide: true,
    desc: 'Recetas médicas electrónicas que llegan al paciente al instante.' },
  { name: 'Totalpack', cat: 'salud', logo: 'logo-totalpack.png', logoDark: 'logo-totalpack-dark.png', mono: 'logo-totalpack-mono.png', wide: true,
    desc: 'Tótems y gestión de filas para ordenar la atención en recepción.' },

  // Mensajería y redes
  { name: 'WhatsApp', cat: 'mensajeria', logo: 'logo-whatsapp.svg', mono: 'logo-whatsapp-mono.svg',
    desc: 'Confirmaciones, recordatorios de citas y atención por chat.' },
  { name: 'Messenger', cat: 'mensajeria', logo: 'logo-messenger.svg', mono: 'logo-messenger-mono.svg',
    desc: 'Responde los mensajes de Facebook desde la misma bandeja.' },
  { name: 'Instagram', cat: 'mensajeria', logo: 'logo-instagram.svg', mono: 'logo-instagram-mono.svg',
    desc: 'Mensajes directos y reservas desde tu perfil.' },
  { name: 'TikTok', cat: 'mensajeria', logo: 'logo-tiktok.svg', logoDark: 'logo-tiktok-dark.svg', mono: 'logo-tiktok-mono.svg',
    desc: 'Recibe a los pacientes que llegan desde tus videos y campañas.' },
  { name: 'Telegram', cat: 'mensajeria', logo: 'logo-telegram.svg', mono: 'logo-telegram-mono.svg',
    desc: 'Notificaciones y recordatorios automáticos por bot.' },
  { name: 'Meta', cat: 'mensajeria', logo: 'logo-meta.svg', mono: 'logo-meta-mono.svg',
    desc: 'Campañas de Facebook e Instagram conectadas a tu agenda.' },
  { name: 'Twilio', cat: 'mensajeria', logo: 'logo-twilio.svg', mono: 'logo-twilio-mono.svg',
    desc: 'SMS y llamadas automáticas para confirmar horas.' },

  // Pagos
  { name: 'Klap', cat: 'pagos', logo: 'logo-klap.png', logoDark: 'logo-klap-dark.png', mono: 'logo-klap-mono.png', wide: true,
    desc: 'Cobros con tarjeta y links de pago desde la ficha del paciente.' },
  { name: 'Transbank', cat: 'pagos', logo: 'logo-transbank.svg', logoDark: 'logo-transbank-dark.svg', mono: 'logo-transbank-mono.svg', wide: true,
    desc: 'Webpay y POS para pagos en línea y presenciales.' },
  { name: 'Mercado Pago', cat: 'pagos', logo: 'logo-mercadopago.svg', mono: 'logo-mercadopago-mono.svg',
    desc: 'Links de pago, QR y cobros en cuotas.' },
  { name: 'Stripe', cat: 'pagos', logo: 'logo-stripe.svg', mono: 'logo-stripe-mono.svg',
    desc: 'Pagos internacionales y planes de suscripción.' },

  // Agenda y telemedicina
  { name: 'Google Calendar', cat: 'agenda', logo: 'logo-google-calendar.svg', mono: 'logo-google-calendar-mono.svg',
    desc: 'Sincroniza la agenda de cada profesional en ambos sentidos.' },
  { name: 'Zoom', cat: 'agenda', logo: 'logo-zoom.svg', mono: 'logo-zoom-mono.svg',
    desc: 'Teleconsultas con enlace generado automáticamente en cada cita.' },
  { name: 'Google Meet', cat: 'agenda', logo: 'logo-google-meet.svg', mono: 'logo-google-meet-mono.svg',
    desc: 'Videollamadas para controles y consultas a distancia.' },
  { name: 'Microsoft Teams', cat: 'agenda', logo: 'logo-teams.svg', mono: 'logo-teams-mono.svg',
    desc: 'Reuniones clínicas y teleconsultas con tu cuenta de Microsoft.' },

  // Productividad
  { name: 'Gmail', cat: 'productividad', logo: 'logo-gmail.svg', mono: 'logo-gmail-mono.svg',
    desc: 'Envía comprobantes, órdenes y resultados por correo.' },
  { name: 'Google Drive', cat: 'productividad', logo: 'logo-google-drive.svg', mono: 'logo-google-drive-mono.svg',
    desc: 'Respaldo de documentos, exámenes e imágenes.' },
  { name: 'Notion', cat: 'productividad', logo: 'logo-notion.svg', mono: 'logo-notion-mono.svg',
    desc: 'Protocolos y manuales del equipo en un solo lugar.' },
  { name: 'Slack', cat: 'productividad', logo: 'logo-slack.svg', mono: 'logo-slack-mono.svg',
    desc: 'Avisos al equipo cuando cambia la agenda.' },
  { name: 'Dropbox', cat: 'productividad', logo: 'logo-dropbox.svg', mono: 'logo-dropbox-mono.svg',
    desc: 'Archivos compartidos con respaldo en la nube.' },

  // Datos y marketing
  { name: 'Power BI', cat: 'datos', logo: 'logo-power-bi.svg', mono: 'logo-power-bi-mono.svg',
    desc: 'Reportes de ingresos, ocupación y productividad.' },
  { name: 'Google Analytics', cat: 'datos', logo: 'logo-google-analytics.svg', mono: 'logo-google-analytics-mono.svg',
    desc: 'Mide cuántos pacientes llegan desde tu sitio web.' },
  { name: 'HubSpot', cat: 'datos', logo: 'logo-hubspot.svg', mono: 'logo-hubspot-mono.svg',
    desc: 'CRM y campañas para fidelizar pacientes.' },
  { name: 'Google Maps', cat: 'datos', logo: 'logo-google-maps.svg', mono: 'logo-google-maps-mono.svg',
    desc: 'Tu centro visible en el mapa, con reserva directa.' },
  { name: 'Zapier', cat: 'datos', logo: 'logo-zapier.svg', mono: 'logo-zapier-mono.svg',
    desc: 'Conecta Zensya con miles de apps sin programar.' },

  // Infraestructura y API
  { name: 'AWS', cat: 'infra', logo: 'logo-aws.svg', logoDark: 'logo-aws-dark.svg', mono: 'logo-aws-mono.svg',
    desc: 'Infraestructura en la nube con respaldos cifrados.' },
  { name: 'Node.js', cat: 'infra', logo: 'logo-nodejs.svg', mono: 'logo-nodejs-mono.svg',
    desc: 'API y webhooks para conectar tus propios sistemas.' },
];
