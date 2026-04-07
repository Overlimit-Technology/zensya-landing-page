'use client';

import Image from 'next/image';
import { motion, useMotionValue, useSpring, useInView } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { Sparkles, CircleCheck as CheckCircle, Zap, Shield, Activity, Calendar, TrendingUp, Plus, ArrowUpRight, Star, Users, Award, Cpu } from 'lucide-react';

function HeroCounter({ value, suffix = '' }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, { duration: 1800 });
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      motionValue.set(value);
    }
  }, [isInView, motionValue, value]);

  useEffect(() => {
    const unsubscribe = springValue.on('change', (latest) => {
      if (ref.current) {
        const hasDecimal = value % 1 !== 0;
        ref.current.textContent = `${hasDecimal ? latest.toFixed(1) : Math.floor(latest)}${suffix}`;
      }
    });
    return unsubscribe;
  }, [springValue, suffix, value]);

  return <span ref={ref}>0{suffix}</span>;
}

const heroStats = [
  { value: 100, suffix: 'k+', label: 'Resenas positivas', icon: Star },
  { value: 78, suffix: 'k+', label: 'Usuarios satisfechos', icon: Users },
  { value: 9.5, suffix: '/10', label: 'Calificacion general', icon: Award },
  { value: 99, suffix: '%', label: 'Automatizacion', icon: Cpu },
];

