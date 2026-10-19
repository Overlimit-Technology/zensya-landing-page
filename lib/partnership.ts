/**
 * Programa de partnership.
 *
 * ⚠️ Las condiciones económicas (comisiones, márgenes, plazos de pago) NO están
 * definidas en el producto ni en la documentación. Por eso cada tipo de partner
 * tiene un campo `terms` opcional: si está vacío no se renderiza ninguna cifra,
 * en vez de publicar un porcentaje inventado. Cuando el equipo comercial
 * defina las condiciones, basta rellenar ese campo acá.
 */

export type PartnerTypeId = 'referidor' | 'revendedor' | 'integrador' | 'gremio';

export type PartnerType = {
  id: PartnerTypeId;
  /** Etiqueta corta, para el selector del formulario. */
  label: string;
  /** Titular de la tarjeta. */
  title: string;
  /** Para quién es. */
  audience: string;
  description: string;
  /** Qué aporta el partner. */
  youBring: string[];
  /** Qué entrega Zensya. */
  weBring: string[];
  /**
   * Condición económica. Déjalo en '' hasta que esté definida:
   * si está vacío, la tarjeta no muestra bloque de condiciones.
   */
  terms: string;
  /** Pregunta extra que se le hace a este perfil en el formulario. */
  qualifier: {
    name: string;
    label: string;
    placeholder: string;
  };
};

export const partnerTypes: PartnerType[] = [
  {
    id: 'referidor',
    label: 'Referidor',
    title: 'Programa de referidos',
    audience: 'Profesionales de la salud, consultores y proveedores del sector',
    description:
      'Nos presentas clínicas de tu red. Nosotros nos encargamos de la demo, la implementación y el soporte. Tú no tienes que vender ni dar soporte técnico.',
    youBring: [
      'Presentación o contacto directo con la clínica',
      'Contexto de la necesidad del equipo médico',
    ],
    weBring: [
      'Demo, propuesta e implementación a cargo de Zensya',
      'Seguimiento del referido hasta el cierre',
      'Material de presentación listo para compartir',
    ],
    terms: '',
    qualifier: {
      name: 'network',
      label: '¿A cuántas clínicas o centros tienes acceso?',
      placeholder: 'Ej: 8 clínicas dentales en la Región de Valparaíso',
    },
  },
  {
    id: 'revendedor',
    label: 'Revendedor',
    title: 'Revendedor / distribuidor',
    audience: 'Empresas de TI y consultoras que ya atienden al sector salud',
    description:
      'Incorporas Zensya a tu catálogo. Vendes, implementas y mantienes la relación comercial con tu cartera, con nuestro respaldo técnico detrás.',
    youBring: [
      'Fuerza de venta y relación con el cliente',
      'Implementación y primer nivel de soporte',
      'Capacitación de los equipos de la clínica',
    ],
    weBring: [
      'Capacitación comercial y técnica del equipo',
      'Soporte de segundo nivel y escalamiento directo',
      'Acompañamiento en las primeras implementaciones',
    ],
    terms: '',
    qualifier: {
      name: 'portfolio',
      label: '¿Qué cartera de clientes manejas hoy?',
      placeholder: 'Ej: 25 clientes del área salud, principalmente centros médicos',
    },
  },
  {
    id: 'integrador',
    label: 'Integrador',
    title: 'Integración tecnológica',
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
  {
    id: 'gremio',
    label: 'Gremio',
    title: 'Convenios gremiales',
    audience: 'Colegios profesionales, asociaciones y agrupaciones de clínicas',
    description:
      'Un convenio con condiciones preferentes para tus socios, con onboarding coordinado y un canal de soporte identificado para la organización.',
    youBring: [
      'Difusión del convenio entre tus socios',
      'Un punto de contacto para coordinar',
    ],
    weBring: [
      'Condiciones preferentes para los socios',
      'Charlas y demos para la organización',
      'Onboarding coordinado por grupos',
    ],
    terms: '',
    qualifier: {
      name: 'members',
      label: '¿Cuántos socios agrupa la organización?',
      placeholder: 'Ej: 140 socios, de los cuales ~60 tienen consulta propia',
    },
  },
];

export function getPartnerType(id: string): PartnerType | undefined {
  return partnerTypes.find((type) => type.id === id);
}

/** Pasos del proceso, iguales para todos los perfiles. */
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

/** Razones para asociarse. Hechos verificables del producto, sin cifras inventadas. */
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
