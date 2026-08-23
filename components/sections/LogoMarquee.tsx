'use client';

import { motion } from 'framer-motion';

export default function LogoMarquee() {
  const logos = [
    'Clinica San Juan',
    'Hospital Central',
    'Signum',
    'Vectra Health',
    'Optimed',
    'MediCenter',
    'VitaCare',
  ];

  return (
    <section className="relative overflow-hidden bg-transparent pb-16 pt-16">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-[linear-gradient(180deg,rgba(234,247,245,0)_0%,rgba(255,255,255,0.18)_62%,rgba(255,255,255,0)_100%)]" />
      <div className="container mx-auto px-6">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-8 text-center text-base font-medium text-slate-400"
        >
          Únete a las clínicas que decidieron mejorar su gestión
        </motion.p>
      </div>

      <div className="logo-marquee-outer relative left-1/2 w-screen -translate-x-1/2 overflow-hidden">
        <div className="flex w-max animate-marquee whitespace-nowrap">
          {[...logos, ...logos].map((logo, index) => (
            <div
              key={index}
              className="mx-6 inline-flex items-center gap-3 px-5 py-2.5"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[rgba(84,197,197,0.08)]">
                <span className="text-sm font-bold text-[#54C5C5]">{logo.charAt(0)}</span>
              </span>
              <span className="text-[1.1rem] font-semibold tracking-[-0.01em] text-slate-400 transition-colors duration-500 hover:text-[#0A1F2E] dark:hover:text-white">
                {logo}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
