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
    <section className="section-gradient-soft py-24">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="mb-14 text-center"
        >
          <span className="mb-4 inline-block rounded-full border border-[#54C5C5]/20 bg-[#54C5C5]/5 px-4 py-1.5 text-[13px] font-medium text-[#54C5C5]">
            Preguntas frecuentes
          </span>
          <h2 className="mb-4 text-4xl font-bold tracking-tight text-[#0A1F2E] md:text-5xl">
            Preguntas frecuentes
          </h2>
          <p className="text-lg text-[#4A6572]">Todo lo que necesitas saber sobre Zensya</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mx-auto max-w-3xl"
        >
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="card-3d !border-b-0 px-6 data-[state=open]:!border-[rgba(84,197,197,0.35)]"
              >
                <AccordionTrigger className="py-6 text-left text-[#0A1F2E] hover:no-underline [&[data-state=open]>svg]:text-[#54C5C5]">
                  <span className="text-lg font-semibold">{faq.question}</span>
                </AccordionTrigger>
                <AccordionContent className="pb-6 leading-relaxed text-[#4A6572]">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
