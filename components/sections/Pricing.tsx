'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import {
  Check,
  ArrowUpRight,
  Zap,
  Sparkles,
  Building2,
  MessageCircle,
  Mail,
  CornerDownRight,
} from 'lucide-react';
import {
  BillingCycle,
  getMaxAnnualDiscountPercent,
  getAnnualSavings,
  getAnnualTotal,
  getPlanPrice,
  plans,
  type PlanDefinition,
} from '@/lib/plans';
import { useHeroTheme } from '@/lib/hero-theme';
import { contactLink, site } from '@/lib/site';
import PricingComparison from '@/components/sections/PricingComparison';

const planMeta = {
  basic: { icon: Zap, label: 'Esencial' },
  pro: { icon: Sparkles, label: 'Recomendado' },
  enterprise: { icon: Building2, label: 'Escala' },
} as const;

const ctaLabel: Record<PlanDefinition['id'], string> = {
  basic: 'Comenzar con Basic',
  pro: 'Quiero el plan Pro',
  enterprise: 'Hablar con ventas',
};

/** Mensaje que llega ya escrito a WhatsApp al elegir un plan. */
function planMessage(plan: PlanDefinition, billingCycle: BillingCycle) {
  const price = getPlanPrice(plan, billingCycle);
  const cycle = billingCycle === 'yearly' ? 'anual' : 'mensual';
  const detail =
    billingCycle === 'yearly'
      ? `USD $${price}/mes facturado anualmente (USD $${getAnnualTotal(plan)} al año)`
      : `USD $${price}/mes`;

  return [
    `Hola, me interesa el *plan ${plan.name}* de Zensya con facturación ${cycle}.`,
    `Referencia de precio: ${detail}.`,
    '',
    'Mi clínica:',
    '· Nombre:',
    '· Ciudad:',
    '· N° de profesionales:',
  ].join('\n');
}

