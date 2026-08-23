'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useHeroTheme } from '@/lib/hero-theme';

/* ─────────────────────────────────────────────
   Inline SVG icons — no external library needed
───────────────────────────────────────────── */

function IconPaciente() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7">
      <circle cx="12" cy="7" r="4" />
      <path d="M4 21c0-4 3.6-7 8-7s8 3 8 7" />
    </svg>
  );
}

function IconCita() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7">
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
      <circle cx="12" cy="16" r="1.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

function IconConsulta() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7">
      <path d="M4.5 6.5C4.5 4.6 6 3 8 3s3.5 1.6 3.5 3.5v5c0 2.8-2.2 5-5 5H6" />
      <path d="M11.5 11.5A5 5 0 0 0 16 16" />
      <circle cx="17" cy="17" r="3" />
    </svg>
  );
}

function IconFichaClinica() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7">
      <rect x="5" y="2" width="14" height="20" rx="2" />
      <path d="M9 7h6M9 11h6M9 15h4" />
      <path d="M12 2v3" />
    </svg>
  );
}

function IconFacturacion() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7">
      <path d="M4 4h16v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4z" />
      <path d="M4 8h16" />
      <path d="M12 12v4m-2-2h4" />
    </svg>
  );
}

/* ─────────────────────────────────────────────
   Workflow step definitions
───────────────────────────────────────────── */

const STEPS = [
  { id: 0, label: 'Paciente',      sublabel: 'Registro',    icon: <IconPaciente /> },
  { id: 1, label: 'Cita',          sublabel: 'Agenda',      icon: <IconCita /> },
  { id: 2, label: 'Consulta',      sublabel: 'Atención',    icon: <IconConsulta /> },
  { id: 3, label: 'Ficha Clínica', sublabel: 'Historial',   icon: <IconFichaClinica /> },
  { id: 4, label: 'Facturación',   sublabel: 'Cobro',       icon: <IconFacturacion /> },
] as const;

/* ─────────────────────────────────────────────
   Animated connector line between nodes
───────────────────────────────────────────── */

interface ConnectorProps {
  index: number;
  isVisible: boolean;
}

function Connector({ index, isVisible }: ConnectorProps) {
  return (
    <div className="relative flex-1 flex items-center" style={{ minWidth: 24 }}>
      {/* Track */}
      <div className="w-full h-[2px] rounded-full bg-[#54C5C5]/15" />
      {/* Animated fill */}
      <motion.div
        className="absolute left-0 top-0 h-[2px] rounded-full origin-left"
        style={{ background: 'linear-gradient(90deg, #54C5C5, #7FD8D8)' }}
        initial={{ scaleX: 0 }}
        animate={isVisible ? { scaleX: 1 } : { scaleX: 0 }}
        transition={{ duration: 0.5, delay: 0.3 + index * 0.45, ease: 'easeInOut' }}
      />
      {/* Moving dot along the line */}
      {isVisible && (
        <motion.div
          className="absolute top-1/2 -translate-y-1/2 h-1.5 w-1.5 rounded-full bg-[#54C5C5]"
          initial={{ left: '0%', opacity: 0 }}
          animate={{ left: ['0%', '100%'], opacity: [0, 1, 1, 0] }}
          transition={{
            duration: 0.9,
            delay: 0.5 + index * 0.45,
            ease: 'easeInOut',
            repeat: Infinity,
            repeatDelay: 2.8,
          }}
          style={{ boxShadow: '0 0 6px #54C5C5' }}
        />
      )}
    </div>
  );
}

/* ─────────────────────────────────────────────
   Single workflow node
───────────────────────────────────────────── */

interface NodeProps {
  step: (typeof STEPS)[number];
  isVisible: boolean;
  isActive: boolean;
  dark?: boolean;
}

