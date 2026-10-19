'use client';

import { motion } from 'framer-motion';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const faqs = [
  {
    question: '¿Cuánto tiempo toma implementar Zensya?',
    answer:
      'La implementación básica toma entre 24 y 48 horas. Nuestro equipo te guiará en todo el proceso de configuración y migración de datos.',
  },
  {
    question: '¿Mis datos están seguros?',
    answer:
      'Absolutamente. Utilizamos cifrado de extremo a extremo, cumplimos con las regulaciones de privacidad médica y realizamos backups automáticos diarios.',
  },
  {
    question: '¿Puedo cambiar de plan más adelante?',
    answer:
      'Sí, puedes cambiar de plan en cualquier momento. Los cambios se aplican inmediatamente y solo pagas la diferencia prorrateada.',
  },
  {
    question: '¿Ofrecen capacitación para mi equipo?',
    answer:
      'Sí, todos nuestros planes incluyen capacitación inicial. Los planes Pro y Enterprise incluyen sesiones de capacitación continua y soporte dedicado.',
  },
];

export default function FAQ() {
  return (
    <section className="relative overflow-hidden py-24" id="faq">
      {/* Soft teal glow top */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_50%_0%,rgba(84,197,197,0.07),transparent)]" />

      <div className="container relative z-10 mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="sec-head mb-14"
        >
          <div className="eyebrow">
            <span className="dot" />
            Preguntas frecuentes
          </div>
          <h2 className="sec-title">
            Todo lo que necesitas{' '}
            <em className="serif-italic">saber</em>
          </h2>
          <p className="sec-intro mx-auto max-w-xl">
            Resolvemos las dudas más comunes sobre Zensya para que tomes la mejor decisión.
          </p>
        </motion.div>

        {/* Accordion */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mx-auto max-w-3xl"
        >
          <Accordion className="space-y-3">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: 0.06 * index }}
              >
                <AccordionItem
                  value={`item-${index}`}
                  className="!border-b-0 rounded-2xl border border-border bg-card px-6 transition-colors duration-200 hover:border-primary/25 data-[state=open]:border-primary/40 data-[state=open]:bg-card"
                >
                  <AccordionTrigger className="py-5 text-left text-card-foreground hover:no-underline [&[data-state=open]>svg]:text-primary">
                    <span className="text-base font-semibold">{faq.question}</span>
                  </AccordionTrigger>
                  <AccordionContent className="pb-5 text-sm leading-relaxed text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
