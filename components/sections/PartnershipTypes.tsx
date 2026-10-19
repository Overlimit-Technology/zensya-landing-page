'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Check, Users, Store, Plug, Building } from 'lucide-react';
import { useHeroTheme } from '@/lib/hero-theme';
import { partnerTypes, type PartnerTypeId } from '@/lib/partnership';

const icons: Record<PartnerTypeId, typeof Users> = {
  referidor: Users,
  revendedor: Store,
  integrador: Plug,
  gremio: Building,
};

export default function PartnershipTypes() {
  const { heroTheme } = useHeroTheme();
  const dark = heroTheme === 'dark';

  return (
    <section className="relative py-24" id="modalidades">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="mb-14 text-center"
        >
          <span className="mb-4 inline-block rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-[13px] font-medium text-primary">
            Modalidades
          </span>
          <h2 className="mb-3 text-4xl font-bold tracking-tight md:text-5xl">
            Cuatro formas de{' '}
            <em className="font-serif italic text-primary">trabajar juntos</em>
          </h2>
          <p className="mx-auto max-w-xl text-lg text-muted-foreground">
            Cada modalidad pide algo distinto y entrega algo distinto. Mira cuál se
            parece a lo que ya haces.
          </p>
        </motion.div>

        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-5 lg:grid-cols-2">
          {partnerTypes.map((type, index) => {
            const Icon = icons[type.id];

            return (
              <motion.div
                key={type.id}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: index * 0.08, ease: 'easeOut' }}
                className="flex flex-col rounded-[22px] p-7 transition-all duration-500 hover:-translate-y-1"
                style={{
                  background: dark
                    ? 'linear-gradient(145deg, #0E2D3E 0%, #0A1F2E 100%)'
                    : 'linear-gradient(160deg, #F7FDFC 0%, #EDF8F6 100%)',
                  border: dark
                    ? '1px solid rgba(255,255,255,0.07)'
                    : '1px solid rgba(84,197,197,0.18)',
                  boxShadow: dark
                    ? '0 4px 28px rgba(0,0,0,0.4)'
                    : '0 8px 32px rgba(10,31,46,0.06)',
                }}
              >
                {/* Cabecera */}
                <div className="mb-5 flex items-start gap-4">
                  <div
                    className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl"
                    style={{
                      background: 'rgba(84,197,197,0.12)',
                      border: '1px solid rgba(84,197,197,0.25)',
                    }}
                  >
                    <Icon className="h-5 w-5 text-primary" strokeWidth={1.8} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold leading-tight">{type.title}</h3>
                    <p className="mt-1 text-xs font-medium uppercase tracking-[0.1em] text-primary">
                      {type.audience}
                    </p>
                  </div>
                </div>

                <p className="mb-6 text-sm leading-relaxed text-muted-foreground">
                  {type.description}
                </p>

                <div
                  className="mb-6 h-px w-full"
                  style={{
                    background: dark ? 'rgba(255,255,255,0.07)' : 'rgba(15,23,42,0.07)',
                  }}
                />

                {/* Qué aporta cada parte */}
                <div className="mb-6 grid flex-1 grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.12em] text-muted-foreground">
                      Lo que aportas
                    </p>
                    <ul className="space-y-2">
                      {type.youBring.map((item) => (
                        <li key={item} className="flex gap-2.5 text-sm leading-snug">
                          <ArrowRight
                            className="mt-1 h-3.5 w-3.5 flex-shrink-0 text-primary"
                            strokeWidth={2.2}
                          />
                          <span className="text-muted-foreground">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.12em] text-primary">
                      Lo que entrega Zensya
                    </p>
                    <ul className="space-y-2">
                      {type.weBring.map((item) => (
                        <li key={item} className="flex gap-2.5 text-sm leading-snug">
                          <span
                            className="mt-0.5 flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full"
                            style={{
                              background: 'rgba(84,197,197,0.18)',
                              border: '1px solid rgba(84,197,197,0.38)',
                            }}
                          >
                            <Check className="h-2.5 w-2.5 text-primary" strokeWidth={3} />
                          </span>
                          <span className="text-muted-foreground">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Condiciones económicas — sólo si están definidas en lib/partnership.ts */}
                {type.terms ? (
                  <div
                    className="rounded-xl px-4 py-3 text-sm font-medium"
                    style={{
                      background: 'rgba(84,197,197,0.08)',
                      border: '1px solid rgba(84,197,197,0.2)',
                      color: dark ? '#7FD8D8' : '#2A9090',
                    }}
                  >
                    {type.terms}
                  </div>
                ) : (
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    Las condiciones económicas se definen caso a caso en la primera
                    conversación, según el volumen y el alcance.
                  </p>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
