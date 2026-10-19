export type BillingCycle = 'monthly' | 'yearly';

export type PlanId = 'basic' | 'pro' | 'enterprise';

export type PlanDefinition = {
  id: PlanId;
  name: string;
  description: string;
  popular?: boolean;
  /** Precio por mes pagando mes a mes, en USD. */
  monthlyPrice: number;
  /** Precio POR MES pagando el año completo, en USD (no es el total anual). */
  yearlyPrice: number;
  /** Para quién es, en una línea. Ayuda a autoseleccionarse. */
  bestFor: string;
  /** Lo que hereda del plan anterior, para no repetir features. */
  inherits?: string;
  features: string[];
};

export type SelectedPlan = {
  id: PlanId;
  name: string;
  billingCycle: BillingCycle;
  price: number;
};

export const plans: PlanDefinition[] = [
  {
    id: 'basic',
    name: 'Basic',
    description: 'Para consultas pequeñas que quieren digitalizar su operación.',
    bestFor: 'Consulta de 1 profesional, una sede',
    monthlyPrice: 39,
    yearlyPrice: 31,
    features: [
      'Hasta 50 pacientes',
      'Gestión básica de citas',
      '1 usuario',
      'Soporte por email',
      'Reportes básicos',
    ],
  },
  {
    id: 'pro',
    name: 'Pro',
    description: 'Para clínicas en crecimiento que necesitan automatización.',
    bestFor: 'Clínica con equipo, una o varias sedes',
    monthlyPrice: 79,
    yearlyPrice: 63,
    popular: true,
    inherits: 'Basic',
    features: [
      'Pacientes ilimitados',
      'Gestión avanzada de citas',
      'Hasta 10 usuarios',
      'Soporte prioritario 24/7',
      'Reportes avanzados',
      'Integración con IA',
      'Módulos personalizados',
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    description: 'Para operaciones de mayor escala con necesidades a medida.',
    bestFor: 'Red de clínicas o centro de alto volumen',
    monthlyPrice: 149,
    yearlyPrice: 119,
    inherits: 'Pro',
    features: [
      'Todo en Pro',
      'Usuarios ilimitados',
      'Soporte dedicado',
      'Onboarding personalizado',
      'API personalizada',
      'SLA garantizado',
    ],
  },
];

/** Precio mensual a mostrar según el ciclo elegido. */
export function getPlanPrice(plan: PlanDefinition, billingCycle: BillingCycle) {
  return billingCycle === 'yearly' ? plan.yearlyPrice : plan.monthlyPrice;
}

/** Total que se paga de una vez al elegir facturación anual. */
export function getAnnualTotal(plan: PlanDefinition) {
  return plan.yearlyPrice * 12;
}

/** Cuánto se ahorra al año pagando anual en vez de mes a mes. */
export function getAnnualSavings(plan: PlanDefinition) {
  return (plan.monthlyPrice - plan.yearlyPrice) * 12;
}

/** Porcentaje de descuento del plan anual, redondeado. */
export function getAnnualDiscountPercent(plan: PlanDefinition) {
  return Math.round((1 - plan.yearlyPrice / plan.monthlyPrice) * 100);
}

/**
 * Mayor descuento anual entre todos los planes. El selector lo muestra como
 * "hasta −X%" porque el porcentaje no es idéntico en los tres planes.
 */
export function getMaxAnnualDiscountPercent() {
  return Math.max(...plans.map(getAnnualDiscountPercent));
}

/* ═══════════════════════════════════════════════════════════════════════════
   MATRIZ COMPARATIVA
   Se construye sobre los módulos que el producto efectivamente tiene (agenda,
   ficha clínica por etapas, cobros, liquidaciones, CRM de Meta, multi-sede,
   roles y FHIR R4). Si se agrega un módulo nuevo al producto, se agrega acá y
   la tabla se actualiza sola.
   ═══════════════════════════════════════════════════════════════════════════ */

/** `true` = incluido · `false` = no incluido · string = detalle del límite. */
export type FeatureValue = boolean | string;

export type ComparisonRow = {
  label: string;
  /** Explicación corta que aparece en el tooltip/subtítulo de la fila. */
  hint?: string;
  values: Record<PlanId, FeatureValue>;
};

export type ComparisonGroup = {
  group: string;
  rows: ComparisonRow[];
};

export const comparisonGroups: ComparisonGroup[] = [
  {
    group: 'Agenda y pacientes',
    rows: [
      {
        label: 'Pacientes registrados',
        values: { basic: 'Hasta 50', pro: 'Ilimitados', enterprise: 'Ilimitados' },
      },
      {
        label: 'Gestión de citas',
        hint: 'Agenda por profesional, box y sede.',
        values: { basic: 'Básica', pro: 'Avanzada', enterprise: 'Avanzada' },
      },
      {
        label: 'Recordatorios y confirmaciones',
        hint: 'Correos transaccionales de confirmación y recordatorio de cita.',
        values: { basic: true, pro: true, enterprise: true },
      },
      {
        label: 'Operación multi-sede',
        hint: 'Datos y agendas separados por sede, con cambio de sede activa.',
        values: { basic: false, pro: true, enterprise: true },
      },
    ],
  },
  {
    group: 'Ficha clínica',
    rows: [
      {
        label: 'Consulta por etapas con ficha clínica',
        values: { basic: true, pro: true, enterprise: true },
      },
      {
        label: 'Imágenes clínicas y adjuntos',
        values: { basic: true, pro: true, enterprise: true },
      },
      {
        label: 'Firma digital del profesional',
        values: { basic: true, pro: true, enterprise: true },
      },
      {
        label: 'Plantillas de ficha personalizables',
        hint: 'Arma tus propias plantillas por especialidad.',
        values: { basic: false, pro: true, enterprise: true },
      },
      {
        label: 'Interoperabilidad HL7 / FHIR R4',
        hint: 'Recursos Patient, Appointment y Observation.',
        values: { basic: false, pro: true, enterprise: true },
      },
    ],
  },
  {
    group: 'Cobros y administración',
    rows: [
      {
        label: 'Registro de cobros a pacientes',
        hint: 'Estados pagado, pendiente y exento. No procesa tarjetas.',
        values: { basic: true, pro: true, enterprise: true },
      },
      {
        label: 'Liquidaciones de profesionales',
        hint: 'Cálculo de lo que le corresponde a cada profesional por período.',
        values: { basic: false, pro: true, enterprise: true },
      },
      {
        label: 'Reportes',
        values: { basic: 'Básicos', pro: 'Avanzados', enterprise: 'Avanzados + a medida' },
      },
    ],
  },
  {
    group: 'CRM y mensajería',
    rows: [
      {
        label: 'Bandeja unificada',
        hint: 'WhatsApp, Instagram y Messenger en una sola conversación por paciente.',
        values: { basic: false, pro: true, enterprise: true },
      },
    ],
  },
  {
    group: 'Equipo y accesos',
    rows: [
      {
        label: 'Usuarios incluidos',
        values: { basic: '1', pro: 'Hasta 10', enterprise: 'Ilimitados' },
      },
      {
        label: 'Roles Admin, Profesional y Secretaria',
        values: { basic: true, pro: true, enterprise: true },
      },
    ],
  },
  {
    group: 'Soporte e implementación',
    rows: [
      {
        label: 'Canal de soporte',
        values: { basic: 'Email', pro: 'Prioritario', enterprise: 'Dedicado' },
      },
      {
        label: 'Onboarding',
        values: {
          basic: 'Autoservicio',
          pro: 'Guiado',
          enterprise: 'Personalizado',
        },
      },
      {
        label: 'SLA por contrato',
        hint: 'Nivel de servicio comprometido por escrito.',
        values: { basic: false, pro: false, enterprise: true },
      },
    ],
  },
];
