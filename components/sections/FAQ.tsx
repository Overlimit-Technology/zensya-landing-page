'use client';

import { motion } from 'framer-motion';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

export default function FAQ() {
  const faqs = [
    {
      question: 'Cuanto tiempo toma implementar Zensya?',
      answer:
        'La implementacion basica toma entre 24 y 48 horas. Nuestro equipo te guiara en todo el proceso de configuracion y migracion de datos.',
    },
    {
      question: 'Mis datos estan seguros?',
      answer:
        'Absolutamente. Utilizamos cifrado de extremo a extremo, cumplimos con las regulaciones de privacidad medica y realizamos backups automaticos diarios.',
    },
    {
      question: 'Puedo cambiar de plan mas adelante?',
      answer:
        'Si, puedes cambiar de plan en cualquier momento. Los cambios se aplican inmediatamente y solo pagas la diferencia prorrateada.',
    },
    {
      question: 'Ofrecen capacitacion para mi equipo?',
      answer:
        'Si, todos nuestros planes incluyen capacitacion inicial. Los planes Pro y Enterprise incluyen sesiones de capacitacion continua y soporte dedicado.',
    },
  ];

  return (
    <section className="py-20">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <h2 className="mb-4 text-4xl font-bold md:text-5xl">Preguntas frecuentes</h2>
          <p className="text-lg text-slate-500">Todo lo que necesitas saber sobre Zensya</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-3xl"
        >
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="rounded-2xl border border-white/80 bg-white/92 px-6 shadow-[0_16px_40px_rgba(15,23,42,0.06)] data-[state=open]:border-sky-200"
              >
                <AccordionTrigger className="py-6 text-left text-slate-900 hover:no-underline">
                  <span className="text-lg font-semibold">{faq.question}</span>
                </AccordionTrigger>
                <AccordionContent className="pb-6 text-slate-500">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
