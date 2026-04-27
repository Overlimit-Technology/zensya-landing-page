'use client';

import { motion } from 'framer-motion';
import { LogIn, Upload, Settings, Check } from 'lucide-react';

export default function HowToUse() {
  const steps = [
    {
      icon: LogIn,
      step: 'Paso 1',
      title: 'Elige tu plan',
      description: 'Selecciona la opcion que mejor se adapte a tu clínica.',
      color: '#3B82F6',
      bgColor: 'rgba(59, 130, 246, 0.1)',
    },
    {
      icon: Upload,
      step: 'Paso 2',
      title: 'Completa tus datos',
      description: 'Dejanos la Información necesaria para preparar tu alta.',
      color: '#8B5CF6',
      bgColor: 'rgba(139, 92, 246, 0.1)',
    },
    {
      icon: Settings,
      step: 'Paso 3',
      title: 'Realiza el pago',
      description: 'Confirma tu plan y completa el pago de forma segura.',
      color: '#F59E0B',
      bgColor: 'rgba(245, 158, 11, 0.1)',
    },
    {
      icon: Check,
      step: 'Terminado',
      title: 'Activamos tu clínica',
      description: 'Habilitamos Zensya para que empieces a usarlo con tu equipo.',
      color: '#54C5C5',
      bgColor: 'rgba(84, 197, 197, 0.1)',
    },
  ];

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
            Como empezar
          </span>
          <h2 className="mb-4 text-4xl font-bold tracking-tight text-[#0A1F2E] md:text-5xl">
            Cuatro pasos para comenzar
          </h2>
          <p className="mx-auto max-w-xl text-lg text-[#4A6572]">
            Contratar y comenzar a usar Zensya es rapido y sencillo
          </p>
        </motion.div>

        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.12, ease: 'easeOut' }}
                className="group relative"
              >
                {/* Connector line between cards */}
                {index < steps.length - 1 && (
                  <div className="absolute -right-3 top-12 hidden h-[2px] w-6 bg-gradient-to-r from-[#CBD8DE] to-transparent lg:block" />
                )}

                <div className="card-3d flex h-full flex-col p-10 text-center md:p-12">
                  <div
                    className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-110"
                    style={{ backgroundColor: step.bgColor }}
                  >
                    <step.icon className="h-10 w-10" style={{ color: step.color }} />
                  </div>

                  <span
                    className="mb-3 text-sm font-bold uppercase tracking-widest"
                    style={{ color: step.color }}
                  >
                    {step.step}
                  </span>

                  <h3 className="mb-3 text-xl font-bold text-[#111827]">{step.title}</h3>
                  <p className="text-base leading-relaxed text-[#6B7280]">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
