'use client';

import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Plug, FileText, Receipt, Zap, Brain, ShieldCheck } from 'lucide-react';

export default function UniqueFeatures() {
  const features = [
    { icon: Plug, title: 'Integración', description: 'Conecta con tus herramientas favoritas' },
    { icon: FileText, title: 'Reportes', description: 'Genera informes detallados automáticamente' },
    { icon: Receipt, title: 'Boletas', description: 'Sistema de facturación integrado' },
    { icon: Zap, title: 'Automatización', description: 'Automatiza tareas repetitivas' },
    { icon: Brain, title: 'IA', description: 'Inteligencia artificial para diagnósticos' },
    { icon: ShieldCheck, title: 'Seguridad avanzada', description: 'Cifrado de extremo a extremo' },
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
          <h2 className="mb-4 text-4xl font-bold md:text-5xl">Características únicas</h2>
          <p className="text-lg text-slate-500">Funciones que nos diferencian de la competencia</p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.03 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <Card className="h-full rounded-2xl border-white/80 bg-white/90 shadow-[0_20px_50px_rgba(15,23,42,0.08)]">
                <CardHeader>
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-cyan-400 text-white">
                    <feature.icon className="h-6 w-6" />
                  </div>
                  <CardTitle className="text-xl text-slate-900">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-500">{feature.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
