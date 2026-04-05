export type BillingCycle = 'monthly' | 'yearly';

export type PlanDefinition = {
  id: 'basic' | 'pro' | 'enterprise';
  name: string;
  description: string;
  popular?: boolean;
  monthlyPrice: number;
  yearlyPrice: number;
  features: string[];
};

export type SelectedPlan = {
  id: PlanDefinition['id'];
  name: string;
  billingCycle: BillingCycle;
  price: number;
};

export const plans: PlanDefinition[] = [
  {
    id: 'basic',
    name: 'Basic',
    description: 'Para consultas pequenas que quieren digitalizar su operacion.',
    monthlyPrice: 39,
    yearlyPrice: 31,
    features: [
      'Hasta 50 pacientes',
      'Gestion basica de citas',
      '1 usuario',
      'Soporte por email',
      'Reportes basicos',
    ],
  },
  {
    id: 'pro',
    name: 'Pro',
    description: 'Para clinicas en crecimiento que necesitan automatizacion.',
    monthlyPrice: 79,
    yearlyPrice: 63,
    popular: true,
    features: [
      'Pacientes ilimitados',
      'Gestion avanzada de citas',
      'Hasta 10 usuarios',
      'Soporte prioritario 24/7',
      'Reportes avanzados',
      'Integracion con IA',
      'Modulos personalizados',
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
      'Usuarios ilimitados',
      'Soporte dedicado',
      'Onboarding personalizado',
      'API personalizada',
      'SLA garantizado',
    ],
  },
];

export function getPlanPrice(plan: PlanDefinition, billingCycle: BillingCycle) {
  return billingCycle === 'yearly' ? plan.yearlyPrice : plan.monthlyPrice;
}