export default function Hero() {
  const floatingAnimation1 = { y: [0, -20, 0] };
  const floatingAnimation2 = { y: [0, -15, 0] };
  const floatingAnimation3 = { y: [0, -25, 0] };
  const floatingAnimation4 = { y: [0, -18, 0] };

  const floatingTransition1 = {
    duration: 3,
    repeat: Infinity,
    ease: 'easeInOut' as const,
  };

  const floatingTransition2 = {
    duration: 4,
    repeat: Infinity,
    ease: 'easeInOut' as const,
    delay: 0.5,
  };

  const floatingTransition3 = {
    duration: 3.5,
    repeat: Infinity,
    ease: 'easeInOut' as const,
    delay: 1,
  };

  const floatingTransition4 = {
    duration: 4.5,
    repeat: Infinity,
    ease: 'easeInOut' as const,
    delay: 1.8,
  };

  return (
    <section className="relative overflow-hidden pb-20 pt-28" id="inicio">
      {/* Sky light rays – remove this block to revert */}
      <div className="sky-aurora">
        <div className="sky-ray sky-ray--1" />
        <div className="sky-ray sky-ray--2" />
        <div className="sky-ray sky-ray--3" />
        <div className="sky-ray sky-ray--4" />
        <div className="sky-ray sky-ray--5" />
        <div className="sky-ray sky-ray--6" />
      </div>

      {/* Background decorative layers */}
      <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-white via-white/92 to-transparent" />
      <div className="hero-corner-fall absolute -left-10 -top-8 h-[28rem] w-48 lg:w-56" />
      <div className="hero-corner-fall hero-corner-fall-right absolute -right-10 -top-8 h-[28rem] w-48 lg:w-56" />
      <div className="hero-corner-beam absolute -left-24 -top-16 h-80 w-[26rem] rounded-b-[9rem]" />
      <div className="hero-corner-beam hero-corner-beam-right absolute -right-24 -top-16 h-80 w-[26rem] rounded-b-[9rem]" />
      <div className="absolute left-[-9rem] top-16 h-80 w-80 rounded-full bg-[#E8F4FB] blur-[120px]" />
      <div className="absolute right-[-8rem] top-12 h-72 w-72 rounded-full bg-[#EAF7F5] blur-[120px]" />

      {/* Background video */}
      <div className="absolute inset-x-0 top-0 hidden h-[44rem] overflow-hidden lg:block">
        <div className="absolute inset-x-[-14%] top-8 h-[33rem] [clip-path:ellipse(78%_92%_at_50%_8%)]">
          <video
            className="h-full w-full scale-[1.08] object-cover object-center opacity-[0.32] saturate-[0.92]"
            autoPlay
            loop
            muted
            playsInline
            preload="none"
          >
            <source
              src="/images/wea%20blanca%20%E2%80%90%20Hecho%20con%20Clipchamp%20(2).mp4"
              type="video/mp4"
            />
          </video>
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.28)_0%,rgba(255,255,255,0.08)_42%,rgba(255,255,255,0.88)_100%)]" />
          <div className="absolute inset-x-[8%] top-0 h-28 bg-[radial-gradient(circle_at_top,rgba(0,191,179,0.12),transparent_62%)] blur-2xl" />
        </div>
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-white via-white/88 to-transparent" />
        <div className="absolute inset-x-0 top-[18rem] h-[22rem] bg-[linear-gradient(180deg,rgba(232,244,251,0.08)_0%,rgba(255,255,255,0.45)_44%,rgba(234,247,245,0.88)_100%)]" />
      </div>

      {/* Watermark logo */}
      <div className="absolute bottom-0 left-1/2 top-[56%] hidden w-[min(1120px,calc(100vw-96px))] -translate-x-1/2 overflow-hidden lg:block">
        <Image
          src="/images/Mesa%20de%20trabajo%204.png"
          alt=""
          fill
          loading="lazy"
          className="object-contain object-bottom opacity-[0.14]"
        />
      </div>

      <div className="absolute inset-x-0 top-20 hidden h-[34rem] bg-[linear-gradient(180deg,rgba(232,244,251,0.38)_0%,rgba(255,255,255,0.44)_46%,rgba(234,247,245,0.18)_100%)] lg:block" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(232,244,251,0.52),rgba(255,255,255,0.34)_42%,rgba(234,247,245,0.44)_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(0,191,179,0.08),transparent_42%)]" />
      <div className="absolute inset-x-0 bottom-0 h-28 bg-[linear-gradient(180deg,rgba(255,255,255,0)_0%,rgba(255,255,255,0.82)_52%,rgba(234,247,245,1)_100%)]" />

      {/* Main hero content */}
      <div className="container relative z-10 mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          className="mx-auto max-w-4xl text-center"
        >
          {/* AI Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-5 mt-3 inline-flex items-center gap-2 rounded-full border border-[rgba(0,191,179,0.35)] bg-white/88 px-4 py-2 text-[#4A6572] shadow-[0_12px_32px_rgba(0,100,100,0.06)] backdrop-blur-sm"
          >
            <span className="relative flex h-5 w-5 items-center justify-center">
              <Sparkles className="h-4 w-4 text-[#00BFB3]" />
              <span className="badge-shimmer absolute inset-0 rounded-full" />
            </span>
            <span className="text-sm font-medium">Nuevo · Potenciado con inteligencia artificial</span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
            className="hero-glow-text mb-5 text-5xl font-extrabold tracking-[-1.5px] text-[#0A1F2E] md:text-[64px] md:leading-[1.08]"
          >
            Software hecho por Medicos para Medicos
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mx-auto mb-7 max-w-2xl text-xl leading-relaxed text-[#4A6572]"
          >
            Un software para optimizar la gestion clinica y administrativa de tu clinica.
          </motion.p>

          {/* Value props pills */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mb-10 flex flex-wrap items-center justify-center gap-3"
          >
            {[
              { icon: CheckCircle, label: 'Personalizable' },
              { icon: Zap, label: 'Maximo rendimiento' },
              { icon: Shield, label: 'Maxima seguridad' },
            ].map((item) => (
              <motion.div
                key={item.label}
                whileHover={{ scale: 1.05, y: -2 }}
                transition={{ type: 'spring', stiffness: 400, damping: 17 }}
                className="flex items-center gap-2 rounded-full border border-[#CBD8DE] bg-white/92 px-4 py-2 text-[#0A1F2E] shadow-[0_10px_20px_rgba(0,100,100,0.04)]"
              >
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[rgba(0,190,179,0.15)]">
                  <item.icon className="h-3.5 w-3.5 text-[#00BFB3]" />
                </span>
                <span className="text-sm font-medium">{item.label}</span>
              </motion.div>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="flex flex-wrap items-center justify-center gap-4"
          >
            <a
              href="#beneficios"
              className="btn-glow btn-glow-primary group relative inline-flex h-12 items-center gap-2.5 rounded-full bg-[#0A1F2E] px-7 text-base font-semibold text-white"
            >
              <span>Mas informacion</span>
              <span className="relative h-5 w-5 overflow-hidden">
                <Plus className="absolute inset-0 h-5 w-5 transition-all duration-300 ease-out group-hover:-translate-y-full group-hover:opacity-0" />
                <ArrowUpRight className="absolute inset-0 h-5 w-5 translate-y-full opacity-0 transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100" />
              </span>
            </a>
            <a
              href="#contacto"
              className="btn-glow btn-glow-outline group relative inline-flex h-12 items-center gap-2.5 rounded-full bg-white px-7 text-base font-semibold text-[#0A1F2E]"
            >
              <span>Obten tu demo</span>
              <span className="relative h-5 w-5 overflow-hidden">
                <Plus className="absolute inset-0 h-5 w-5 transition-all duration-300 ease-out group-hover:-translate-y-full group-hover:opacity-0" />
                <ArrowUpRight className="absolute inset-0 h-5 w-5 translate-y-full opacity-0 transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100" />
              </span>
            </a>
          </motion.div>
        </motion.div>

          {/* Floating dashboard cards – positioned at button height */}
          {/* Total Revenue Card */}
          <motion.div
            animate={floatingAnimation1}
            transition={floatingTransition1}
            className="absolute -left-20 bottom-[-4rem] z-10 hidden w-56 rounded-2xl border border-white/80 bg-[rgba(255,255,255,0.96)] p-5 text-left shadow-[0_24px_64px_rgba(0,100,100,0.08)] backdrop-blur-lg xl:block"
          >
            <div className="mb-2 text-sm text-[#4A6572]">Total revenue</div>
            <div className="mb-2 text-3xl font-bold text-[#0A1F2E]">$18,055.94</div>
            <div className="text-sm font-medium text-[#E67E22]">+15.03%</div>
            <div className="mt-4 h-24 overflow-hidden rounded-xl bg-gradient-to-br from-[#F5FAFD] via-white to-[#F3FCFA]">
              <svg viewBox="0 0 200 80" className="h-full w-full">
                <path
                  d="M0 60 Q30 50, 50 55 T100 35 T150 45 T200 20"
                  fill="none"
                  stroke="#00BFB3"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  d="M0 60 Q30 50, 50 55 T100 35 T150 45 T200 20 V80 H0 Z"
                  fill="url(#chartGradient)"
                  opacity="0.15"
                />
                <defs>
                  <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#00BFB3" />
                    <stop offset="100%" stopColor="#00BFB3" stopOpacity="0" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </motion.div>

          {/* Active Users Card */}
          <motion.div
            animate={floatingAnimation2}
            transition={floatingTransition2}
            className="absolute -left-20 bottom-[13rem] z-20 hidden w-64 rounded-2xl border border-white/80 bg-[rgba(255,255,255,0.96)] p-5 text-left shadow-[0_24px_64px_rgba(0,100,100,0.08)] backdrop-blur-lg xl:block"
          >
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#00BFB3] text-white shadow-[0_8px_20px_rgba(0,191,179,0.3)]">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <div className="font-semibold text-[#4A6572]">Total active users</div>
                <div className="text-2xl font-bold text-[#0A1F2E]">150K+</div>
              </div>
            </div>
            <div className="flex gap-2">
              <div className="h-8 w-8 rounded-full bg-gradient-to-br from-[#F2C28D] to-[#E67E22] shadow-sm" />
              <div className="h-8 w-8 rounded-full bg-gradient-to-br from-[#7BDDD6] to-[#00BFB3] shadow-sm" />
              <div className="h-8 w-8 rounded-full bg-gradient-to-br from-[#BCEDE8] to-[#72D6CB] shadow-sm" />
              <div className="h-8 w-8 rounded-full bg-gradient-to-br from-[#D8E3E8] to-[#CBD8DE] shadow-sm" />
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F5FAFD] text-xs font-semibold text-[#4A6572]">
                +12
              </div>
            </div>
          </motion.div>

          {/* Products Card */}
          <motion.div
            animate={floatingAnimation3}
            transition={floatingTransition3}
            className="absolute -right-16 bottom-[14rem] z-10 hidden w-56 rounded-2xl border border-white/80 bg-[rgba(255,255,255,0.96)] p-5 text-left shadow-[0_24px_64px_rgba(0,100,100,0.08)] backdrop-blur-lg xl:block"
          >
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="mb-1 text-sm text-[#4A6572]">Digital Product</div>
                <div className="text-2xl font-bold text-[#00BFB3]">5,490</div>
              </div>
              <div>
                <div className="mb-1 text-sm text-[#4A6572]">Physical Product</div>
                <div className="text-2xl font-bold text-[#E67E22]">8,370</div>
              </div>
            </div>
          </motion.div>

          {/* Appointments Card */}
          <motion.div
            animate={floatingAnimation4}
            transition={floatingTransition4}
            className="absolute -right-16 bottom-[-2rem] z-10 hidden rounded-2xl border border-white/80 bg-[rgba(255,255,255,0.96)] p-4 text-left shadow-[0_24px_64px_rgba(0,100,100,0.10)] backdrop-blur-lg xl:block"
            style={{ width: '15rem' }}
          >
            <div className="mb-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[rgba(0,191,179,0.12)]">
                  <Calendar className="h-4 w-4 text-[#00BFB3]" />
                </div>
                <span className="text-sm font-semibold text-[#0A1F2E]">Citas de hoy</span>
              </div>
              <motion.div
                animate={{ scale: [1, 1.25, 1], opacity: [1, 0.6, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                className="h-2.5 w-2.5 rounded-full bg-[#00BFB3]"
              />
            </div>

            <div className="mb-3 flex items-end gap-2">
              <span className="text-3xl font-bold text-[#0A1F2E]">24</span>
              <div className="mb-1 flex items-center gap-1 text-xs font-medium text-[#00BFB3]">
                <TrendingUp className="h-3.5 w-3.5" />
                <span>+3 vs ayer</span>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              {[40, 65, 50, 80, 55, 70, 90, 60].map((h, i) => (
                <motion.div
                  key={i}
                  animate={{ scaleY: [0.6, 1, 0.6] }}
                  transition={{
                    duration: 1.6,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: i * 0.12,
                  }}
                  className="w-4 origin-bottom rounded-sm bg-gradient-to-t from-[#00BFB3] to-[#7BDDD6]"
                  style={{ height: `${h * 0.48}px` }}
                />
              ))}
            </div>

            <div className="mt-3 flex items-center gap-2 rounded-lg bg-[rgba(0,191,179,0.06)] px-3 py-2">
              <Activity className="h-3.5 w-3.5 text-[#00BFB3]" />
              <span className="text-xs text-[#4A6572]">
                <span className="font-semibold text-[#0A1F2E]">18</span> confirmadas &nbsp;·&nbsp;
                <span className="font-semibold text-[#E67E22]">6</span> pendientes
              </span>
            </div>
          </motion.div>
      </div>
      <div className="hero-bottom-divider" aria-hidden="true" />
    </section>
  );
}
