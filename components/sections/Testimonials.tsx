'use client';

import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Star } from 'lucide-react';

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
    <section className="py-20">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <h2 className="mb-4 text-4xl font-bold md:text-5xl">Lo que dicen nuestros clientes</h2>
          <p className="text-lg text-slate-500">Mas de 1,000 clinicas confian en Zensya</p>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <Card className="h-full rounded-2xl border-white/80 bg-white/92 shadow-[0_20px_50px_rgba(15,23,42,0.08)]">
              <CardContent className="p-8">
                <div className="mb-6 flex gap-1">
                  {[...Array(mainTestimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="mb-8 text-xl text-slate-700">{mainTestimonial.content}</p>
                <div className="flex items-center gap-4">
                  <div className="h-16 w-16 overflow-hidden rounded-full bg-gradient-to-br from-sky-500 to-cyan-400">
                    <img
                      src={mainTestimonial.image}
                      alt={mainTestimonial.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div>
                    <div className="text-lg font-semibold text-slate-900">{mainTestimonial.name}</div>
                    <div className="text-slate-500">{mainTestimonial.role}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <div className="space-y-6">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="rounded-2xl border-white/80 bg-white/92 shadow-[0_20px_50px_rgba(15,23,42,0.08)]">
                  <CardContent className="p-6">
                    <div className="mb-3 flex gap-1">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <p className="mb-4 text-sm text-slate-700">{testimonial.content}</p>
                    <div>
                      <div className="font-semibold text-slate-900">{testimonial.name}</div>
                      <div className="text-sm text-slate-500">{testimonial.role}</div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
