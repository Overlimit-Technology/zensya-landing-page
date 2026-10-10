'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, Clipboard, Brain, Image, DollarSign, Plus, ArrowUpRight, Play, type LucideIcon } from 'lucide-react';
import ImagePlaceholder from '@/components/ui/image-placeholder';

interface Module {
  value: string;
  icon: LucideIcon;
  label: string;
  title: string;
  desc: string;
  image: string;
  video?: string; // optional: if present, show video player instead of image
}

const modules: Module[] = [
  {
    value: 'crm',
    icon: Users,
    label: 'CRM',
    title: 'Gestión de relaciones con pacientes',
    desc: 'Administra contactos, historial y comunicación con pacientes en un solo lugar. Centraliza toda la información para ofrecer una atención personalizada.',
    image: 'https://i.imgur.com/OleFApK.png',
  },
  {
    value: 'registro',
    icon: Clipboard,
    label: 'Registro clínico',
    title: 'Registro clínico electrónico',
    desc: 'Fichas clínicas digitales completas con historial médico integrado. Accede a la información de tus pacientes de forma rápida y segura.',
    image: 'https://i.imgur.com/bKYE5td.png',
  },
  {
    value: 'ia',
    icon: Brain,
    label: 'Inteligencia artificial',
    title: 'Inteligencia artificial',
    desc: 'Asistente inteligente que agiliza diagnósticos y decisiones clínicas. Potencia tu práctica con tecnología de última generación.',
    image: '',
  },
  {
    value: 'imaging',
    icon: Image,
    label: 'Imagenología',
    title: 'Gestión de imagenología',
    desc: 'Almacena, organiza y visualiza estudios de imagen directamente en el sistema. Compatible con los formatos más utilizados.',
    image: 'https://i.imgur.com/w4bkTW9.png',
    video: '', // Añadir URL del video aquí cuando esté disponible
  },
  {
    value: 'finanzas',
    icon: DollarSign,
    label: 'Finanzas',
    title: 'Control financiero integral',
    desc: 'Facturación, cobranzas y reportes financieros automatizados. Mantén el control total de las finanzas de tu clínica.',
    image: 'https://i.imgur.com/93BtlCy.png',
  },
];

function MediaDisplay({ mod }: { mod: Module }) {
  const [playing, setPlaying] = useState(false);

  if (mod.video) {
    return (
      <div className="relative overflow-hidden rounded-2xl bg-[#071B2E] shadow-[0_8px_32px_rgba(10,31,46,0.15)]">
        {!playing ? (
          <div
            className="relative flex h-72 cursor-pointer items-center justify-center md:h-80"
            onClick={() => setPlaying(true)}
          >
            {mod.image ? (
              <img
                src={mod.image}
                alt={mod.title}
                className="h-full w-full object-cover opacity-70"
              />
            ) : (
              <div className="h-full w-full bg-gradient-to-br from-[#0A1F2E] to-[#071B2E]" />
            )}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/90 shadow-lg transition-transform duration-200 hover:scale-110">
                <Play className="h-7 w-7 text-[#0A1F2E] translate-x-0.5" fill="#0A1F2E" strokeWidth={0} />
              </div>
            </div>
            <div className="absolute bottom-3 left-3 rounded-full bg-black/60 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
              Ver demo
            </div>
          </div>
        ) : (
          <video
            src={mod.video}
            controls
            autoPlay
            className="h-72 w-full rounded-2xl object-cover md:h-80"
          />
        )}
      </div>
    );
  }

  return (
    <ImagePlaceholder
      src={mod.image}
      label={mod.title}
      size="lg"
      className="h-72 md:h-80"
    />
  );
}

