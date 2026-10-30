// Planes y precios (fuente: documento de planes de octubre de 2026).
// yearlyPrice = precio por mes pagando anual (20% menos, redondeado). Enterprise es "desde": se cotiza según el tamaño del centro.
// features: lo más importante de cada plan para las tarjetas. "incluye" dice de qué plan hereda todo (qué ganas al subir).
export const plans = [
  {
    id: 'basic',
    name: 'Basic',
    description: 'Para consultas pequeñas que quieren ordenarse.',
    monthlyPrice: 59,
    yearlyPrice: 47,
    features: [
      'Agenda, ficha clínica y consulta guiada',
      'Reserva online y confirmaciones por correo',
      'Caja diaria y hasta 150 boletas del SII al mes',
      'Honorarios con un porcentaje fijo por profesional',
      'Bandeja con Messenger y chat para tu web',
      'IA de prueba: dictados, resúmenes y asistente de reserva',
    ],
  },
  {
    id: 'pro',
    name: 'Pro',
    description: 'Para clínicas en crecimiento que quieren automatizar.',
    monthlyPrice: 149,
    yearlyPrice: 119,
    popular: true,
    incluye: 'Basic',
    features: [
      'WhatsApp, Instagram y Facebook en una sola bandeja',
      'Confirmaciones por WhatsApp y lista de espera',
      'Telemedicina, firma electrónica y recetas con vademécum',
      'Boletas sin tope y facturación electrónica',
      'Caja por turno con arqueo guiado y proyección a 30 días',
      'Remuneraciones completas y boletas de honorarios con retención',
      'Ficha dental, estética, IMED y Recemed',
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    description: 'Para redes y centros grandes.',
    monthlyPrice: 259,
    yearlyPrice: 207,
    desde: true,
    incluye: 'Pro',
    features: [
      'Sedes ilimitadas e implementación dedicada',
      'Portal del paciente',
      'Exportación y comparación de toda la información financiera',
      'Inventario ilimitado con lotes y vencimientos',
      'Paneles a medida y panel de desempeño con metas',
      'API, webhooks e interoperabilidad HL7 FHIR',
      'Eventos adversos y reporte REM del Minsal',
    ],
  },
];

// El precio anual también es POR MES (facturado una vez al año).
export function getPlanPrice(plan, billingCycle) {
  return billingCycle === 'yearly' ? plan.yearlyPrice : plan.monthlyPrice;
}

// Total que se paga al año con facturación anual
export function getAnnualTotal(plan) {
  return plan.yearlyPrice * 12;
}

// Cuánto se ahorra al año pagando anual en vez de mensual
export function getAnnualSavings(plan) {
  return (plan.monthlyPrice - plan.yearlyPrice) * 12;
}

// Descuento anual calculado (no escrito a mano), redondeado hacia abajo para no prometer de más
export function getAnnualDiscountPercent(plan) {
  return Math.floor((1 - plan.yearlyPrice / plan.monthlyPrice) * 100);
}

export function getMaxAnnualDiscountPercent() {
  return Math.max(...plans.map(getAnnualDiscountPercent));
}

// Mensaje que llega ya escrito a WhatsApp (o al correo) al elegir un plan
export function planMessage(plan, billingCycle) {
  const price = getPlanPrice(plan, billingCycle);
  const yearly = billingCycle === 'yearly';
  const desde = plan.desde ? 'desde ' : '';
  const detail = yearly
    ? `${desde}USD $${price}/mes facturado anualmente (${desde}USD $${getAnnualTotal(plan)} al año)`
    : `${desde}USD $${price}/mes`;
  return [
    `Hola, me interesa el *plan ${plan.name}* de Zensya con facturación ${yearly ? 'anual' : 'mensual'}.`,
    `Referencia de precio: ${detail}.`,
    '',
    'Mi clínica:',
    '· Nombre:',
    '· Ciudad:',
    '· N° de profesionales:',
  ].join('\n');
}
