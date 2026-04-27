'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import ScrollReveal from './ScrollReveal';
import {
  TrendingUp,
  Database,
  Palette,
  Smile,
  Layers,
  Lock,
} from 'lucide-react';

const tags = [
  'Máxima Seguridad',
  'Personalizable',
  'Facil de usar',
  'Automatiza procesos',
  'Información centralizada',
];

const benefits = [
  {
    icon: TrendingUp,
    title: 'Escalable sin fricciones',
    description:
      'Desde una clínica pequeña hasta una red de centros, el sistema crece contigo sin necesidad de nuevas plataformas ni migraciones costosas.',
  },
  {
    icon: Database,
    title: 'Información centralizada y util',
    description:
      'Accede a los datos que necesitas en tiempo real. Todo esta conectado, organizado y accesible desde una sola plataforma.',
  },
  {
    icon: Palette,
    title: 'Totalmente personalizable',
    description:
      'Desde modulos hasta reportes, puedes configurar la plataforma segun tus especialidades, roles de equipo y objetivos de gestión.',
  },
  {
    icon: Smile,
    title: 'Intuitivo y facil de usar',
    description:
      'Diseñado para que cualquier miembro del equipo lo entienda y use sin necesidad de capacitaciones complejas. A mayor facilidad, mejor adopcion.',
  },
  {
    icon: Layers,
    title: 'Adaptable a tu forma de trabajar',
    description:
      'El software se ajusta a tus flujos de trabajo, no al reves. Funciona en cualquier dispositivo y se adapta a tu operación diaria.',
  },
  {
    icon: Lock,
    title: 'Seguridad clínica robusta',
    description:
      'Proteccion de datos con estandares medicos, cifrado de extremo a extremo, control de accesos y cumplimiento normativo.',
  },
];

export default function Benefits() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center'],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <section className="py-24" id="beneficios" ref={containerRef}>
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[42%_1fr] lg:gap-20">
          {/* Left column – STICKY */}
          <div className="lg:sticky lg:top-[104px] lg:self-start">
            <ScrollReveal>
              <span className="mb-4 inline-block rounded-full border border-[#54C5C5]/20 bg-[#54C5C5]/5 px-4 py-1.5 text-sm font-medium text-[#54C5C5]">
                Beneficios
              </span>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h2 className="mb-5 text-4xl font-bold leading-[1.15] tracking-tight text-[#0A1F2E] md:text-5xl">
                Descubra una nueva era de excelencia operativa e innovacion Para tu clínica.
              </h2>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <p className="mb-8 text-lg leading-relaxed text-[#4A6572]">
                Lleva tu clínica al siguiente nivel con soluciones que mejoran tu eficiencia operativa y fomentan tu innovacion en cada etapa del proceso asistencial.
              </p>
            </ScrollReveal>

            {/* Tags */}
            <ScrollReveal delay={0.3}>
              <div className="flex flex-wrap gap-2.5">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[#54C5C5]/15 bg-[#54C5C5]/5 px-4 py-1.5 text-sm font-medium text-[#0E5F5F] transition-all duration-300 hover:bg-[#54C5C5]/10 hover:border-[#54C5C5]/25"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </ScrollReveal>
          </div>

          {/* Right column – scrolls normally */}
          <div className="relative">
            {/* Vertical teal line – animated with scroll */}
            <motion.div
              className="absolute bottom-6 left-[19px] top-6 hidden w-[2px] bg-gradient-to-b from-[#54C5C5] via-[#54C5C5]/60 to-[#54C5C5]/20 lg:block"
              style={{ height: lineHeight }}
            />

            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                  ease: 'easeOut',
                }}
                className="group"
              >
                <div className="flex gap-5 py-6 lg:gap-6">
                  {/* Dot + icon */}
                  <div className="hidden shrink-0 flex-col items-center lg:flex">
                    <div className="relative z-10 flex h-10 w-10 items-center justify-center rounded-xl bg-white shadow-[0_2px_8px_rgba(84,197,197,0.15)] ring-1 ring-[rgba(84,197,197,0.2)] transition-all duration-300 group-hover:shadow-[0_4px_16px_rgba(84,197,197,0.25)] group-hover:ring-[rgba(84,197,197,0.35)]">
                      <benefit.icon className="h-5 w-5 text-[#54C5C5]" />
                    </div>
                  </div>

                  {/* Text */}
                  <div className="flex-1">
                    <div className="mb-1 flex items-center gap-3">
                      {/* Mobile icon */}
                      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[rgba(84,197,197,0.1)] lg:hidden">
                        <benefit.icon className="h-3.5 w-3.5 text-[#54C5C5]" />
                      </div>
                      <h3 className="text-xl font-semibold text-[#0A1F2E] transition-colors duration-300 group-hover:text-[#54C5C5]">
                        {benefit.title}
                      </h3>
                    </div>
                    <p className="text-[15px] leading-relaxed text-[#4A6572] lg:pl-0">
                      {benefit.description}
                    </p>
                  </div>
                </div>

                {/* Divider */}
                {index < benefits.length - 1 && (
                  <div className="ml-0 h-px bg-[#E8F0F4] lg:ml-[32px]" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