export default function ModuleTabs() {
  const [activeTab, setActiveTab] = useState('crm');
  const active = modules.find((m) => m.value === activeTab)!;

  return (
    <section className="section-gradient-teal py-24" id="paginas">
      <div className="container mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="mb-14 text-center"
        >
          <span className="mb-4 inline-block rounded-full border border-[#CBD8DE]/60 bg-white/80 px-4 py-1.5 text-sm font-medium text-[#4A6572] dark:border-white/10 dark:bg-white/5 dark:text-white/50">
            Todo en una solución
          </span>
          <h2 className="mb-4 text-4xl font-bold tracking-tight text-[#0A1F2E] dark:text-white md:text-5xl">
            Software optimizado para la<br className="hidden md:block" /> facilidad del usuario
          </h2>
          <p className="mx-auto max-w-xl text-lg text-[#4A6572] dark:text-white/50">
            Todos los módulos de nuestro sistema
          </p>
        </motion.div>

        {/* Tabs row */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-10"
        >
          <div className="mx-auto flex max-w-4xl items-center justify-center gap-1 md:gap-2">
            {modules.map((mod) => {
              const isActive = activeTab === mod.value;
              return (
                <button
                  key={mod.value}
                  type="button"
                  onClick={() => setActiveTab(mod.value)}
                  className={`group/tab relative flex flex-col items-center gap-2.5 px-4 py-3 transition-all duration-300 md:px-7 ${
                    isActive ? 'scale-105' : 'hover:scale-[1.02]'
                  }`}
                >
                  {/* Icon circle */}
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-full transition-all duration-300 md:h-12 md:w-12 ${
                      isActive
                        ? 'bg-[#0A1F2E] shadow-[0_4px_16px_rgba(10,31,46,0.25)] dark:bg-[#54C5C5]/15 dark:shadow-[0_4px_16px_rgba(84,197,197,0.2)]'
                        : 'bg-[#E8F0F4] group-hover/tab:bg-[#D5E4EB] dark:bg-[rgba(255,255,255,0.08)] dark:group-hover/tab:bg-[rgba(255,255,255,0.13)]'
                    }`}
                  >
                    <mod.icon
                      className={`h-5 w-5 transition-colors duration-300 ${
                        isActive ? 'text-[#54C5C5]' : 'text-[#8DA4B0] dark:text-white/35'
                      }`}
                      strokeWidth={1.8}
                    />
                  </div>

                  {/* Label */}
                  <span
                    className={`hidden text-sm font-medium transition-colors duration-300 md:block ${
                      isActive ? 'text-[#0A1F2E] dark:text-[#54C5C5]' : 'text-[#8DA4B0] dark:text-white/35'
                    }`}
                  >
                    {mod.label}
                  </span>

                  {/* Active underline */}
                  <div className="relative h-0.5 w-full">
                    {isActive && (
                      <motion.div
                        layoutId="module-underline"
                        className="absolute inset-0 rounded-full bg-gradient-to-r from-[#54C5C5] to-[#7FD8D8]"
                        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                      />
                    )}
                  </div>

                  {/* Video badge */}
                  {mod.video && (
                    <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#54C5C5] text-white">
                      <Play className="h-2 w-2" fill="white" strokeWidth={0} />
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Separator line */}
          <div className="mx-auto mt-0 max-w-4xl border-t border-[#E8F0F4] dark:border-[rgba(255,255,255,0.08)]" />
        </motion.div>

        {/* Content area */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <div className="mx-auto max-w-6xl overflow-hidden rounded-3xl border border-[#E8F4FB]/70 bg-gradient-to-br from-[#F5FAFD] via-white to-[#F3FCFA] shadow-[0_20px_50px_rgba(15,23,42,0.06)] dark:border-[rgba(255,255,255,0.08)] dark:from-[#0E2D3E] dark:via-[#0A1F2E] dark:to-[#071B2E] dark:shadow-[0_20px_50px_rgba(0,0,0,0.35)]">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.value}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                className="relative grid min-h-[420px] items-center gap-8 p-8 md:grid-cols-[0.9fr_1.1fr] md:p-12"
              >

                {/* Left: info */}
                <div className="relative z-10 text-center md:text-left">
                  <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[rgba(84,197,197,0.1)] shadow-[0_8px_24px_rgba(10,31,46,0.08)] md:mx-0">
                    <active.icon className="h-7 w-7 text-[#54C5C5]" strokeWidth={1.8} />
                  </div>

                  <h3 className="mb-3 text-2xl font-bold text-[#0A1F2E] dark:text-white md:text-3xl">
                    {active.title}
                  </h3>
                  <p className="mx-auto mb-8 max-w-md text-[#4A6572] dark:text-white/50 md:mx-0">
                    {active.desc}
                  </p>

                  <a
                    href="#contacto"
                    className="group/btn relative mx-auto inline-flex h-12 items-center gap-2.5 rounded-full bg-[#0A1F2E] px-7 text-sm font-semibold text-white shadow-[0_0_18px_rgba(84,197,197,0.15),0_12px_36px_rgba(10,31,46,0.18)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0F2B3D] hover:shadow-[0_0_28px_rgba(84,197,197,0.3),0_16px_48px_rgba(10,31,46,0.22)] dark:bg-white/10 dark:shadow-[0_0_18px_rgba(84,197,197,0.15)] dark:hover:bg-white/15 md:mx-0"
                  >
                    <span>Explorar módulo</span>
                    <span className="relative h-4 w-4 overflow-hidden">
                      <Plus className="absolute inset-0 h-4 w-4 transition-all duration-300 ease-out group-hover/btn:-translate-y-full group-hover/btn:opacity-0" />
                      <ArrowUpRight className="absolute inset-0 h-4 w-4 translate-y-full opacity-0 transition-all duration-300 ease-out group-hover/btn:translate-y-0 group-hover/btn:opacity-100" />
                    </span>
                  </a>
                </div>

                {/* Right: media (image or video) */}
                <div className="relative z-10">
                  <MediaDisplay mod={active} />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
