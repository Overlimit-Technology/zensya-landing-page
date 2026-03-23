'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';

export default function CTABanner() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl border border-sky-100/70 bg-gradient-to-r from-sky-500 via-sky-400 to-cyan-400 p-12 text-white shadow-[0_30px_80px_rgba(14,165,233,0.25)] md:p-16"
        >
          <div className="absolute inset-0 bg-gradient-radial from-white/20 via-transparent to-transparent" />

          <div className="relative z-10 mx-auto max-w-3xl text-center">
            <h2 className="mb-6 text-4xl font-bold md:text-5xl">Transforma tu clinica hoy mismo</h2>
            <p className="mb-8 text-xl text-white/90">
              Unete a mas de 1,000 clinicas que ya optimizaron su gestion con Zensya
            </p>
            <Button
              asChild
              size="lg"
              className="h-14 rounded-full bg-white px-8 text-lg text-sky-600 hover:bg-slate-100"
            >
              <a href="#contacto">Registrate ahora</a>
            </Button>
          </div>

          <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-white/25 blur-3xl" />
          <div className="absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-cyan-300/40 blur-3xl" />
        </motion.div>
      </div>
    </section>
  );
}
