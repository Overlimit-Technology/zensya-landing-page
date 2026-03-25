'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { BillingCycle, getPlanPrice, plans } from '@/lib/plans';

export default function Pricing() {
  const [isYearly, setIsYearly] = useState(false);
  const billingCycle: BillingCycle = isYearly ? 'yearly' : 'monthly';

  const handleSelectPlan = (planId: string) => {
    const selectedPlan = plans.find((plan) => plan.id === planId);

    if (!selectedPlan) {
      return;
    }

    window.dispatchEvent(
      new CustomEvent('plan:selected', {
        detail: {
          id: selectedPlan.id,
          name: selectedPlan.name,
          billingCycle,
          price: getPlanPrice(selectedPlan, billingCycle),
        },
      })
    );

    document.getElementById('contacto')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  return (
    <section className="py-20" id="precios">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <h2 className="mb-4 text-4xl font-bold md:text-5xl">Precios transparentes</h2>
          <p className="mb-8 text-lg text-slate-500">
            Elige el plan que mejor se adapte a tu clinica
          </p>

          <div className="flex items-center justify-center gap-4">
            <span className={!isYearly ? 'text-slate-900' : 'text-slate-400'}>Mensual</span>
            <Switch checked={isYearly} onCheckedChange={setIsYearly} />
            <span className={isYearly ? 'text-slate-900' : 'text-slate-400'}>
              Anual <span className="text-sm text-emerald-500">(ahorra 20%)</span>
            </span>
          </div>
        </motion.div>

        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 md:grid-cols-3">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.03 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <Card
                className={`h-full rounded-2xl border-white/80 bg-white/92 shadow-[0_20px_50px_rgba(15,23,42,0.08)] ${
                  plan.popular ? 'border-sky-200 shadow-[0_24px_60px_rgba(14,165,233,0.16)]' : ''
                }`}
              >
                {plan.popular && (
                  <div className="rounded-t-2xl bg-gradient-to-r from-sky-500 to-cyan-400 py-2 text-center text-white">
                    <span className="text-sm font-semibold">Mas popular</span>
                  </div>
                )}
                <CardHeader>
                  <CardTitle className="text-2xl text-slate-900">{plan.name}</CardTitle>
                  <p className="mt-2 text-sm leading-6 text-slate-500">{plan.description}</p>
                  <div className="mt-4">
                    <span className="text-5xl font-bold text-slate-950">
                      ${getPlanPrice(plan, billingCycle)}
                    </span>
                    <span className="text-slate-400">/{isYearly ? 'ano' : 'mes'}</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="mb-8 space-y-3">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <Check className="mt-0.5 h-5 w-5 flex-shrink-0 text-emerald-500" />
                        <span className="text-slate-600">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button
                    type="button"
                    onClick={() => handleSelectPlan(plan.id)}
                    className={`w-full rounded-full ${
                      plan.popular
                        ? 'bg-gradient-to-r from-sky-500 to-cyan-400 text-white hover:from-sky-600 hover:to-cyan-500'
                        : 'border border-slate-200 bg-slate-50 text-slate-900 hover:bg-slate-100'
                    }`}
                  >
                    Solicitar este plan
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
