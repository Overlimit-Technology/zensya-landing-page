'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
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
              <span className="rounded-full bg-[rgba(0,191,179,0.12)] px-2 py-0.5 text-xs font-semibold text-[#00BFB3]">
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
              {plan.popular ? (
                /* Featured plan with spinning border + glow */
                <div className="pricing-featured">
                  <div className="pricing-featured-glow" />
                  <div className="pricing-featured-inner group h-full">
                    <div className="absolute -top-3.5 left-1/2 z-10 -translate-x-1/2">
                      <span className="rounded-full bg-[#00BFB3] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white shadow-[0_8px_20px_rgba(0,191,179,0.3)]">
                        Mas popular
                      </span>
                    </div>
                    <div className="flex flex-col space-y-1.5 p-6 pt-8">
                      <h3 className="text-2xl font-bold text-[#0A1F2E]">{plan.name}</h3>
                      <p className="mt-2 text-sm leading-6 text-[#4A6572]">{plan.description}</p>
                      <div className="mt-5">
                        <span className="text-5xl font-bold text-[#0A1F2E]">
                          ${getPlanPrice(plan, billingCycle)}
                        </span>
                        <span className="text-[#4A6572]">/{isYearly ? 'ano' : 'mes'}</span>
                      </div>
                    </div>
                    <div className="p-6 pt-0">
                      <ul className="mb-8 space-y-3.5">
                        {plan.features.map((feature) => (
                          <li key={feature} className="flex items-start gap-3">
                            <div className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-[rgba(0,191,179,0.12)]">
                              <Check className="h-3 w-3 text-[#00BFB3]" />
                            </div>
                            <span className="text-sm text-[#4A6572]">{feature}</span>
                          </li>
                        ))}
                      </ul>
                      <Button
                        type="button"
                        onClick={() => handleSelectPlan(plan.id)}
                        className="btn-glow btn-glow-teal w-full rounded-full py-5 text-base font-semibold text-white"
                      >
                        Solicitar este plan
                      </Button>
                    </div>
                  </div>
                </div>
              ) : (
                /* Normal plan card */
                <div className="card-3d group h-full">
                  <div className="flex flex-col space-y-1.5 p-6">
                    <h3 className="text-2xl font-bold text-[#0A1F2E]">{plan.name}</h3>
                    <p className="mt-2 text-sm leading-6 text-[#4A6572]">{plan.description}</p>
                    <div className="mt-5">
                      <span className="text-5xl font-bold text-[#0A1F2E]">
                        ${getPlanPrice(plan, billingCycle)}
                      </span>
                      <span className="text-[#4A6572]">/{isYearly ? 'ano' : 'mes'}</span>
                    </div>
                  </div>
                  <div className="p-6 pt-0">
                    <ul className="mb-8 space-y-3.5">
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-3">
                          <div className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-[rgba(0,191,179,0.12)]">
                            <Check className="h-3 w-3 text-[#00BFB3]" />
                          </div>
                          <span className="text-sm text-[#4A6572]">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Button
                      type="button"
                      onClick={() => handleSelectPlan(plan.id)}
                      className="w-full rounded-full border border-[#CBD8DE] bg-white py-5 text-base font-semibold text-[#0A1F2E] shadow-[0_4px_12px_rgba(15,23,42,0.04)] transition-all duration-300 hover:border-[#00BFB3]/40 hover:bg-[#F5FAFD]"
                    >
                      Solicitar este plan
                    </Button>
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
