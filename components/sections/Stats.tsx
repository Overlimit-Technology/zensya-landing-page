'use client';

import { motion } from 'framer-motion';
import { Zap, Monitor } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

export default function Stats() {
  const features = [
    {
      title: 'Automatización inteligente',
      description:
        'Ahorra tiempo con flujos automáticos que optimizan la gestión de pacientes, agendas y recordatorios sin intervención manual.',
      icon: Zap,
      color: '#F59E0B',
      bgColor: 'rgba(245, 158, 11, 0.1)',
    },
    {
      title: 'Funciona en cualquier dispositivo',
      description:
        'Accede y gestiona tu clínica desde cualquier lugar. Toda la información disponible desde cualquier dispositivo sin interrupciones.',
      icon: Monitor,
      color: '#3B82F6',
      bgColor: 'rgba(59, 130, 246, 0.1)',
    },
  ];

  return (
    <section className="py-20">
      <div className="container mx-auto px-6">
        <ScrollReveal>
          <div className="mb-10 text-center">
            <span className="mb-4 inline-block rounded-full border border-[#54C5C5]/20 bg-[#54C5C5]/5 px-4 py-1.5 text-[13px] font-medium text-[#54C5C5]">
              Por qué elegirnos
            </span>
            <h2 className="mb-4 text-4xl font-bold tracking-tight text-[#0A1F2E] md:text-5xl">
              Resultados reales para tu clínica
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-[#4A6572]">
              Clínicas que confían en Zensya mejoran su eficiencia desde el primer día
            </p>
          </div>
        </ScrollReveal>

        <div className="mx-auto grid max-w-4xl gap-5 md:grid-cols-2">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.12, ease: 'easeOut' }}
            >
              <div className="card-3d group flex h-full flex-col p-6 md:p-8">
                <div
                  className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110"
                  style={{ backgroundColor: feature.bgColor }}
                >
                  <feature.icon className="h-6 w-6" style={{ color: feature.color }} />
                </div>
                <h3 className="mb-2 text-xl font-semibold text-[#0A1F2E]">{feature.title}</h3>
                <p className="text-base leading-relaxed text-[#4A6572]">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
