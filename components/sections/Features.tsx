'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import {
  ChartSpline,
  CalendarClock,
  UsersRound,
  HeartHandshake,
  SlidersHorizontal,
  Receipt,
  Brain,
  ShieldCheck,
  Plug,
  Zap,
} from 'lucide-react';
import ImagePlaceholder from '@/components/ui/image-placeholder';

const features = [
  {
    id: 'stats',
    icon: ChartSpline,
    title: 'Estadísticas en tiempo real',
    description:
      'Supervise el rendimiento de los resultados con información en tiempo real y métricas clave.',
    image: 'https://i.imgur.com/DL4nxX9.png',
    color: '#00BFB3',
    bgColor: 'rgba(0, 191, 179, 0.12)',
  },
  {
    id: 'appointments',
    icon: CalendarClock,
    title: 'Vista general de citas',
    description:
      'Planifica y programa el contenido en todas tus citas de manera eficiente.',
    image: 'https://i.imgur.com/rWumw6L.png',
    color: '#3B82F6',
    bgColor: 'rgba(59, 130, 246, 0.12)',
  },
  {
    id: 'team',
    icon: UsersRound,
    title: 'Colaboración de equipo',
    description:
      'Gestiona y mejora la comunicación de tu equipo de manera eficiente.',
    image: 'https://i.imgur.com/3YPF810.png',
    color: '#8B5CF6',
    bgColor: 'rgba(139, 92, 246, 0.12)',
  },
  {
    id: 'patients',
    icon: HeartHandshake,
    title: 'Comunicación con pacientes',
    description:
      'Gestiona las conversaciones para una coordinación fluida con tus pacientes.',
    image: 'https://i.imgur.com/aYr03Mv.png',
    color: '#F59E0B',
    bgColor: 'rgba(245, 158, 11, 0.12)',
  },
  {
    id: 'dashboards',
    icon: SlidersHorizontal,
    title: 'Paneles personalizables',
    description:
      'Adapta tu espacio de trabajo para destacar las cosas que más te importen.',
    image: 'https://i.imgur.com/E8V4o1p.png',
    color: '#EC4899',
    bgColor: 'rgba(236, 72, 153, 0.12)',
  },
];

const extras = [
  {
    id: 'integration',
    icon: Plug,
    title: 'Integracion sin esfuerzo',
    description:
      'Conecta con tus herramientas favoritas en minutos sin necesidad de codigo.',
    color: '#00BFB3',
    bgColor: 'rgba(0, 191, 179, 0.1)',
  },
  {
    id: 'reports',
    icon: null,
    title: 'Reportes inteligentes',
    description:
      'Genera informes detallados automaticamente con analisis impulsados por IA.',
    color: '#3B82F6',
    bgColor: 'rgba(59, 130, 246, 0.1)',
    imageIcon: '/images/Mesa%20de%20trabajo%204.png',
  },
  {
    id: 'billing',
    icon: Receipt,
    title: 'Boletas y cotizaciones',
    description:
      'Sistema de facturacion integrado que simplifica tus finanzas clinicas.',
    color: '#8B5CF6',
    bgColor: 'rgba(139, 92, 246, 0.1)',
  },
  {
    id: 'automation',
    icon: Zap,
    title: 'Automatiza tu flujo',
    description:
      'Automatiza tareas repetitivas y enfocate en lo que realmente importa.',
    color: '#F59E0B',
    bgColor: 'rgba(245, 158, 11, 0.1)',
  },
  {
    id: 'ai',
    icon: Brain,
    title: 'IA que simplifica',
    description:
      'Inteligencia artificial que te ayuda con diagnosticos y decisiones clinicas.',
    color: '#EC4899',
    bgColor: 'rgba(236, 72, 153, 0.1)',
  },
  {
    id: 'security',
    icon: ShieldCheck,
    title: 'Seguridad avanzada',
    description:
      'Cifrado de extremo a extremo y cumplimiento con regulaciones medicas.',
    color: '#10B981',
    bgColor: 'rgba(16, 185, 129, 0.1)',
  },
];

