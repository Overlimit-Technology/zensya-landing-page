'use client';

import { motion } from 'framer-motion';
import { Plus, ArrowUpRight } from 'lucide-react';

export default function CTABanner() {
  return (
    <section className="py-24">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="relative overflow-hidden rounded-[2rem] bg-[#0A1F2E] p-12 md:p-20"
        >
          {/* Decorative background elements */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(84,197,197,0.15),transparent_60%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(127,216,216,0.1),transparent_60%)]" />
          <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-[#54C5C5]/10 blur-[100px]" />
          <div className="absolute -bottom-20 -left-20 h-80 w-80 rounded-full bg-[#7FD8D8]/10 blur-[100px]" />

          {/* Grid pattern overlay */}
          <div
            className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)',
              backgroundSize: '24px 24px',
            }}
          />

          <div className="relative z-10 mx-auto max-w-3xl text-center">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <span className="mb-6 inline-block rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-sm font-medium text-white/80 backdrop-blur-sm">
                Listo para comenzar
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="mb-6 text-4xl font-bold tracking-tight text-white md:text-5xl"
            >
              Transforma tu clínica{' '}
              <span className="bg-gradient-to-r from-[#54C5C5] to-[#7FD8D8] bg-clip-text text-transparent">
                hoy mismo
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="mb-10 text-lg text-white/70"
            >
              Únete a mas de 1,000 clinicas que ya optimizaron su gestión con Zensya
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="flex flex-wrap items-center justify-center gap-4"
            >
              <a
                href="#contacto"
                className="btn-glow btn-glow-teal group relative inline-flex h-14 items-center gap-2.5 rounded-full bg-[#54C5C5] px-8 text-base font-semibold text-white"
              >
                <span>Registrate ahora</span>
                <span className="relative h-4 w-4 overflow-hidden">
                  <Plus className="absolute inset-0 h-4 w-4 transition-all duration-300 ease-out group-hover:-translate-y-full group-hover:opacity-0" />
                  <ArrowUpRight className="absolute inset-0 h-4 w-4 translate-y-full opacity-0 transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100" />
                </span>
              </a>
              <a
                href="#precios"
                className="btn-glow btn-glow-outline inline-flex h-14 items-center rounded-full bg-white/10 px-8 text-base font-semibold text-[#54C5C5] backdrop-blur-sm"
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
