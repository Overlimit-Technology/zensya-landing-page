// Programa de partnership (página /partnership). Contenido tomado de la rama de pabitoo.
// ⚠️ Las condiciones económicas (comisiones, márgenes, plazos) no están definidas: cada tipo de partner
// tiene un campo `terms`; si está vacío no se muestra ninguna cifra. Cuando se definan, basta rellenarlo acá.

export const partnerTypes = [
  {
    id: 'referidor',
    label: 'Embajador',
    title: 'Programa de embajadores',
    audience: 'Clínicas que ya usan Zensya, profesionales de la salud y proveedores del sector',
    description:
      'Nos presentas otra clínica. Si contrata, tu clínica tiene 4 meses de descuento en Zensya y además ganas el 10% de la venta. Nosotros nos encargamos de la demo, la implementación y el soporte.',
    youBring: [
      'Presentación o contacto directo con la clínica',
      'Contexto de la necesidad del equipo médico',
    ],
    weBring: [
      '4 meses de descuento para tu clínica',
      '10% de la venta que refieres',
      'Demo, propuesta e implementación a cargo de Zensya',
      'Seguimiento del referido hasta el cierre',
    ],
    // ⚠️ Falta definir el % del descuento de la clínica que refiere
    terms: 'Tu clínica tiene 4 meses de descuento y además ganas el 10% de la venta.',
    qualifier: {
      name: 'network',
      label: '¿A cuántas clínicas o centros tienes acceso?',
      placeholder: 'Ej: 8 clínicas dentales en la Región de Valparaíso',
    },
  },
  {
    id: 'revendedor',
    label: 'Socio comercial',
    title: 'Socio comercial / agencia',
    audience: 'Empresas de TI, consultoras y agencias de marketing que atienden al sector salud',
    description:
      'Incorporas Zensya a tu catálogo. Puedes ofrecer la plataforma completa con el CRM incluido, o solo el CRM por separado si tu cliente ya tiene su sistema clínico. Vendes, implementas y mantienes la relación comercial, con nuestro respaldo técnico detrás.',
    youBring: [
      'Fuerza de venta y relación con el cliente',
      'Implementación y primer nivel de soporte',
      'Capacitación de los equipos de la clínica',
      'Para agencias: la estrategia y las campañas que alimentan el CRM',
    ],
    weBring: [
      '20% de comisión por cada venta',
      'Dos formatos para vender: Zensya con CRM incluido o el CRM solo',
      'Capacitación comercial y técnica del equipo',
      'Soporte de segundo nivel y escalamiento directo',
      'Acompañamiento en las primeras implementaciones',
    ],
    terms: 'Ganas el 20% de comisión por cada venta, con el CRM incluido o con el CRM solo.',
    qualifier: {
      name: 'portfolio',
      label: '¿Qué cartera de clientes manejas y qué te interesa ofrecer (Zensya con CRM o solo el CRM)?',
      placeholder: 'Ej: agencia con 25 clínicas como clientes, nos interesa el CRM solo',
    },
  },
  {
    id: 'integrador',
    label: 'Socio tecnológico',
    title: 'Socio tecnológico',
    audience: 'Software de laboratorio, imagenología, facturación o telemedicina',
    description:
      'Conectas tu sistema con Zensya para que los datos fluyan en ambos sentidos. Trabajamos sobre recursos FHIR R4 (Patient, Appointment, Observation).',
    youBring: [
      'Un sistema con interfaz propia para integrar',
      'Equipo técnico de contraparte',
      'Casos de uso concretos de clientes en común',
    ],
    weBring: [
      'Especificación de los recursos FHIR R4 disponibles',
      'Entorno de pruebas y contraparte técnica dedicada',
      'Acuerdo de integración y alcance por escrito',
    ],
    terms: '',
    qualifier: {
      name: 'system',
      label: '¿Qué sistema quieres integrar?',
      placeholder: 'Ej: LIS de laboratorio con salida HL7 v2',
    },
  },
];

export function getPartnerType(id) {
  return partnerTypes.find((type) => type.id === id);
}

// Pasos del proceso, iguales para todos los perfiles.
export const partnershipSteps = [
  {
    step: '01',
    title: 'Conversación inicial',
    description:
      'Nos cuentas tu perfil y tu red. Revisamos juntos si hay encaje y qué modalidad conviene.',
  },
  {
    step: '02',
    title: 'Acuerdo y condiciones',
    description:
      'Definimos por escrito el alcance, las condiciones económicas y las responsabilidades de cada parte.',
  },
  {
    step: '03',
    title: 'Capacitación',
    description:
      'Te damos el material, la demo y la formación necesaria según tu modalidad de partner.',
  },
  {
    step: '04',
    title: 'En marcha',
    description:
      'Empiezas a operar con un contacto directo de nuestro lado para resolver dudas y escalar casos.',
  },
];

// Razones para asociarse. Hechos verificables del producto, sin cifras inventadas.
export const partnershipReasons = [
  {
    title: 'Un producto hecho para Chile',
    description:
      'RUN y RUT, formatos del SII y estándares HL7 / FHIR. No es un software traducido: está pensado para la operación local.',
  },
  {
    title: 'Cubre la operación completa',
    description:
      'Agenda, ficha clínica por etapas, cobros, liquidaciones de profesionales y CRM con WhatsApp, Instagram y Messenger en una sola bandeja.',
  },
  {
    title: 'Multi-sede desde el día uno',
    description:
      'Pensado para clínicas con más de un local, con roles de Admin, Profesional y Secretaria y datos separados por sede.',
  },
  {
    title: 'Soporte técnico detrás',
    description:
      'No quedas solo frente al cliente: escalas directo a nuestro equipo cuando aparece algo que no puedes resolver.',
  },
];