function WorkflowNode({ step, isVisible, isActive, dark }: NodeProps) {
  return (
    <motion.div
      className="flex flex-col items-center gap-2.5"
      initial={{ opacity: 0, y: 18 }}
      animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
      transition={{ duration: 0.4, delay: 0.15 + step.id * 0.45, ease: 'easeOut' }}
    >
      {/* Circle */}
      <div
        className="workflow-node relative flex h-16 w-16 items-center justify-center rounded-full border-2 transition-all duration-700"
        style={{
          borderColor: isActive ? '#54C5C5' : 'rgba(84,197,197,0.25)',
          background: isActive
            ? 'linear-gradient(135deg, rgba(84,197,197,0.18) 0%, rgba(84,197,197,0.06) 100%)'
            : dark ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.6)',
          color: isActive ? '#54C5C5' : '#6B8FA0',
          boxShadow: isActive
            ? '0 0 0 6px rgba(84,197,197,0.08), 0 0 24px rgba(84,197,197,0.22)'
            : 'none',
          animationDelay: `${step.id * 0.5}s`,
        }}
      >
        {/* Step number badge */}
        <span
          className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold"
          style={{
            background: isActive ? '#54C5C5' : 'rgba(84,197,197,0.2)',
            color: isActive ? '#fff' : '#54C5C5',
          }}
        >
          {step.id + 1}
        </span>
        {step.icon}
      </div>

      {/* Labels */}
      <div className="text-center">
        <p
          className="text-[13px] font-semibold leading-tight transition-colors duration-700"
          style={{ color: isActive ? (dark ? '#E8F4FB' : '#0A1F2E') : (dark ? 'rgba(255,255,255,0.55)' : '#4A6572') }}
        >
          {step.label}
        </p>
        <p className="text-[11px] text-[#54C5C5]/70 font-medium">{step.sublabel}</p>
      </div>
    </motion.div>
  );
}

/* ─────────────────────────────────────────────
   Main component
───────────────────────────────────────────── */

