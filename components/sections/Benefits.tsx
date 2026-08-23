'use client';

import Reveal from './Reveal';
import ScrollReveal from './ScrollReveal';
import { motion } from 'framer-motion';
import { LogIn, Upload, Settings, Check } from 'lucide-react';

function ArrowIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14M13 5l7 7-7 7" />
    </svg>
  );
}

const items = [
  {
    n: '01', t: 'Escalable sin fricciones',
    b: 'Desde una clínica pequeña hasta una red de centros, el sistema crece contigo sin necesidad de nuevas plataformas ni migraciones costosas.',
    tag: 'Crecimiento',
    viz: (
      <div className="bz bz-scale">
        <span className="bz-node n-1">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/></svg>
        </span>
        <span className="bz-line bl-1" />
        <span className="bz-node n-2">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/></svg>
        </span>
        <span className="bz-line bl-2" />
        <span className="bz-node n-3">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/></svg>
        </span>
        <span className="bz-line bl-3" />
        <span className="bz-node n-4 is-on">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/></svg>
        </span>
        <span className="bz-label" style={{ fontFamily: 'var(--font-mono, "JetBrains Mono", monospace)' }}>Red conectada</span>
      </div>
    )
  },
  {
    n: '02', t: 'Información centralizada',
    b: 'Accede a los datos que necesitas en tiempo real. Todo está conectado, organizado y accesible desde una sola plataforma.',
    tag: 'Datos',
    viz: (
      <div className="bz bz-data">
        <span className="bz-orb" />
        {Array.from({ length: 6 }).map((_, i) => (
          <span key={i} className={`bz-sat sat-${i + 1}`} />
        ))}
        <svg className="bz-orbit" viewBox="0 0 200 120" preserveAspectRatio="none">
          <ellipse cx="100" cy="60" rx="85" ry="36" stroke="rgba(84,197,197,0.3)" strokeWidth="1" fill="none" strokeDasharray="3 4" />
          <ellipse cx="100" cy="60" rx="60" ry="22" stroke="rgba(84,197,197,0.5)" strokeWidth="1" fill="none" strokeDasharray="3 4" />
        </svg>
      </div>
    )
  },
  {
    n: '03', t: 'Totalmente personalizable',
    b: 'Desde módulos hasta reportes, configura la plataforma según tus especialidades, roles de equipo y objetivos.',
    tag: 'Configuración',
    viz: (
      <div className="bz bz-custom">
        <span className="bz-tile t-1" />
        <span className="bz-tile t-2 is-on" />
        <span className="bz-tile t-3" />
        <span className="bz-tile t-4 is-on" />
        <span className="bz-tile t-5" />
        <span className="bz-tile t-6 is-on" />
        <span className="bz-cursor" />
      </div>
    )
  },
  {
    n: '04', t: 'Intuitivo y fácil de usar',
    b: 'Diseñado para que cualquier miembro del equipo lo entienda y use sin necesidad de capacitaciones complejas. Mayor facilidad, mejor adopción.',
    tag: 'UX',
    viz: (
      <div className="bz bz-easy">
        <div className="bz-tap">
          <span className="bz-finger" />
          <span className="bz-ripple" />
          <span className="bz-ripple bz-ripple-2" />
        </div>
        <div className="bz-steps">
          <span className="bz-step is-done">1</span>
          <span className="bz-step-line" />
          <span className="bz-step is-done">2</span>
          <span className="bz-step-line" />
          <span className="bz-step is-on">3</span>
        </div>
      </div>
    )
  },
  {
    n: '05', t: 'Adaptable a tu forma de trabajar',
    b: 'El software se ajusta a tus flujos de trabajo, no al revés. Funciona en cualquier dispositivo y se adapta a tu operación diaria.',
    tag: 'Multi-dispositivo',
    viz: (
      <div className="bz bz-devices">
        <span className="bz-dv bz-dv-laptop"><span className="bz-screen" /></span>
        <span className="bz-dv bz-dv-tablet"><span className="bz-screen" /></span>
        <span className="bz-dv bz-dv-phone"><span className="bz-screen" /></span>
        <span className="bz-sync" style={{ fontFamily: 'var(--font-mono, "JetBrains Mono", monospace)' }}>↻ sync</span>
      </div>
    )
  },
  {
    n: '06', t: 'Seguridad clínica robusta',
    b: 'Protección de datos con estándares médicos, cifrado de extremo a extremo, control de accesos y cumplimiento normativo.',
    tag: 'Protección',
    viz: (
      <div className="bz bz-sec">
        <svg viewBox="0 0 80 80" fill="none" className="bz-shield">
          <path d="M40 8L66 18v22c0 14-11 26-26 30-15-4-26-16-26-30V18L40 8z" stroke="#54C5C5" strokeWidth="1.5" fill="rgba(84,197,197,0.06)" />
          <path d="M30 40l8 8 14-14" stroke="#54C5C5" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span className="bz-lock" style={{ fontFamily: 'var(--font-mono, "JetBrains Mono", monospace)' }}>AES-256</span>
        <span className="bz-pulse-ring" />
        <span className="bz-pulse-ring bz-pulse-ring-2" />
      </div>
    )
  }
];

