'use client';

import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

export default function Testimonials() {
  const mainTestimonial = {
    name: 'Dr. Carlos Mendoza',
    role: 'Director Clinica San Rafael',
    content:
      'Zensya ha transformado completamente la forma en que gestionamos nuestra clinica. La eficiencia ha aumentado un 300% y nuestros pacientes estan mas satisfechos que nunca.',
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
          <span className="mb-4 inline-block rounded-full border border-[#CBD8DE]/60 bg-white/80 px-4 py-1.5 text-sm font-medium text-[#4A6572]">
            Testimonios
          </span>
          <h2 className="mb-4 text-4xl font-bold tracking-tight text-[#0A1F2E] md:text-5xl">
            Lo que dicen nuestros clientes
          </h2>
          <p className="text-lg text-[#4A6572]">Mas de 1,000 clinicas confian en Zensya</p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Main testimonial - spans 2 columns */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="lg:col-span-2"
          >
            <div className="card-3d group h-full">
              <div className="p-8 md:p-10">
                <div className="mb-6 flex items-center justify-between">
                  <div className="flex gap-1">
                    {[...Array(mainTestimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <Quote className="h-8 w-8 text-[#00BFB3]/20" />
                </div>
                <p className="mb-8 text-xl leading-relaxed text-[#0A1F2E]/80 md:text-2xl">
                  &ldquo;{mainTestimonial.content}&rdquo;
                </p>
                <div className="flex items-center gap-4">
                  <div className="h-14 w-14 overflow-hidden rounded-full bg-gradient-to-br from-[#00BFB3] to-[#0A1F2E] p-[2px]">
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

          {/* Side testimonials */}
          <div className="space-y-6">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: (index + 1) * 0.1, ease: 'easeOut' }}
              >
                <div className="card-3d group">
                  <div className="p-6">
                    <div className="mb-3 flex gap-1">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <p className="mb-4 text-sm leading-relaxed text-[#0A1F2E]/80">
                      &ldquo;{testimonial.content}&rdquo;
                    </p>
                    <div>
                      <div className="text-sm font-semibold text-[#0A1F2E]">{testimonial.name}</div>
                      <div className="text-xs text-[#4A6572]">{testimonial.role}</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
