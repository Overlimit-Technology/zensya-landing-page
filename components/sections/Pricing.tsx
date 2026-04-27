'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { Check, Plus, ArrowUpRight } from 'lucide-react';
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
    <section className="py-24" id="precios">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="mb-14 text-center"
        >
          <span className="mb-4 inline-block rounded-full border border-[#CBD8DE]/60 bg-white/80 px-4 py-1.5 text-sm font-medium text-[#4A6572]">
            Precios
          </span>
          <h2 className="mb-4 text-4xl font-bold tracking-tight text-[#0A1F2E] md:text-5xl">
            Precios transparentes
          </h2>
          <p className="mb-8 text-lg text-[#4A6572]">
            Elige el plan que mejor se adapte a tu clínica
          </p>

          <div className="inline-flex items-center gap-4 rounded-full border border-[#CBD8DE]/60 bg-white/80 px-5 py-2.5 shadow-[0_8px_24px_rgba(15,23,42,0.04)]">
            <span className={`text-sm font-medium transition-colors duration-300 ${!isYearly ? 'text-[#0A1F2E]' : 'text-[#4A6572]'}`}>
              Mensual
            </span>
            <Switch checked={isYearly} onCheckedChange={setIsYearly} />
            <span className={`text-sm font-medium transition-colors duration-300 ${isYearly ? 'text-[#0A1F2E]' : 'text-[#4A6572]'}`}>
              Anual{' '}
              <span className="rounded-full bg-[rgba(84,197,197,0.12)] px-2 py-0.5 text-xs font-semibold text-[#54C5C5]">
                -20%
              </span>
            </span>
          </div>
        </motion.div>

        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-6 md:grid-cols-3">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: 'easeOut' }}
            >
              <div className={`pricing-gradient-card ${plan.popular ? 'pricing-gradient-card-popular' : ''}`}>
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 z-20 -translate-x-1/2">
                    <span className="rounded-full bg-[#54C5C5] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white shadow-[0_8px_20px_rgba(84,197,197,0.3)]">
                      Mas popular
                    </span>
                  </div>
                )}
                <div className="pricing-gradient-card-inner h-full">
                  <div className={`flex flex-col space-y-1.5 p-6 ${plan.popular ? 'pt-9' : ''}`}>
                    <h3 className="text-2xl font-bold text-[#0A1F2E]">{plan.name}</h3>
                    <p className="mt-2 text-sm leading-6 text-[#4A6572]">{plan.description}</p>
                    <div className="mt-5">
                      <span className="text-5xl font-bold text-[#0A1F2E]">
                        ${getPlanPrice(plan, billingCycle)}
                      </span>
                      <span className="text-[#4A6572]">/{isYearly ? 'año' : 'mes'}</span>
                    </div>
                  </div>
                  <div className="p-6 pt-0">
                    <ul className="mb-8 space-y-3.5">
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-3">
                          <div className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-[rgba(84,197,197,0.12)]">
                            <Check className="h-3 w-3 text-[#54C5C5]" />
                          </div>
                          <span className="text-sm text-[#4A6572]">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <button
                      type="button"
                      onClick={() => handleSelectPlan(plan.id)}
                      className={
                        plan.popular
                          ? 'group relative inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#54C5C5] py-4 text-base font-semibold text-white shadow-[0_0_18px_rgba(84,197,197,0.2),0_12px_36px_rgba(10,31,46,0.22)] transition-all duration-300 hover:bg-[#47b3b3] hover:shadow-[0_0_28px_rgba(84,197,197,0.35),0_16px_48px_rgba(10,31,46,0.28)] hover:-translate-y-0.5'
                          : 'group relative inline-flex w-full items-center justify-center gap-2.5 rounded-full border-2 border-[#CBD8DE] bg-white py-4 text-base font-semibold text-[#0A1F2E] shadow-[0_4px_12px_rgba(15,23,42,0.04)] transition-all duration-300 hover:border-[#54C5C5] hover:shadow-[0_8px_24px_rgba(84,197,197,0.12)] hover:-translate-y-0.5'
                      }
                    >
                      <span>
                        {plan.id === 'basic'
                          ? 'Comenzar ahora'
                          : plan.id === 'pro'
                            ? 'Elegir Pro'
                            : 'Contactar ventas'}
                      </span>
                      <span className="relative h-5 w-5 overflow-hidden">
                        <Plus className="absolute inset-0 h-5 w-5 transition-all duration-300 ease-out group-hover:-translate-y-full group-hover:opacity-0" />
                        <ArrowUpRight className="absolute inset-0 h-5 w-5 translate-y-full opacity-0 transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100" />
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
