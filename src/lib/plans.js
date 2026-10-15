export const plans = [
  {
    id: 'basic',
    name: 'Basic',
    description: 'Para consultas pequeñas que quieren digitalizar su operación.',
    monthlyPrice: 39,
    yearlyPrice: 31,
    features: [
      '5 usuarios incluidos (+US$2 c/u extra)',
      'Agenda, ficha clínica y recetas',
      'Agendamiento online y confirmaciones por email',
      'Cobros, caja y boletas electrónicas',
      'Reportes básicos y soporte por email',
    ],
  },
  {
    id: 'pro',
    name: 'Pro',
    description: 'Para clínicas en crecimiento que necesitan automatización.',
    monthlyPrice: 79,
    yearlyPrice: 63,
    popular: true,
    features: [
      'Todo en Basic',
      '15 usuarios y hasta 3 sedes',
      'Telemedicina, firma electrónica y consentimientos',
      'Confirmaciones por WhatsApp',
      'Inventario, flujo de caja y facturación',
      'Campañas, encuestas y CRM inicial',
      'Soporte prioritario 24/7',
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    description: 'Para operaciones de mayor escala con necesidades a medida.',
    monthlyPrice: 149,
    yearlyPrice: 119,
    features: [
      'Todo en Pro',
      'Usuarios y sedes ilimitados',
      'CRM completo y panel de desempeño',
      'Remuneraciones, RIPS y eventos adversos',
      'API, SLA 99,9% y ejecutivo dedicado',
      '20% de descuento en módulos de IA',
    ],
  },
];

export function getPlanPrice(plan, billingCycle) {
  return billingCycle === 'yearly' ? plan.yearlyPrice : plan.monthlyPrice;
}
