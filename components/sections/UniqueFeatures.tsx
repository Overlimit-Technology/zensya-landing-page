'use client';

import { motion } from 'framer-motion';
import { Plug, FileText, Receipt, Zap, Brain, ShieldCheck } from 'lucide-react';

const features = [
  {
    icon: Plug,
    title: 'Integracion sin esfuerzo',
    description:
      'Conecta con tus herramientas favoritas en minutos sin necesidad de codigo.',
    color: '#00BFB3',
    bgColor: 'rgba(0, 191, 179, 0.1)',
  },
  {
    icon: FileText,
    title: 'Reportes inteligentes',
    description:
      'Genera informes detallados automaticamente con analisis impulsados por IA.',
    color: '#3B82F6',
    bgColor: 'rgba(59, 130, 246, 0.1)',
  },
  {
    icon: Receipt,
    title: 'Boletas y cotizaciones',
    description:
      'Sistema de facturacion integrado que simplifica tus finanzas clinicas.',
    color: '#8B5CF6',
    bgColor: 'rgba(139, 92, 246, 0.1)',
  },
  {
    icon: Zap,
    title: 'Automatiza tu flujo',
    description:
      'Automatiza tareas repetitivas y enfocate en lo que realmente importa.',
    color: '#F59E0B',
    bgColor: 'rgba(245, 158, 11, 0.1)',
  },
  {
    icon: Brain,
    title: 'IA que simplifica',
    description:
      'Inteligencia artificial que te ayuda con diagnosticos y decisiones clinicas.',
    color: '#EC4899',
    bgColor: 'rgba(236, 72, 153, 0.1)',
  },
  {
    icon: ShieldCheck,
    title: 'Seguridad avanzada',
    description:
      'Cifrado de extremo a extremo y cumplimiento con regulaciones medicas.',
    color: '#10B981',
    bgColor: 'rgba(16, 185, 129, 0.1)',
  },
];

export default function UniqueFeatures() {
  return (
    <section className="py-24">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="mb-16 text-center"
        >
          <span className="mb-4 inline-block rounded-full border border-[#CBD8DE]/60 bg-white/80 px-4 py-1.5 text-sm font-medium text-[#4A6572]">
            Caracteristicas unicas
          </span>
          <h2 className="mb-4 text-4xl font-bold tracking-tight text-[#0A1F2E] md:text-5xl">
            Caracteristicas unicas que marcan la diferencia
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-[#4A6572]">
            Funciones avanzadas que nos diferencian y potencian tu clinica
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => {
            const fromLeft = index % 2 === 0;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, x: fromLeft ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                  ease: 'easeOut',
                }}
              >
                <div className="card-3d group flex h-full flex-col p-5 text-center md:p-7">
                  <div
                    className="mx-auto mb-4 flex h-10 w-10 items-center justify-center rounded-full transition-transform duration-300 group-hover:scale-110"
                    style={{ backgroundColor: feature.bgColor }}
                  >
                    <feature.icon
                      className="h-5 w-5"
                      style={{ color: feature.color }}
                    />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold text-[#111827]">
                    {feature.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#6B7280]">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
