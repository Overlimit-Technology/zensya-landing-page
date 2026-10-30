import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { Check, ArrowUpRight, Zap, Sparkles, Building2, Users, Stethoscope, HardDrive } from 'lucide-react';
import { capacidadCorta } from '../framer/comparador/comparador-data';
import { getPlanPrice, getAnnualTotal, getAnnualSavings, getMaxAnnualDiscountPercent, planMessage, plans } from '../lib/plans';
import { contactLink, openContact, site } from '../lib/site';
import { useHeroTheme } from '../lib/hero-theme';

const CAP_ICONS = { Users, Building2, Stethoscope, HardDrive };

const planMeta = {
  basic:      { icon: Zap,       label: 'Esencial' },
  pro:        { icon: Sparkles,  label: 'Recomendado' },
  enterprise: { icon: Building2, label: 'Escala' },
};

export default function Pricing() {
  const [isYearly, setIsYearly] = useState(false);
  const { heroTheme } = useHeroTheme();
  const dark = heroTheme === 'dark';
  const billingCycle = isYearly ? 'yearly' : 'monthly';

  // Abre WhatsApp (o un correo, si no hay número configurado) con el plan elegido ya escrito
  const handleSelectPlan = (planId) => {
    const selectedPlan = plans.find((p) => p.id === planId);
    if (!selectedPlan) return;
    openContact(contactLink(site.whatsapp.sales, planMessage(selectedPlan, billingCycle), {
      subject: `Plan ${selectedPlan.name} — facturación ${isYearly ? 'anual' : 'mensual'}`,
    }));
  };

  return (
    <section className="relative overflow-hidden py-24" id="precios" style={{ isolation: 'isolate', fontFamily: '"Lexend", sans-serif' }}>
      {/* Ambient teal glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[700px] w-[700px] rounded-full opacity-[0.07]"
        style={{ background: 'radial-gradient(circle, #50c9d5 0%, transparent 70%)' }}
      />

      <div className="container relative z-10 mx-auto px-6">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="mb-14 text-center"
        >
          <span className="mb-4 inline-block rounded-full border border-[#50c9d5]/20 bg-[#50c9d5]/5 px-4 py-1.5 text-[13px] font-medium text-[#50c9d5]">
            Planes y precios
          </span>
          <h2
            className="mb-3 text-4xl font-bold md:text-5xl"
            style={{ color: dark ? '#ffffff' : '#0A1F2E', fontFamily: '"Syne", sans-serif', letterSpacing: '-2px', lineHeight: 1.25 }}
          >
            Paga por la tranquilidad{' '}
            <span className="text-[#50c9d5]">que necesitas hoy</span>
          </h2>
          <p
            className="mb-10 text-lg"
            style={{ color: dark ? 'rgba(255,255,255,0.45)' : '#4A6572', fontFamily: '"Syne", sans-serif', fontWeight: 500 }}
          >
            Empieza con lo esencial y sube cuando tu centro crezca · Sin contratos largos
          </p>

          {/* Billing toggle */}
          <div
            className="inline-flex items-center gap-1 rounded-full p-1"
            style={{
              background: dark ? 'rgba(14,45,62,0.7)' : 'rgba(234,247,245,0.8)',
              border: dark ? '1px solid rgba(255,255,255,0.08)' : '1px solid rgba(80,201,213,0.18)',
              backdropFilter: 'blur(8px)',
            }}
          >
            <button
              type="button"
              onClick={() => setIsYearly(false)}
              className="relative rounded-full px-5 py-2 text-sm font-medium transition-all duration-300"
              style={{
                background: !isYearly ? (dark ? 'rgba(80,201,213,0.15)' : '#ffffff') : 'transparent',
                color: !isYearly ? (dark ? '#84d9e1' : '#0A1F2E') : (dark ? 'rgba(255,255,255,0.4)' : '#8DA4B0'),
                boxShadow: !isYearly ? (dark ? '0 2px 8px rgba(0,0,0,0.3)' : '0 2px 8px rgba(10,31,46,0.08)') : 'none',
              }}
            >
              Mensual
            </button>
            <button
              type="button"
              onClick={() => setIsYearly(true)}
              className="relative flex items-center gap-2 rounded-full px-5 py-2 text-sm font-medium transition-all duration-300"
              style={{
                background: isYearly ? (dark ? 'rgba(80,201,213,0.15)' : '#ffffff') : 'transparent',
                color: isYearly ? (dark ? '#84d9e1' : '#0A1F2E') : (dark ? 'rgba(255,255,255,0.4)' : '#8DA4B0'),
                boxShadow: isYearly ? (dark ? '0 2px 8px rgba(0,0,0,0.3)' : '0 2px 8px rgba(10,31,46,0.08)') : 'none',
              }}
            >
              Anual
              <span className="rounded-full px-2 py-0.5 text-[11px] font-bold" style={{ background: 'rgba(80,201,213,0.15)', color: '#50c9d5' }}>
                −{getMaxAnnualDiscountPercent()}%
              </span>
            </button>
          </div>
        </motion.div>

        {/* Cards grid */}
        <div className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-5 pt-6 md:grid-cols-3">
          {plans.map((plan, index) => {
            const { icon: Icon, label } = planMeta[plan.id];
            const price = getPlanPrice(plan, billingCycle);
            const pop = !!plan.popular;

            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: index * 0.1, ease: 'easeOut' }}
                className={`relative ${pop ? 'z-10' : ''}`}
              >
                {pop && (
                  <div className="absolute -top-4 left-1/2 z-20 -translate-x-1/2">
                    <span
                      className="flex items-center gap-1.5 rounded-full px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] shadow-lg"
                      style={{ background: 'linear-gradient(90deg, #50c9d5, #84d9e1)', color: '#071B2E' }}
                    >
                      <Sparkles className="h-3 w-3" strokeWidth={2.5} />
                      Recomendado
                    </span>
                  </div>
                )}

                <div
                  className="group relative flex flex-col overflow-hidden transition-all duration-500 hover:-translate-y-1.5"
                  style={pop ? {
                    borderRadius: '24px',
                    background: dark
                      ? 'linear-gradient(160deg, #0F3D4A 0%, #0A2B38 50%, #071B2E 100%)'
                      : 'linear-gradient(160deg, #0A2030 0%, #071B2E 100%)',
                    border: '1px solid rgba(80,201,213,0.3)',
                    boxShadow: '0 0 0 1px rgba(80,201,213,0.12), 0 24px 64px rgba(80,201,213,0.18), 0 8px 32px rgba(0,0,0,0.4)',
                    padding: '32px 28px 28px',
                  } : {
                    borderRadius: '20px',
                    background: dark
                      ? 'linear-gradient(145deg, #28292D 0%, #111214 100%)'
                      : 'linear-gradient(160deg, #F7FDFC 0%, #EDF8F6 100%)',
                    border: dark ? '1px solid rgba(255,255,255,0.09)' : '1px solid rgba(80,201,213,0.18)',
                    boxShadow: dark
                      ? '0 4px 28px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.04)'
                      : '0 8px 32px rgba(10,31,46,0.06), inset 0 1px 0 rgba(255,255,255,0.9)',
                    padding: '28px',
                  }}
                >
                  {pop && (
                    <>
                      <div className="pointer-events-none absolute -top-16 -left-16 h-40 w-40 rounded-full opacity-25" style={{ background: 'radial-gradient(circle, #50c9d5 0%, transparent 70%)' }} />
                      <div className="pointer-events-none absolute -bottom-12 -right-12 h-32 w-32 rounded-full opacity-15" style={{ background: 'radial-gradient(circle, #84d9e1 0%, transparent 70%)' }} />
                    </>
                  )}

                  {!pop && (
                    <div
                      className="pointer-events-none absolute inset-x-0 top-0 h-[2px] rounded-t-[20px]"
                      style={{ background: dark
                        ? 'linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent)'
                        : 'linear-gradient(90deg, transparent, rgba(80,201,213,0.35), transparent)' }}
                    />
                  )}

                  {/* Icon + label */}
                  <div className="mb-6 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div
                        className="flex h-10 w-10 items-center justify-center rounded-xl"
                        style={{
                          background: pop ? 'rgba(80,201,213,0.18)' : dark ? 'rgba(80,201,213,0.1)' : 'rgba(80,201,213,0.07)',
                          border: `1px solid ${pop ? 'rgba(80,201,213,0.38)' : dark ? 'rgba(80,201,213,0.18)' : 'rgba(80,201,213,0.15)'}`,
                        }}
                      >
                        <Icon className="h-5 w-5 text-[#50c9d5]" strokeWidth={1.8} />
                      </div>
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#50c9d5]">
                          {label}
                        </p>
                        <h3 className="text-lg font-bold leading-tight" style={{ color: pop ? '#ffffff' : dark ? '#E8F4FB' : '#0A1F2E', fontFamily: '"Syne", sans-serif' }}>
                          {plan.name}
                        </h3>
                      </div>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="mb-5">
                    <div className="flex items-end gap-1">
                      <span className="mb-1.5 text-sm font-medium" style={{ color: pop ? 'rgba(255,255,255,0.4)' : dark ? 'rgba(255,255,255,0.3)' : '#8DA4B0' }}>
                        {plan.desde ? 'Desde $' : '$'}
                      </span>
                      <AnimatePresence mode="wait">
                        <motion.span
                          key={`${plan.id}-${price}`}
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          transition={{ duration: 0.2 }}
                          className="text-[58px] font-bold leading-none tracking-tight"
                          style={{ color: pop ? '#ffffff' : dark ? '#E8F4FB' : '#0A1F2E', fontFamily: '"Syne", sans-serif' }}
                        >
                          {price}
                        </motion.span>
                      </AnimatePresence>
                      <div className="mb-2 flex flex-col">
                        <span className="text-xs font-medium leading-tight" style={{ color: pop ? 'rgba(255,255,255,0.35)' : dark ? 'rgba(255,255,255,0.25)' : '#8DA4B0' }}>
                          USD
                        </span>
                        <span className="text-xs font-medium leading-tight" style={{ color: pop ? 'rgba(255,255,255,0.35)' : dark ? 'rgba(255,255,255,0.25)' : '#8DA4B0' }}>
                          /mes
                        </span>
                      </div>
                    </div>
                    {/* El precio anual también es por mes: se agrega el total del año y el ahorro */}
                    {isYearly ? (
                      <>
                        <p className="mt-0.5 text-xs" style={{ color: pop ? 'rgba(255,255,255,0.38)' : dark ? 'rgba(255,255,255,0.28)' : '#8DA4B0' }}>
                          Facturado anualmente: <strong className="font-semibold">${getAnnualTotal(plan)} USD/año</strong>
                        </p>
                        <p className="mt-0.5 text-xs font-medium" style={{ color: '#50c9d5' }}>
                          Ahorras ${getAnnualSavings(plan)} USD al año
                        </p>
                      </>
                    ) : (
                      <p className="mt-0.5 text-xs" style={{ color: pop ? 'rgba(255,255,255,0.38)' : dark ? 'rgba(255,255,255,0.28)' : '#8DA4B0' }}>
                        Pagando anual baja a <strong className="font-semibold">${plan.yearlyPrice} USD/mes</strong>
                      </p>
                    )}
                  </div>

                  {/* Capacidad clave, para comparar de un vistazo (sale de planes-data.js) */}
                  <ul className="flex flex-wrap gap-1.5" style={{ margin: '0 0 18px', padding: 0, listStyle: 'none' }} aria-label="Capacidad del plan">
                    {capacidadCorta(index).map((c) => {
                      const CapIcon = CAP_ICONS[c.icon];
                      return (
                        <li key={c.texto} className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[12px] font-medium"
                          style={{ background: pop ? 'rgba(80,201,213,0.14)' : 'rgba(80,201,213,0.1)', color: pop ? '#E8F4FB' : dark ? '#cfe3ea' : '#1e737b', border: '1px solid rgba(80,201,213,0.25)' }}>
                          <CapIcon className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />{c.texto}
                        </li>
                      );
                    })}
                  </ul>

                  <p className="mb-6 text-sm leading-relaxed" style={{ color: pop ? 'rgba(255,255,255,0.5)' : dark ? 'rgba(255,255,255,0.42)' : '#4A6572' }}>
                    {plan.description}
                  </p>

                  <div className="mb-6 h-px w-full" style={{ background: pop ? 'rgba(80,201,213,0.18)' : dark ? 'rgba(255,255,255,0.07)' : 'rgba(15,23,42,0.07)' }} />

                  {/* Features: desde Pro se lee como "lo que ganas al subir" */}
                  {plan.incluye && (
                    <p className="mb-3 text-xs font-semibold uppercase tracking-[0.12em]" style={{ color: pop ? '#84d9e1' : dark ? '#84d9e1' : '#1e737b' }}>
                      Todo lo de {plan.incluye}, más:
                    </p>
                  )}
                  <ul className="mb-7 flex-1 space-y-2.5">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-center gap-3">
                        <span
                          className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full"
                          style={{
                            background: pop ? 'rgba(80,201,213,0.22)' : dark ? 'rgba(80,201,213,0.1)' : 'rgba(80,201,213,0.08)',
                            border: `1px solid ${pop ? 'rgba(80,201,213,0.45)' : 'rgba(80,201,213,0.22)'}`,
                          }}
                        >
                          <Check className="h-3 w-3 text-[#50c9d5]" strokeWidth={2.5} />
                        </span>
                        <span className="text-sm" style={{ color: pop ? 'rgba(255,255,255,0.8)' : dark ? 'rgba(255,255,255,0.55)' : '#4A6572' }}>
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <button
                    type="button"
                    onClick={() => handleSelectPlan(plan.id)}
                    className="group/btn relative flex w-full items-center justify-center gap-2 rounded-xl py-3.5 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5"
                    style={pop ? {
                      background: 'linear-gradient(135deg, #50c9d5 0%, #84d9e1 100%)',
                      color: '#071B2E',
                      boxShadow: '0 4px 20px rgba(80,201,213,0.45)',
                    } : {
                      background: dark ? 'rgba(80,201,213,0.08)' : 'rgba(80,201,213,0.06)',
                      border: `1px solid ${dark ? 'rgba(80,201,213,0.22)' : 'rgba(80,201,213,0.18)'}`,
                      color: '#50c9d5',
                    }}
                  >
                    <span>
                      {plan.id === 'basic'
                        ? 'Comenzar ahora'
                        : plan.id === 'pro'
                        ? 'Elegir Pro'
                        : 'Contactar ventas'}
                    </span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom note */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="text-center text-sm"
          style={{ marginTop: 56, color: dark ? 'rgba(255,255,255,0.28)' : '#8DA4B0' }}
        >
          {site.prueba.nuevos} días gratis para cuentas nuevas · {site.prueba.cambioPlan} días para probar un plan superior · Sin tarjeta de crédito
        </motion.p>

        {/* Planes en detalle y comparador en /planes */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="mt-6 flex justify-center"
        >
          <a
            href="/planes"
            className="group/more inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5"
            style={{ border: '1px solid rgba(80,201,213,0.45)', color: dark ? '#84d9e1' : '#1e737b', background: dark ? 'rgba(80,201,213,0.06)' : 'rgba(80,201,213,0.08)' }}
          >
            Ver planes en detalle
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover/more:translate-x-0.5 group-hover/more:-translate-y-0.5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
