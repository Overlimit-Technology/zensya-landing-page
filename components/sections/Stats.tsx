'use client';

import { useRef, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useInView } from 'framer-motion';
import { TrendingUp, Users, Clock, Globe } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

function AnimatedCounter({
  value,
  suffix = '',
  prefix = '',
}: {
  value: number;
  suffix?: string;
  prefix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, { duration: 2000 });
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) motionValue.set(value);
  }, [isInView, motionValue, value]);

  useEffect(() => {
    const unsubscribe = springValue.on('change', (latest) => {
      if (ref.current) {
        const hasDecimal = value % 1 !== 0;
        ref.current.textContent = `${prefix}${hasDecimal ? latest.toFixed(1) : Math.floor(latest)}${suffix}`;
      }
    });
    return unsubscribe;
  }, [springValue, suffix, prefix, value]);

  return (
    <span ref={ref}>
      {prefix}0{suffix}
    </span>
  );
}

const stats = [
  {
    value: 95,
    suffix: '%',
    label: 'Satisfacción de clientes',
    description: 'Clínicas que recomiendan Zensya',
    icon: TrendingUp,
    color: '#54C5C5',
    span: 'col-span-1',
  },
  {
    value: 2500,
    suffix: '+',
    label: 'Profesionales activos',
    description: 'Médicos usando la plataforma',
    icon: Users,
    color: '#3B82F6',
    span: 'col-span-1',
  },
  {
    value: 40,
    suffix: '%',
    label: 'Menos tiempo administrativo',
    description: 'Horas ahorradas en gestión',
    icon: Clock,
    color: '#F59E0B',
    span: 'col-span-1',
  },
  {
    value: 150,
    suffix: '+',
    label: 'Clínicas conectadas',
    description: 'En todo el país',
    icon: Globe,
    color: '#10B981',
    span: 'col-span-1',
  },
];

export default function Stats() {
  return (
    <section className="py-24" id="estadisticas">
      <div className="container mx-auto px-6">
        <ScrollReveal>
          <div className="mb-14 text-center">
            <span className="mb-4 inline-block rounded-full border border-[#54C5C5]/20 bg-[#54C5C5]/5 px-4 py-1.5 text-[13px] font-medium text-[#54C5C5]">
              Por qué elegirnos
            </span>
            <h2 className="mb-4 text-4xl font-bold tracking-tight text-[#0A1F2E] md:text-5xl">
              Resultados reales para tu clínica
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-[#4A6572]">
              Clínicas que confían en Zensya mejoran su eficiencia desde el primer día
            </p>
          </div>
        </ScrollReveal>

        {/* Bento grid */}
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
              className={`group relative overflow-hidden rounded-2xl border border-[#0A1F2E]/[0.06] bg-white p-6 transition-all duration-500 hover:border-[#54C5C5]/30 hover:shadow-[0_8px_40px_rgba(84,197,197,0.12)] md:p-8 ${
                index === 0 ? 'sm:col-span-2 lg:col-span-2' : ''
              } ${index === 3 ? 'sm:col-span-2 lg:col-span-1' : ''}`}
            >
              {/* Subtle corner glow on hover */}
              <div
                className="absolute -right-8 -top-8 h-32 w-32 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
                style={{ background: stat.color }}
              />

              {/* Accent line top */}
              <div
                className="absolute left-0 top-0 h-[2px] w-0 transition-all duration-500 group-hover:w-full"
                style={{ background: `linear-gradient(90deg, ${stat.color}, transparent)` }}
              />

              <div className="relative z-10">
                <div
                  className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110"
                  style={{ backgroundColor: `${stat.color}15` }}
                >
                  <stat.icon className="h-5 w-5" style={{ color: stat.color }} />
                </div>

                <div className="mb-1 text-4xl font-bold tracking-tight text-[#0A1F2E] md:text-5xl">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </div>

                <h3 className="mb-1 text-base font-semibold text-[#0A1F2E]">
                  {stat.label}
                </h3>
                <p className="text-sm leading-relaxed text-[#4A6572]/70">
                  {stat.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
