'use client';

import { motion } from 'framer-motion';
import { CircleCheck as CheckCircle } from 'lucide-react';

export default function HowToUse() {
  const steps = [
    { title: 'Elige tu plan', description: 'Selecciona la opcion que mejor se adapte a tu clinica.' },
    { title: 'Completa tus datos', description: 'Dejanos la informacion necesaria para preparar tu alta.' },
    { title: 'Realiza el pago', description: 'Confirma tu plan y completa el pago de forma segura.' },
    {
      title: 'Activamos tu clinica',
      description: 'Habilitamos Zensya para que empieces a usarlo con tu equipo.',
    },
  ];

  return (
    <section className="py-20">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="mb-4 text-4xl font-bold md:text-5xl">Como empezar</h2>
          <p className="text-lg text-slate-500">
            Cuatro pasos para contratar y comenzar a usar Zensya
          </p>
        </motion.div>

        <div className="mx-auto max-w-3xl rounded-[2rem] border border-white/80 bg-white/75 p-8 shadow-[0_20px_60px_rgba(15,23,42,0.06)] backdrop-blur-sm">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="mb-12 flex gap-6 last:mb-0"
            >
              <div className="flex flex-col items-center">
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-sky-500 to-cyan-400 text-white">
                  <CheckCircle className="h-6 w-6" />
                </div>
                {index < steps.length - 1 && (
                  <div className="mt-2 h-full w-0.5 bg-gradient-to-b from-sky-400 to-transparent" />
                )}
              </div>

              <div className="pb-12">
                <h3 className="mb-2 text-2xl font-bold text-slate-900">{step.title}</h3>
                <p className="text-slate-500">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