export default function Pricing() {
  const [isYearly, setIsYearly] = useState(false);
  const { heroTheme } = useHeroTheme();
  const dark = heroTheme === 'dark';
  const billingCycle: BillingCycle = isYearly ? 'yearly' : 'monthly';
  const hasWhatsApp = Boolean(site.whatsapp.sales);

  return (
    <section className="relative overflow-hidden py-24" id="precios">
      {/* Resplandor teal detrás de la tarjeta destacada */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-[0.07]"
        style={{ background: 'radial-gradient(circle, #54C5C5 0%, transparent 70%)' }}
      />

      <div className="container relative z-10 mx-auto px-6">
        {/* ── Encabezado ─────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="mb-14 text-center"
        >
          <span className="mb-4 inline-block rounded-full border border-[#54C5C5]/20 bg-[#54C5C5]/5 px-4 py-1.5 text-[13px] font-medium text-[#54C5C5]">
            Planes y precios
          </span>
          <h2 className="mb-3 text-4xl font-bold tracking-tight text-[#0A1F2E] dark:text-white md:text-5xl">
            Invierte en la gestión de{' '}
            <em className="font-serif italic text-[#54C5C5]">tu clínica</em>
          </h2>
          <p className="mb-10 text-lg text-[#4A6572] dark:text-white/45">
            Sin contratos largos · Cancela cuando quieras · Precios en USD
          </p>

          {/* Selector de ciclo de facturación */}
          <div
            className="inline-flex items-center gap-1 rounded-full p-1"
            style={{
              background: dark ? 'rgba(14,45,62,0.7)' : 'rgba(234,247,245,0.8)',
              border: dark ? '1px solid rgba(255,255,255,0.08)' : '1px solid rgba(84,197,197,0.18)',
              backdropFilter: 'blur(8px)',
            }}
            role="group"
            aria-label="Ciclo de facturación"
          >
            <button
              type="button"
              onClick={() => setIsYearly(false)}
              aria-pressed={!isYearly}
              className="relative rounded-full px-5 py-2 text-sm font-medium transition-all duration-300"
              style={{
                background: !isYearly ? (dark ? 'rgba(84,197,197,0.15)' : '#ffffff') : 'transparent',
                color: !isYearly ? (dark ? '#7FD8D8' : '#0A1F2E') : dark ? 'rgba(255,255,255,0.4)' : '#8DA4B0',
                boxShadow: !isYearly
                  ? dark
                    ? '0 2px 8px rgba(0,0,0,0.3)'
                    : '0 2px 8px rgba(10,31,46,0.08)'
                  : 'none',
              }}
            >
              Pago mensual
            </button>
            <button
              type="button"
              onClick={() => setIsYearly(true)}
              aria-pressed={isYearly}
              className="relative flex items-center gap-2 rounded-full px-5 py-2 text-sm font-medium transition-all duration-300"
              style={{
                background: isYearly ? (dark ? 'rgba(84,197,197,0.15)' : '#ffffff') : 'transparent',
                color: isYearly ? (dark ? '#7FD8D8' : '#0A1F2E') : dark ? 'rgba(255,255,255,0.4)' : '#8DA4B0',
                boxShadow: isYearly
                  ? dark
                    ? '0 2px 8px rgba(0,0,0,0.3)'
                    : '0 2px 8px rgba(10,31,46,0.08)'
                  : 'none',
              }}
            >
              Pago anual
              <span
                className="rounded-full px-2 py-0.5 text-[11px] font-bold"
                style={{ background: 'rgba(84,197,197,0.15)', color: '#54C5C5' }}
              >
                hasta −{getMaxAnnualDiscountPercent()}%
              </span>
            </button>
          </div>

          <p className="mt-4 text-sm text-[#8DA4B0] dark:text-white/35">
            {isYearly
              ? 'Precio por mes, pagando el año completo de una vez.'
              : 'Precio por mes, pagando mes a mes.'}
          </p>
        </motion.div>

        {/* ── Tarjetas ───────────────────────────────────────────── */}
        <div className="mx-auto grid max-w-5xl grid-cols-1 items-stretch gap-5 pt-6 md:grid-cols-3">
          {plans.map((plan, index) => {
            const { icon: Icon, label } = planMeta[plan.id];
            const price = getPlanPrice(plan, billingCycle);
            const pop = !!plan.popular;
            const { href } = contactLink(site.whatsapp.sales, planMessage(plan, billingCycle), {
              subject: `Plan ${plan.name} — facturación ${isYearly ? 'anual' : 'mensual'}`,
            });

            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: index * 0.1, ease: 'easeOut' }}
                className={`relative ${pop ? 'z-10' : ''}`}
              >
                {/* Badge fuera de la tarjeta, que tiene overflow-hidden */}
                {pop && (
                  <div className="absolute -top-4 left-1/2 z-20 -translate-x-1/2">
                    <span
                      className="flex items-center gap-1.5 rounded-full px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] shadow-lg"
                      style={{ background: 'linear-gradient(90deg, #54C5C5, #7FD8D8)', color: '#071B2E' }}
                    >
                      <Sparkles className="h-3 w-3" strokeWidth={2.5} />
                      Más popular
                    </span>
                  </div>
                )}

                <div
                  className="group relative flex h-full flex-col overflow-hidden transition-all duration-500 hover:-translate-y-1.5"
                  style={
                    pop
                      ? {
                          borderRadius: '24px',
                          background: dark
                            ? 'linear-gradient(160deg, #0F3D4A 0%, #0A2B38 50%, #071B2E 100%)'
                            : 'linear-gradient(160deg, #0A2030 0%, #071B2E 100%)',
                          border: '1px solid rgba(84,197,197,0.3)',
                          boxShadow:
                            '0 0 0 1px rgba(84,197,197,0.12), 0 24px 64px rgba(84,197,197,0.18), 0 8px 32px rgba(0,0,0,0.4)',
                          padding: '32px 28px 28px',
                        }
                      : {
                          borderRadius: '20px',
                          background: dark
                            ? 'linear-gradient(145deg, #0E2D3E 0%, #0A1F2E 100%)'
                            : 'linear-gradient(160deg, #F7FDFC 0%, #EDF8F6 100%)',
                          border: dark
                            ? '1px solid rgba(255,255,255,0.07)'
                            : '1px solid rgba(84,197,197,0.18)',
                          boxShadow: dark
                            ? '0 4px 28px rgba(0,0,0,0.4)'
                            : '0 8px 32px rgba(10,31,46,0.06), inset 0 1px 0 rgba(255,255,255,0.9)',
                          padding: '28px',
                        }
                  }
                >
                  {pop && (
                    <>
                      <div
                        className="pointer-events-none absolute -left-16 -top-16 h-40 w-40 rounded-full opacity-25"
                        style={{ background: 'radial-gradient(circle, #54C5C5 0%, transparent 70%)' }}
                      />
                      <div
                        className="pointer-events-none absolute -bottom-12 -right-12 h-32 w-32 rounded-full opacity-15"
                        style={{ background: 'radial-gradient(circle, #7FD8D8 0%, transparent 70%)' }}
                      />
                    </>
                  )}

                  {!pop && !dark && (
                    <div
                      className="pointer-events-none absolute inset-x-0 top-0 h-[2px] rounded-t-[20px]"
                      style={{
                        background:
                          'linear-gradient(90deg, transparent, rgba(84,197,197,0.35), transparent)',
                      }}
                    />
                  )}

                  {/* Icono + nombre */}
                  <div className="mb-5 flex items-center gap-3">
                    <div
                      className="flex h-10 w-10 items-center justify-center rounded-xl"
                      style={{
                        background: pop
                          ? 'rgba(84,197,197,0.18)'
                          : dark
                          ? 'rgba(84,197,197,0.1)'
                          : 'rgba(84,197,197,0.07)',
                        border: `1px solid ${
                          pop
                            ? 'rgba(84,197,197,0.38)'
                            : dark
                            ? 'rgba(84,197,197,0.18)'
                            : 'rgba(84,197,197,0.15)'
                        }`,
                      }}
                    >
                      <Icon className="h-5 w-5 text-[#54C5C5]" strokeWidth={1.8} />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#54C5C5]">
                        {label}
                      </p>
                      <h3
                        className="text-lg font-bold leading-tight"
                        style={{ color: pop ? '#ffffff' : dark ? '#E8F4FB' : '#0A1F2E' }}
                      >
                        {plan.name}
                      </h3>
                    </div>
                  </div>

                  {/* Para quién es — ayuda a autoseleccionarse de un vistazo */}
                  <p
                    className="mb-5 rounded-lg px-3 py-2 text-xs font-medium leading-snug"
                    style={{
                      background: pop ? 'rgba(84,197,197,0.12)' : 'rgba(84,197,197,0.07)',
                      color: pop ? '#7FD8D8' : dark ? '#7FD8D8' : '#2A9090',
                    }}
                  >
                    {plan.bestFor}
                  </p>

                  {/* Precio */}
                  <div className="mb-5">
                    <div className="flex items-end gap-1">
                      <span
                        className="mb-1.5 text-sm font-medium"
                        style={{
                          color: pop
                            ? 'rgba(255,255,255,0.4)'
                            : dark
                            ? 'rgba(255,255,255,0.3)'
                            : '#8DA4B0',
                        }}
                      >
                        $
                      </span>
                      <AnimatePresence mode="wait">
                        <motion.span
                          key={`${plan.id}-${price}`}
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          transition={{ duration: 0.2 }}
                          className="text-[58px] font-bold leading-none tracking-tight"
                          style={{ color: pop ? '#ffffff' : dark ? '#E8F4FB' : '#0A1F2E' }}
                        >
                          {price}
                        </motion.span>
                      </AnimatePresence>
                      <div className="mb-2 flex flex-col">
                        <span
                          className="text-xs font-medium leading-tight"
                          style={{
                            color: pop
                              ? 'rgba(255,255,255,0.35)'
                              : dark
                              ? 'rgba(255,255,255,0.25)'
                              : '#8DA4B0',
                          }}
                        >
                          USD
                        </span>
                        {/* El precio anual también es POR MES: antes decía "/año" y
                            mostraba la cifra mensual, lo que confundía la comparación. */}
                        <span
                          className="text-xs font-medium leading-tight"
                          style={{
                            color: pop
                              ? 'rgba(255,255,255,0.35)'
                              : dark
                              ? 'rgba(255,255,255,0.25)'
                              : '#8DA4B0',
                          }}
                        >
                          /mes
                        </span>
                      </div>
                    </div>

                    {/* Desglose del ciclo elegido */}
                    <div className="mt-2 min-h-[42px]">
                      {isYearly ? (
                        <>
                          <p
                            className="text-xs leading-relaxed"
                            style={{
                              color: pop
                                ? 'rgba(255,255,255,0.45)'
                                : dark
                                ? 'rgba(255,255,255,0.35)'
                                : '#8DA4B0',
                            }}
                          >
                            Facturado anualmente:{' '}
                            <strong className="font-semibold">${getAnnualTotal(plan)} USD/año</strong>
                          </p>
                          <p className="mt-1 text-xs font-semibold" style={{ color: '#54C5C5' }}>
                            Ahorras ${getAnnualSavings(plan)} USD al año
                          </p>
                        </>
                      ) : (
                        <p
                          className="text-xs leading-relaxed"
                          style={{
                            color: pop
                              ? 'rgba(255,255,255,0.45)'
                              : dark
                              ? 'rgba(255,255,255,0.35)'
                              : '#8DA4B0',
                          }}
                        >
                          Pagando anual baja a{' '}
                          <strong className="font-semibold">${plan.yearlyPrice} USD/mes</strong>
                        </p>
                      )}
                    </div>
                  </div>

                  <p
                    className="mb-6 text-sm leading-relaxed"
                    style={{
                      color: pop
                        ? 'rgba(255,255,255,0.5)'
                        : dark
                        ? 'rgba(255,255,255,0.42)'
                        : '#4A6572',
                    }}
                  >
                    {plan.description}
                  </p>

                  <div
                    className="mb-6 h-px w-full"
                    style={{
                      background: pop
                        ? 'rgba(84,197,197,0.18)'
                        : dark
                        ? 'rgba(255,255,255,0.07)'
                        : 'rgba(15,23,42,0.07)',
                    }}
                  />

                  {/* Qué hereda del plan anterior */}
                  {plan.inherits && (
                    <p
                      className="mb-4 flex items-center gap-2 text-xs font-semibold"
                      style={{ color: pop ? '#7FD8D8' : '#2A9090' }}
                    >
                      <CornerDownRight className="h-3.5 w-3.5 flex-shrink-0" strokeWidth={2.4} />
                      Todo lo de {plan.inherits}, más:
                    </p>
                  )}

                  {/* Features */}
                  <ul className="mb-7 flex-1 space-y-2.5">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-center gap-3">
                        <span
                          className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full"
                          style={{
                            background: pop
                              ? 'rgba(84,197,197,0.22)'
                              : dark
                              ? 'rgba(84,197,197,0.1)'
                              : 'rgba(84,197,197,0.08)',
                            border: `1px solid ${
                              pop ? 'rgba(84,197,197,0.45)' : 'rgba(84,197,197,0.22)'
                            }`,
                          }}
                        >
                          <Check className="h-3 w-3 text-[#54C5C5]" strokeWidth={2.5} />
                        </span>
                        <span
                          className="text-sm"
                          style={{
                            color: pop
                              ? 'rgba(255,255,255,0.8)'
                              : dark
                              ? 'rgba(255,255,255,0.55)'
                              : '#4A6572',
                          }}
                        >
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA — enlace directo a WhatsApp con el plan ya escrito */}
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/btn relative flex w-full items-center justify-center gap-2 rounded-xl py-3.5 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5"
                    style={
                      pop
                        ? {
                            background: 'linear-gradient(135deg, #54C5C5 0%, #7FD8D8 100%)',
                            color: '#071B2E',
                            boxShadow: '0 4px 20px rgba(84,197,197,0.45)',
                          }
                        : {
                            background: dark ? 'rgba(84,197,197,0.08)' : 'rgba(84,197,197,0.06)',
                            border: `1px solid ${
                              dark ? 'rgba(84,197,197,0.22)' : 'rgba(84,197,197,0.18)'
                            }`,
                            color: '#54C5C5',
                          }
                    }
                  >
                    {hasWhatsApp ? (
                      <MessageCircle className="h-4 w-4" strokeWidth={2.2} />
                    ) : (
                      <Mail className="h-4 w-4" strokeWidth={2.2} />
                    )}
                    <span>{ctaLabel[plan.id]}</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Enlace a la comparativa */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-10 text-center"
        >
          <a
            href="#comparar-planes"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#54C5C5] transition-colors hover:text-[#2A9090]"
          >
            Ver la comparación completa, módulo por módulo
            <ArrowUpRight className="h-4 w-4 rotate-45" />
          </a>
          <p
            className="mt-4 text-sm"
            style={{ color: dark ? 'rgba(255,255,255,0.28)' : '#8DA4B0' }}
          >
            14 días de prueba gratuita incluidos · Sin tarjeta de crédito requerida
          </p>
        </motion.div>

        {/* ── Tabla comparativa ──────────────────────────────────── */}
        <PricingComparison />
      </div>
    </section>
  );
}
