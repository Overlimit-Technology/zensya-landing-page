'use client';

import { motion, useInView, useMotionValue, useSpring } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { Star, Users, Award, Cpu } from 'lucide-react';

function Counter({ value, suffix = '' }: { value: number; suffix?: string }) {
  const ref = useRef(null);
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, { duration: 2000 });
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      motionValue.set(value);
    }
  }, [isInView, motionValue, value]);

  useEffect(() => {
    springValue.on('change', (latest) => {
      if (ref.current) {
        (ref.current as HTMLSpanElement).textContent = `${Math.floor(latest)}${suffix}`;
      }
    });
  }, [springValue, suffix]);

  return <span ref={ref}>0{suffix}</span>;
}

export default function Stats() {
  const stats = [
    {
      value: 100,
      suffix: 'k+',
      label: 'Resenas positivas',
      icon: Star,
      color: '#F59E0B',
      bgColor: 'rgba(245, 158, 11, 0.1)',
    },
    {
      value: 78,
      suffix: 'k+',
      label: 'Usuarios satisfechos',
      icon: Users,
      color: '#3B82F6',
      bgColor: 'rgba(59, 130, 246, 0.1)',
    },
    {
      value: 9.5,
      suffix: '/10',
      label: 'Calificacion general',
      icon: Award,
      color: '#54C5C5',
      bgColor: 'rgba(84, 197, 197, 0.1)',
    },
    {
      value: 99,
      suffix: '%',
      label: 'Automatizacion inteligente',
      icon: Cpu,
      color: '#8B5CF6',
      bgColor: 'rgba(139, 92, 246, 0.1)',
    },
  ];

  return (
    <section className="py-24">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 items-center">
          {/* Left side - Heading and Numbers */}
          <div>
            <span className="mb-4 inline-block rounded-full border border-[#CBD8DE]/60 bg-white/80 px-4 py-1.5 text-sm font-medium text-[#4A6572]">
              Por que elegirnos
            </span>
            <h2 className="mb-8 text-4xl font-bold tracking-tight text-[#0A1F2E] md:text-5xl">
              Números que hablan por nosotros
            </h2>
            <p className="mb-12 text-lg text-[#4A6572]">
              Resultados reales de clínicas que confían en Zensya
            </p>

            {/* Stats with card design - horizontal */}
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-5 mt-10">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1, ease: 'easeOut' }}
                >
                  <div className="card-3d p-5 md:p-6 text-center group transition-all duration-300 hover:shadow-[0_20px_50px_rgba(84,197,197,0.15)] hover:-translate-y-2">
                    <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-[rgba(84,197,197,0.1)] transition-all duration-300 group-hover:scale-110">
                      <stat.icon className="h-5 w-5 text-[#54C5C5]" />
                    </div>
                    <div className="mb-1 text-3xl font-bold text-[#0A1F2E] md:text-4xl">
                      <Counter value={stat.value} suffix={stat.suffix} />
                    </div>
                    <p className="text-sm font-medium text-[#4A6572]">{stat.label}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right side - Feature cards */}
          <div className="space-y-6">
            {[
              {
                title: 'Automatización inteligente',
                description: 'Ahorra tiempo con flujos automáticos que optimizan la gestión de pacientes, agendas y recordatorios sin intervención manual.',
                icon: '⚡',
              },
              {
                title: 'Funciona en cualquier dispositivo',
                description: 'Accede y gestiona tu clínica desde cualquier lugar. Toda la información disponible desde Cualquier Dispositivo sin interrupciones.',
                icon: '💻',
              },
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15, ease: 'easeOut' }}
              >
                <div className="card-3d group p-6 md:p-8">
                  <div className="mb-4 text-4xl">{feature.icon}</div>
                  <h3 className="mb-3 text-xl font-semibold text-[#0A1F2E]">
                    {feature.title}
                  </h3>
                  <p className="text-base leading-relaxed text-[#4A6572]">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
