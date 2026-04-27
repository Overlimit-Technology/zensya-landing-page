'use client';

import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const mainTestimonial = {
  name: 'Dr. Carlos Mendoza',
  role: 'Director Clinica San Rafael',
  content:
    'Zensya ha transformado completamente la forma en que gestionamos nuestra clínica. La eficiencia ha aumentado un 300% y nuestros pacientes estan mas satisfechos que nunca.',
  rating: 5,
  image: 'https://images.pexels.com/photos/5215024/pexels-photo-5215024.jpeg',
};

const testimonials = [
  {
    name: 'Dra. Maria Gonzalez',
    role: 'Pediatra',
    content: 'La mejor inversion que hemos hecho. Super intuitivo y potente.',
    rating: 5,
  },
  {
    name: 'Dr. Roberto Silva',
    role: 'Cirujano',
    content: 'El soporte tecnico es excepcional. Responden en minutos.',
    rating: 5,
  },
  {
    name: 'Dra. Ana Martinez',
    role: 'Dermatologa',
    content: 'Ahorramos 10 horas semanales en tareas administrativas.',
    rating: 5,
  },
  {
    name: 'Dr. Felipe Hernandez',
    role: 'Odontologo',
    content: 'Increible como ha mejorado la eficiencia de nuestra clínica.',
    rating: 5,
  },
  {
    name: 'Dra. Patricia Morales',
    role: 'Neurocirujana',
    content: 'Definitivamente la mejor solucion para clinicas modernas.',
    rating: 5,
  },
  {
    name: 'Dr. Juan Romero',
    role: 'Cardiologo',
    content: 'La implementacion fue rapida y sin complicaciones. Excelente!',
    rating: 5,
  },
];

function TestimonialCard({ testimonial }: { testimonial: typeof testimonials[number] }) {
  return (
    <div className="w-80 flex-shrink-0 rounded-2xl border border-[#E8F0F4] bg-white p-6">
      <div className="mb-3 flex gap-1">
        {[...Array(testimonial.rating)].map((_, i) => (
          <Star key={i} className="h-4 w-4 fill-[#54C5C5] text-[#54C5C5]" />
        ))}
      </div>
      <p className="mb-4 text-sm leading-relaxed text-[#0A1F2E]/80">
        &ldquo;{testimonial.content}&rdquo;
      </p>
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#54C5C5] to-[#0A1F2E] text-xs font-bold text-white">
          {testimonial.name.split(' ').map(w => w[0]).join('').slice(0, 2)}
        </div>
        <div>
          <div className="text-sm font-semibold text-[#0A1F2E]">{testimonial.name}</div>
          <div className="text-xs text-[#4A6572]">{testimonial.role}</div>
        </div>
      </div>
    </div>
  );
}

export default function Testimonials() {
  const row1 = [...testimonials, ...testimonials];
  const row2 = [...testimonials.slice(3), ...testimonials.slice(0, 3), ...testimonials.slice(3), ...testimonials.slice(0, 3)];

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
            Testimonios
          </span>
          <h2 className="mb-4 text-4xl font-bold tracking-tight text-[#0A1F2E] md:text-5xl">
            Lo que dicen nuestros clientes
          </h2>
          <p className="text-lg text-[#4A6572]">Mas de 1,000 clinicas confian en Zensya</p>
        </motion.div>

        {/* Main testimonial */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="mx-auto mb-16 max-w-3xl"
        >
          <div className="card-3d group">
            <div className="p-8 md:p-10">
              <div className="mb-6 flex items-center justify-between">
                <div className="flex gap-1">
                  {[...Array(mainTestimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-[#54C5C5] text-[#54C5C5]" />
                  ))}
                </div>
                <Quote className="h-8 w-8 text-[#54C5C5]/20" />
              </div>
              <p className="mb-8 text-xl leading-relaxed text-[#0A1F2E]/80 md:text-2xl">
                &ldquo;{mainTestimonial.content}&rdquo;
              </p>
              <div className="flex items-center gap-4">
                <div className="h-14 w-14 overflow-hidden rounded-full bg-gradient-to-br from-[#54C5C5] to-[#0A1F2E] p-[2px]">
                  <img
                    src={mainTestimonial.image}
                    alt={mainTestimonial.name}
                    className="h-full w-full rounded-full object-cover"
                  />
                </div>
                <div>
                  <div className="text-base font-semibold text-[#0A1F2E]">{mainTestimonial.name}</div>
                  <div className="text-sm text-[#4A6572]">{mainTestimonial.role}</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Double marquee rows */}
        <div className="space-y-6">
          {/* Row 1: left to right */}
          <div className="relative overflow-hidden">
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-[#F5FAFD] to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-[#F5FAFD] to-transparent" />
            <div className="testimonial-row testimonial-row-ltr">
              {row1.map((t, i) => (
                <TestimonialCard key={`r1-${i}`} testimonial={t} />
              ))}
            </div>
          </div>

          {/* Row 2: right to left */}
          <div className="relative overflow-hidden">
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-[#F5FAFD] to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-[#F5FAFD] to-transparent" />
            <div className="testimonial-row testimonial-row-rtl">
              {row2.map((t, i) => (
                <TestimonialCard key={`r2-${i}`} testimonial={t} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
