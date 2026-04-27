'use client';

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
import ScrollReveal from './ScrollReveal';

const features = [
  {
    id: 'stats',
    icon: ChartSpline,
    title: 'Estadísticas en tiempo real',
    description:
      'Supervise el rendimiento de los resultados con información en tiempo real y métricas clave.',
    image: 'https://i.imgur.com/DL4nxX9.png',
    color: '#54C5C5',
    bgColor: 'rgba(84, 197, 197, 0.12)',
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
  { icon: Plug, title: 'Integraciones', color: '#54C5C5' },
  { icon: Brain, title: 'IA clínica', color: '#3B82F6' },
  { icon: Receipt, title: 'Facturación', color: '#8B5CF6' },
  { icon: Zap, title: 'Automatización', color: '#F59E0B' },
  { icon: ShieldCheck, title: 'Seguridad', color: '#10B981' },
  {
    icon: null,
    title: 'Reportes IA',
    color: '#EC4899',
    imageIcon: '/images/Mesa%20de%20trabajo%204.png',
  },
];

export default function Features() {
  return (
    <section className="relative" id="caracteristicas">
      <div className="py-24">
        <div className="container mx-auto px-6">
          {/* Header */}
          <ScrollReveal>
            <div className="mb-14 text-center">
              <span className="mb-4 inline-block rounded-full border border-[#54C5C5]/20 bg-[#54C5C5]/5 px-4 py-1.5 text-[13px] font-medium text-[#54C5C5]">
                Software 100% personalizable
              </span>
              <h2 className="mb-4 text-4xl font-bold tracking-tight text-[#111827] md:text-5xl">
                Todo en una solución
              </h2>
              <p className="mx-auto max-w-2xl text-lg text-[#6B7280]">
                Cada módulo de Zensya está diseñado para integrarse perfectamente con los demás. Sin fricciones, sin datos perdidos.
              </p>
            </div>
          </ScrollReveal>

          {/* Bento grid — 2 hero cards + 3 secondary */}
          <div className="grid auto-rows-auto gap-5 md:grid-cols-2">
            {features.slice(0, 2).map((f) => (
              <div
                key={f.id}
                className="card-3d group flex flex-col overflow-hidden"
              >
                <div className="p-5 pb-3 text-center md:p-6 md:pb-3">
                  <div
                    className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full transition-transform duration-300 group-hover:scale-110"
                    style={{ backgroundColor: f.bgColor }}
                  >
                    <f.icon className="h-5 w-5" style={{ color: f.color }} strokeWidth={1.8} />
                  </div>
                  <h3 className="mb-1.5 text-lg font-semibold text-[#111827]">{f.title}</h3>
                  <p className="text-sm leading-relaxed text-[#6B7280]">{f.description}</p>
                </div>
                <div className="mt-auto px-4 pb-4">
                  <ImagePlaceholder src={f.image} label={f.title} size="lg" />
                </div>
              </div>
            ))}

            <div className="grid gap-5 md:col-span-2 md:grid-cols-3">
              {features.slice(2).map((f) => (
                <div
                  key={f.id}
                  className="card-3d group flex flex-col overflow-hidden"
                >
                  <div className="p-5 pb-3 text-center md:p-6 md:pb-3">
                    <div
                      className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full transition-transform duration-300 group-hover:scale-110"
                      style={{ backgroundColor: f.bgColor }}
                    >
                      <f.icon className="h-5 w-5" style={{ color: f.color }} />
                    </div>
                    <h3 className="mb-1.5 text-lg font-semibold text-[#111827]">{f.title}</h3>
                    <p className="text-sm leading-relaxed text-[#6B7280]">{f.description}</p>
                  </div>
                  <div className="mt-auto px-4 pb-4">
                    <ImagePlaceholder src={f.image} label={f.title} size="sm" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Extras — compact icon strip */}
          <ScrollReveal delay={0.15}>
            <div className="mx-auto mt-10 max-w-4xl">
              <div className="grid grid-cols-3 gap-3 md:grid-cols-6">
                {extras.map((f) => (
                  <div
                    key={f.title}
                    className="group flex flex-col items-center gap-2.5 rounded-2xl border border-transparent bg-white/60 p-4 text-center transition-all duration-300 hover:border-[#54C5C5]/20 hover:bg-white hover:shadow-[0_8px_24px_rgba(84,197,197,0.08)]"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F5FAFD] transition-transform duration-300 group-hover:scale-110">
                      {f.imageIcon ? (
                        <div className="relative h-5 w-5">
                          <Image src={f.imageIcon} alt={f.title} fill className="object-contain" />
                        </div>
                      ) : (
                        f.icon && <f.icon className="h-5 w-5" style={{ color: f.color }} />
                      )}
                    </div>
                    <span className="text-xs font-semibold text-[#4A6572]">{f.title}</span>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
