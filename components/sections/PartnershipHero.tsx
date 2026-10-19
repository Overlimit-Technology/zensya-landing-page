'use client';

import { motion } from 'framer-motion';
import { ArrowDown, Handshake } from 'lucide-react';
import { useHeroTheme } from '@/lib/hero-theme';
import { partnerTypes } from '@/lib/partnership';

export default function PartnershipHero() {
  const { heroTheme } = useHeroTheme();
  const dark = heroTheme === 'dark';

  return (
    <section className="relative overflow-hidden pb-20 pt-4">
      {/* Resplandor ambiental */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-[560px] w-[900px] -translate-x-1/2 opacity-[0.1]"
        style={{ background: 'radial-gradient(ellipse at top, #54C5C5 0%, transparent 65%)' }}
      />

      <div className="container relative z-10 mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-[13px] font-medium text-primary">
            <Handshake className="h-3.5 w-3.5" />
            Programa de Partnership
          </div>

          <h1 className="text-4xl font-bold leading-[1.1] tracking-tight md:text-6xl">
            Crece con nosotros,{' '}
            <em className="font-serif italic text-primary">no para nosotros</em>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Si trabajas con clínicas y centros de salud en Chile, hay una forma de sumar
            Zensya a lo que ya haces. Referir, revender, integrar tu software o firmar un
            convenio gremial: cuatro caminos, un mismo equipo detrás.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="#postular"
              className="group inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-base font-semibold transition-all duration-300 hover:-translate-y-0.5"
              style={{
                background: '#54C5C5',
                color: '#0A1F2E',
                boxShadow: '0 0 32px rgba(84,197,197,0.30)',
              }}
            >
              Postular al programa
              <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
            </a>
            <a
              href="#modalidades"
              className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-base font-semibold transition-all duration-300 hover:-translate-y-0.5"
              style={{
                background: dark ? 'rgba(255,255,255,0.06)' : 'rgba(84,197,197,0.07)',
                border: dark ? '1px solid rgba(255,255,255,0.14)' : '1px solid rgba(84,197,197,0.25)',
                color: dark ? '#E8F4FB' : '#2A9090',
              }}
            >
              Ver las modalidades
            </a>
          </div>

          {/* Resumen de modalidades */}
          <div className="mt-14 flex flex-wrap items-center justify-center gap-2.5">
            {partnerTypes.map((type, index) => (
              <motion.span
                key={type.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.08 }}
                className="rounded-full px-4 py-2 text-sm font-medium"
                style={{
                  background: dark ? 'rgba(84,197,197,0.09)' : 'rgba(84,197,197,0.08)',
                  border: dark ? '1px solid rgba(84,197,197,0.2)' : '1px solid rgba(84,197,197,0.22)',
                  color: dark ? '#7FD8D8' : '#2A9090',
                }}
              >
                {type.label}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
