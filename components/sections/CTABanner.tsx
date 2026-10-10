'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useHeroTheme } from '@/lib/hero-theme';

export default function CTABanner() {
  const { heroTheme } = useHeroTheme();
  const dark = heroTheme === 'dark';

  return (
    <section className="py-24">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="relative overflow-hidden rounded-[2rem] p-12 md:p-20"
          style={{
            background: dark
              ? 'linear-gradient(135deg, #040E1C 0%, #071B2E 60%, #0A1F2E 100%)'
              : 'linear-gradient(135deg, #F0FAF9 0%, #E8F6F4 55%, #F5FBFA 100%)',
            border: dark
              ? '1px solid rgba(84,197,197,0.22)'
              : '1px solid rgba(84,197,197,0.22)',
            boxShadow: dark
              ? '0 0 80px rgba(84,197,197,0.08), inset 0 0 60px rgba(84,197,197,0.04)'
              : '0 8px 48px rgba(84,197,197,0.10), 0 1px 3px rgba(10,31,46,0.05)',
          }}
        >
          {/* Top-right teal glow */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{ background: 'radial-gradient(ellipse 60% 50% at 90% 10%, rgba(84,197,197,0.14), transparent)' }}
          />
          {/* Bottom-left secondary glow */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{ background: 'radial-gradient(ellipse 45% 40% at 5% 90%, rgba(84,197,197,0.07), transparent)' }}
          />
          {/* Faint horizontal scan line */}
          <div
            className="pointer-events-none absolute left-0 right-0"
            style={{ top: '38%', height: 1, background: 'linear-gradient(90deg, transparent, rgba(84,197,197,0.12), transparent)' }}
          />

          <div className="relative z-10 mx-auto max-w-3xl text-center">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <span
                className="mb-6 inline-block rounded-full px-4 py-1.5 text-sm font-medium"
                style={{
                  background: 'rgba(84,197,197,0.12)',
                  border: '1px solid rgba(84,197,197,0.28)',
                  color: '#7FD8D8',
                  letterSpacing: '0.03em',
                }}
              >
                Listo para comenzar
              </span>
            </motion.div>

            {/* Heading */}
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="mb-6 text-4xl font-bold tracking-tight md:text-5xl"
              style={{ color: dark ? 'white' : '#0A1F2E' }}
            >
              Transforma tu clínica{' '}
              <span className="bg-gradient-to-r from-[#54C5C5] to-[#7FD8D8] bg-clip-text text-transparent">
                hoy mismo
              </span>
            </motion.h2>

            {/* Subtext */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="mb-10 text-lg"
              style={{ color: dark ? 'rgba(255,255,255,0.58)' : '#4A6572' }}
            >
              Únete a más de 1.000 clínicas que ya optimizaron su gestión con Zensya
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="flex flex-wrap items-center justify-center gap-4"
            >
              <a
                href="#contacto"
                className="group inline-flex h-12 items-center gap-2 rounded-full px-8 text-base font-semibold transition-all duration-300 hover:-translate-y-0.5"
                style={{ background: '#54C5C5', color: '#0A1F2E', boxShadow: '0 0 28px rgba(84,197,197,0.35)' }}
              >
                <span>Regístrate ahora</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href="#precios"
                className="inline-flex h-12 items-center rounded-full px-8 text-base font-semibold transition-all duration-300"
                style={dark
                  ? { border: '1px solid rgba(255,255,255,0.18)', background: 'rgba(255,255,255,0.06)', color: 'rgba(255,255,255,0.78)' }
                  : { border: '1px solid rgba(10,31,46,0.18)', background: 'rgba(10,31,46,0.05)', color: '#0A1F2E' }
                }
              >
                Ver precios
              </a>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