export default function Features() {
  return (
    <section className="relative" id="caracteristicas">
      <div className="py-24">
        <div className="container mx-auto px-6">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="mb-14 text-center"
          >
            <span className="mb-4 inline-block rounded-full border border-[#E5E7EB] bg-white px-4 py-1.5 text-[13px] font-medium text-[#4B5563]">
              Software 100% personalizable
            </span>
            <h2 className="mb-4 text-4xl font-bold tracking-tight text-[#111827] md:text-5xl">
              Todo en una solución
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-[#6B7280]">
              Cada módulo de Zensya está diseñado para integrarse perfectamente con los demás. Sin fricciones, sin datos perdidos.
            </p>
          </motion.div>

          {/* Bento grid */}
          <div className="grid auto-rows-auto gap-5 md:grid-cols-2">
            {/* Row 1: two large cards */}
            {features.slice(0, 2).map((f, i) => (
              <motion.div
                key={f.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.1, ease: 'easeOut' }}
                className="card-3d group flex flex-col overflow-hidden"
              >
                <div className="p-5 pb-4 text-center md:p-7 md:pb-4">
                  <div
                    className="mx-auto mb-4 flex h-10 w-10 items-center justify-center rounded-full transition-transform duration-300 group-hover:scale-110"
                    style={{ backgroundColor: f.bgColor }}
                  >
                    <f.icon className="h-5 w-5" style={{ color: f.color }} strokeWidth={1.8} />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold text-[#111827]">{f.title}</h3>
                  <p className="text-sm leading-relaxed text-[#6B7280]">{f.description}</p>
                </div>
                <div className="mt-auto px-4 pb-4">
                  <ImagePlaceholder src={f.image} label={f.title} size="lg" />
                </div>
              </motion.div>
            ))}

            {/* Row 2: three cards with images */}
            <div className="grid gap-5 md:col-span-2 md:grid-cols-3">
              {features.slice(2).map((f, i) => (
                <motion.div
                  key={f.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: (i + 2) * 0.1, ease: 'easeOut' }}
                  className="card-3d group flex flex-col overflow-hidden"
                >
                  <div className="p-5 pb-4 text-center md:p-7 md:pb-4">
                    <div
                      className="mx-auto mb-4 flex h-10 w-10 items-center justify-center rounded-full transition-transform duration-300 group-hover:scale-110"
                      style={{ backgroundColor: f.bgColor }}
                    >
                      <f.icon className="h-5 w-5" style={{ color: f.color }} />
                    </div>
                    <h3 className="mb-2 text-lg font-semibold text-[#111827]">{f.title}</h3>
                    <p className="text-sm leading-relaxed text-[#6B7280]">{f.description}</p>
                  </div>
                  <div className="mt-auto px-4 pb-4">
                    <ImagePlaceholder src={f.image} label={f.title} size="sm" />
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Row 3: six extra feature cards (merged from UniqueFeatures) */}
            <div className="grid gap-5 md:col-span-2 md:grid-cols-3">
              {extras.map((f, i) => (
                <motion.div
                  key={f.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: (i + 5) * 0.08, ease: 'easeOut' }}
                  className="card-3d group flex flex-col overflow-hidden"
                >
                  <div className="p-6 text-center md:p-8">
                    <div
                      className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110"
                      style={{ backgroundColor: f.bgColor }}
                    >
                      {f.imageIcon ? (
                        <div className="relative h-7 w-7">
                          <Image
                            src={f.imageIcon}
                            alt={f.title}
                            fill
                            className="object-contain"
                          />
                        </div>
                      ) : (
                        f.icon && <f.icon className="h-6 w-6" style={{ color: f.color }} />
                      )}
                    </div>
                    <h3 className="mb-2 text-lg font-semibold text-[#111827]">{f.title}</h3>
                    <p className="text-sm leading-relaxed text-[#6B7280]">{f.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