const steps = [
  {
    icon: LogIn,
    step: 'Paso 1',
    title: 'Elige tu plan',
    description: 'Selecciona la opción que mejor se adapte a tu clínica.',
    color: '#3B82F6',
    bgColor: 'rgba(59, 130, 246, 0.1)',
  },
  {
    icon: Upload,
    step: 'Paso 2',
    title: 'Completa tus datos',
    description: 'Déjanos la información necesaria para preparar tu alta.',
    color: '#8B5CF6',
    bgColor: 'rgba(139, 92, 246, 0.1)',
  },
  {
    icon: Settings,
    step: 'Paso 3',
    title: 'Realiza el pago',
    description: 'Confirma tu plan y completa el pago de forma segura.',
    color: '#F59E0B',
    bgColor: 'rgba(245, 158, 11, 0.1)',
  },
  {
    icon: Check,
    step: 'Terminado',
    title: 'Activamos tu clínica',
    description: 'Habilitamos Zensya para que empieces a usarlo con tu equipo.',
    color: '#54C5C5',
    bgColor: 'rgba(84, 197, 197, 0.1)',
  },
];

export default function Benefits() {
  return (
    <section className="sec" id="beneficios">
      <div className="container mx-auto px-6">
        <div className="sec-head">
          <ScrollReveal>
            <div className="eyebrow"><span className="dot" />Beneficios</div>
          </ScrollReveal>
          <ScrollReveal delay={0.08}>
            <h2 className="sec-title">
              Descubre una nueva era de <em className="serif-italic">excelencia operativa</em>.
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.16}>
            <p className="sec-intro mx-auto max-w-xl">
              Lleva tu clínica al siguiente nivel con soluciones que mejoran tu eficiencia operativa y fomentan la innovación en cada etapa del proceso asistencial.
            </p>
          </ScrollReveal>
        </div>

        <div className="bens-grid">
          {items.map((item, i) => (
            <Reveal key={item.n} delay={(i % 3) * 80} className={`benx benx-${i + 1}`}>
              <div className="benx-top">
                <span className="benx-tag">{item.tag}</span>
                <span className="benx-num">{item.n}</span>
              </div>
              <div className="benx-viz">{item.viz}</div>
              <div className="benx-foot">
                <h3 className="benx-t">{item.t}</h3>
                <p className="benx-b">{item.b}</p>
              </div>
              <div className="benx-arrow"><ArrowIcon /></div>
            </Reveal>
          ))}
        </div>

        {/* ── Pasos para comenzar (fusionado) ─────────────────────── */}
        <div style={{ marginTop: 96 }}>
          <ScrollReveal>
            <div className="text-center mb-12">
              <span className="mb-4 inline-block rounded-full border border-[#54C5C5]/20 bg-[#54C5C5]/5 px-4 py-1.5 text-[13px] font-medium text-[#54C5C5]">
                Cómo empezar
              </span>
              <h2 className="mb-4 text-4xl font-bold tracking-tight text-[#0A1F2E] dark:text-white md:text-5xl">
                Cuatro pasos para comenzar
              </h2>
              <p className="mx-auto max-w-xl text-lg text-[#4A6572] dark:text-white/50">
                Contratar y comenzar a usar Zensya es rápido y sencillo
              </p>
            </div>
          </ScrollReveal>

          <div className="mx-auto max-w-6xl">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
              {steps.map((step, index) => (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.12, ease: 'easeOut' }}
                  className="group relative"
                >
                  {index < steps.length - 1 && (
                    <div className="absolute -right-3 top-12 hidden h-[2px] w-6 bg-gradient-to-r from-[#CBD8DE] to-transparent lg:block" />
                  )}

                  <div className="card-3d flex h-full flex-col p-6 text-center md:p-8">
                    <div
                      className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110"
                      style={{ backgroundColor: step.bgColor }}
                    >
                      <step.icon className="h-7 w-7" style={{ color: step.color }} />
                    </div>

                    <span
                      className="mb-3 text-sm font-bold uppercase tracking-widest"
                      style={{ color: step.color }}
                    >
                      {step.step}
                    </span>

                    <h3 className="mb-3 text-xl font-bold text-[#111827] dark:text-white">{step.title}</h3>
                    <p className="text-base leading-relaxed text-[#6B7280] dark:text-white/50">{step.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
