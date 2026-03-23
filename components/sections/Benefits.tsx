'use client';

import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { TrendingUp, Database, Palette, Smile, Layers, Lock } from 'lucide-react';

export default function Benefits() {
  const benefits = [
    { icon: TrendingUp, title: 'Escalable', description: 'Crece junto a tu clínica sin límites' },
    { icon: Database, title: 'Centralizada', description: 'Toda tu información en un solo lugar' },
    { icon: Palette, title: 'Personalizable', description: 'Adapta el sistema a tus necesidades' },
    { icon: Smile, title: 'Fácil de usar', description: 'Interfaz intuitiva y amigable' },
    { icon: Layers, title: 'Adaptable', description: 'Funciona en cualquier dispositivo' },
    { icon: Lock, title: 'Seguridad', description: 'Protección total de datos médicos' },
  ];

  const cardVariants = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    whileHover: { scale: 1.03, y: -5 },
  };

  return (
    <section className="py-20" id="beneficios">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <h2 className="mb-4 text-4xl font-bold md:text-5xl">Beneficios principales</h2>
          <p className="text-lg text-slate-500">Todo lo que necesitas en un solo sistema</p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              initial="initial"
              whileInView="whileInView"
              whileHover="whileHover"
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <Card className="h-full rounded-2xl border-white/80 bg-white/90 shadow-[0_20px_50px_rgba(15,23,42,0.08)] backdrop-blur-lg transition-colors hover:border-sky-200">
                <CardHeader>
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-sky-50">
                    <benefit.icon className="h-6 w-6 text-sky-500" />
                  </div>
                  <CardTitle className="text-xl text-slate-900">{benefit.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-500">{benefit.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