export default function ZensyaHelix() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const diagramRef = useRef<HTMLDivElement>(null);
  const { heroTheme } = useHeroTheme();
  const dark = heroTheme === 'dark';

  const isInView = useInView(diagramRef, { once: false, margin: '-80px' });

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden py-32 md:py-44"
    >
      {/* Subtle ambient glow in the background */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 70% 60% at 70% 50%, rgba(84,197,197,0.06) 0%, transparent 70%)',
        }}
      />

      <div className="container mx-auto flex flex-col items-center gap-16 px-6 md:flex-row md:gap-12">

        {/* ── Left side — CTA content ────────────────────── */}
        <div className="relative z-10 flex-1 text-center md:text-left">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-4 inline-block rounded-full border border-[#54C5C5]/20 bg-[#54C5C5]/5 px-4 py-1.5 text-[13px] font-medium text-[#54C5C5]"
          >
            Transforma tu clínica
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mb-4 text-3xl font-bold tracking-tight text-[#0A1F2E] dark:text-white md:text-4xl lg:text-5xl"
          >
            Deja de perder tiempo,<br />
            empieza a{' '}
            <span className="text-[#54C5C5]">crecer</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mb-8 max-w-md text-lg text-[#4A6572] dark:text-white/50"
          >
            Automatiza tu gestión, optimiza agendas y enfócate en lo que importa: tus pacientes.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap gap-4 justify-center md:justify-start"
          >
            <a
              href="#precios"
              className="btn-glow btn-glow-teal inline-flex h-12 items-center rounded-full bg-[#54C5C5] px-7 text-sm font-semibold text-white"
            >
              Ver planes
            </a>
            <a
              href="#contacto"
              className="inline-flex h-12 items-center rounded-full border border-[#0A1F2E]/15 px-7 text-sm font-semibold text-[#0A1F2E] transition-all hover:border-[#54C5C5]/40 hover:shadow-md dark:border-white/15 dark:text-white"
            >
              Solicitar demo
            </a>
          </motion.div>
        </div>

        {/* ── Right side — Clinical workflow diagram ─────── */}
        <div ref={diagramRef} className="relative flex-1 flex flex-col items-center justify-center">

          {/* Card shell */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="relative w-full max-w-[640px] rounded-2xl border border-[#54C5C5]/12 p-8 pt-10 pb-10"
            style={{
              background: dark
                ? 'linear-gradient(135deg, #0E2D3E, #0A1F2E)'
                : 'rgba(255,255,255,0.72)',
              backdropFilter: 'blur(12px)',
              boxShadow: dark
                ? '0 4px 40px rgba(84,197,197,0.1), 0 1px 4px rgba(0,0,0,0.3)'
                : '0 4px 40px rgba(84,197,197,0.08), 0 1px 4px rgba(10,31,46,0.05)',
            }}
          >
            {/* Card header */}
            <div className="mb-7 flex items-center gap-2.5">
              <span
                className="flex h-2 w-2 rounded-full"
                style={{ background: '#54C5C5', boxShadow: '0 0 6px #54C5C5' }}
              />
              <span className="text-[12px] font-semibold uppercase tracking-widest text-[#54C5C5]">
                Flujo Clínico
              </span>
              <span className="ml-auto text-[11px] text-[#4A6572]/60 dark:text-white/30">Zensya ERP</span>
            </div>

            {/* Nodes + connectors row */}
            <div className="flex items-center justify-between px-1">
              {STEPS.map((step, i) => (
                <div key={step.id} className="flex items-center flex-1 min-w-0">
                  <WorkflowNode
                    step={step}
                    isVisible={isInView}
                    isActive={isInView}
                    dark={dark}
                  />
                  {i < STEPS.length - 1 && (
                    <Connector index={i} isVisible={isInView} />
                  )}
                </div>
              ))}
            </div>

            {/* Bottom "process complete" bar */}
            <div className="mt-7 overflow-hidden rounded-full h-1 bg-[#54C5C5]/10">
              <motion.div
                className="h-full rounded-full"
                style={{
                  background: 'linear-gradient(90deg, #54C5C5 0%, #7FD8D8 60%, rgba(84,197,197,0.4) 100%)',
                }}
                initial={{ width: '0%' }}
                animate={isInView ? { width: '100%' } : { width: '0%' }}
                transition={{ duration: 2.2, delay: 0.3, ease: 'easeInOut' }}
              />
            </div>

            {/* Stats row */}
            <motion.div
              className="mt-5 grid grid-cols-3 gap-3"
              initial={{ opacity: 0, y: 8 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
              transition={{ duration: 0.4, delay: 2.2 }}
            >
              {[
                { value: '< 2 min', label: 'Registro paciente' },
                { value: '100%',    label: 'Trazabilidad' },
                { value: '0 papel', label: 'Ficha digital' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl px-3 py-2.5 text-center"
                  style={{ background: 'rgba(84,197,197,0.06)', border: '1px solid rgba(84,197,197,0.12)' }}
                >
                  <p className="text-sm font-bold text-[#0A1F2E] dark:text-white">{stat.value}</p>
                  <p className="text-[10px] text-[#4A6572] mt-0.5 leading-tight dark:text-white/45">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Decorative floating dots */}
          <motion.div
            aria-hidden
            className="pointer-events-none absolute -top-4 -right-4 h-24 w-24 rounded-full"
            style={{
              background: 'radial-gradient(circle, rgba(84,197,197,0.15) 0%, transparent 70%)',
            }}
            animate={{ scale: [1, 1.15, 1], opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            aria-hidden
            className="pointer-events-none absolute -bottom-6 -left-6 h-16 w-16 rounded-full"
            style={{
              background: 'radial-gradient(circle, rgba(84,197,197,0.12) 0%, transparent 70%)',
            }}
            animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.8, 0.4] }}
            transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          />
        </div>
      </div>

      {/* Keyframe animations */}
      <style>{`
        @keyframes nodeGlow {
          0%, 100% { box-shadow: 0 0 0 4px rgba(84,197,197,0.06), 0 0 16px rgba(84,197,197,0.14); }
          50%       { box-shadow: 0 0 0 8px rgba(84,197,197,0.12), 0 0 32px rgba(84,197,197,0.28); }
        }
        .workflow-node {
          animation: nodeGlow 2.8s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}
