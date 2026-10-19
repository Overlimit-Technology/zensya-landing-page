'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight, Handshake, Users, Store, Plug, Building } from 'lucide-react';
import { useHeroTheme } from '@/lib/hero-theme';

const modalities = [
  { icon: Users, label: 'Referidor', desc: 'Presentas, nosotros cerramos' },
  { icon: Store, label: 'Revendedor', desc: 'Zensya en tu catálogo' },
  { icon: Plug, label: 'Integrador', desc: 'Conectas tu software vía FHIR' },
  { icon: Building, label: 'Gremio', desc: 'Convenio para tus socios' },
];

/**
 * Apartado del programa de partnership en la landing.
 * Es el teaser: el detalle completo vive en /partnership.
 */
export default function PartnershipTeaser() {
  const { heroTheme } = useHeroTheme();
  const dark = heroTheme === 'dark';

  return (
    <section className="relative overflow-hidden py-24" id="partnership">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_45%_at_50%_50%,rgba(84,197,197,0.07),transparent)]"
      />

      <div className="container relative z-10 mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="mx-auto max-w-6xl overflow-hidden rounded-[2rem] p-10 md:p-14"
          style={{
            background: dark
              ? 'linear-gradient(150deg, #0F3D4A 0%, #0A2B38 45%, #071B2E 100%)'
              : 'linear-gradient(150deg, #0A2030 0%, #071B2E 100%)',
            border: '1px solid rgba(84,197,197,0.28)',
            boxShadow:
              '0 0 0 1px rgba(84,197,197,0.1), 0 24px 70px rgba(84,197,197,0.14), 0 8px 32px rgba(0,0,0,0.34)',
          }}
        >
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.05fr_1fr]">
            {/* Texto */}
            <div>
              <div
                className="mb-5 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[13px] font-medium"
                style={{
                  background: 'rgba(84,197,197,0.12)',
                  border: '1px solid rgba(84,197,197,0.3)',
                  color: '#7FD8D8',
                }}
              >
                <Handshake className="h-3.5 w-3.5" />
                Programa de Partnership
              </div>

              <h2 className="text-3xl font-bold leading-tight tracking-tight text-white md:text-4xl">
                ¿Trabajas con clínicas?{' '}
                <em className="font-serif italic text-[#7FD8D8]">Trabajemos juntos</em>
              </h2>

              <p className="mt-5 max-w-lg text-base leading-relaxed text-white/55">
                Abrimos el programa a quienes ya están en el sector salud: consultoras
                de TI, proveedores, colegios profesionales y software que necesita
                conversar con una ficha clínica. Cuatro modalidades, condiciones a
                conversar y soporte técnico real detrás.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/partnership"
                  className="group inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-base font-semibold transition-all duration-300 hover:-translate-y-0.5"
                  style={{
                    background: 'linear-gradient(135deg, #54C5C5 0%, #7FD8D8 100%)',
                    color: '#071B2E',
                    boxShadow: '0 4px 20px rgba(84,197,197,0.42)',
                  }}
                >
                  Conocer el programa
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
                <Link
                  href="/partnership#postular"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-7 py-3.5 text-base font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/[0.12]"
                >
                  Postular ahora
                </Link>
              </div>
            </div>

            {/* Modalidades */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {modalities.map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: 0.15 + index * 0.08 }}
                  className="rounded-2xl p-5"
                  style={{
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(84,197,197,0.16)',
                  }}
                >
                  <div
                    className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg"
                    style={{
                      background: 'rgba(84,197,197,0.14)',
                      border: '1px solid rgba(84,197,197,0.28)',
                    }}
                  >
                    <item.icon className="h-4 w-4 text-[#7FD8D8]" strokeWidth={1.9} />
                  </div>
                  <p className="text-sm font-semibold text-white">{item.label}</p>
                  <p className="mt-1 text-xs leading-relaxed text-white/45">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
