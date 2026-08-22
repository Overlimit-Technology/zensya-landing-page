'use client';

import { motion, useMotionValue, useSpring, useInView, useScroll, useTransform } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { Sparkles, CircleCheck as CheckCircle, Zap, Shield, Plus, ArrowUpRight, Star, Users, Award, Cpu, Activity, Calendar, TrendingUp } from 'lucide-react';
import Image from 'next/image';
import { useHeroTheme } from '@/lib/hero-theme';
import ParticleField from './ParticleField';
import Hero3DObject from './Hero3DObject';

function HeroCounter({ value, suffix = '' }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, { duration: 1800 });
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) motionValue.set(value);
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
  { value: 100, suffix: 'k+', label: 'Reseñas positivas', icon: Star },
  { value: 78, suffix: 'k+', label: 'Usuarios satisfechos', icon: Users },
  { value: 9.5, suffix: '/10', label: 'Calificación general', icon: Award },
  { value: 99, suffix: '%', label: 'Automatización', icon: Cpu },
];

const featurePills = [
  { icon: CheckCircle, label: 'Personalizable' },
  { icon: Zap, label: 'Máximo rendimiento' },
  { icon: Shield, label: 'Máxima seguridad' },
];

export default function Hero() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { heroTheme } = useHeroTheme();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.95]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const rotateX = useTransform(scrollYProgress, [0, 0.5], [0, 8]);

  // Floating animations for light hero cards
  const floatAnim1 = { y: [0, -20, 0] };
  const floatAnim2 = { y: [0, -15, 0] };
  const floatAnim3 = { y: [0, -25, 0] };
  const floatAnim4 = { y: [0, -18, 0] };
  const floatTrans1 = { duration: 3, repeat: Infinity, ease: 'easeInOut' as const };
  const floatTrans2 = { duration: 4, repeat: Infinity, ease: 'easeInOut' as const, delay: 0.5 };
  const floatTrans3 = { duration: 3.5, repeat: Infinity, ease: 'easeInOut' as const, delay: 1 };
  const floatTrans4 = { duration: 4.5, repeat: Infinity, ease: 'easeInOut' as const, delay: 1.8 };

  /* ─── LIGHT HERO ─────────────────────────────────────── */
  if (heroTheme === 'light') {
    return (
      <section ref={sectionRef} className="relative z-0 min-h-screen overflow-hidden pb-20 pt-28" id="inicio">
        {/* Sky light rays */}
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

        {/* Animated wave background */}
        <div className="pointer-events-none absolute inset-x-0 top-0 hidden h-[44rem] overflow-hidden lg:block">
          <div className="absolute inset-x-[-14%] top-8 h-[33rem]" style={{ clipPath: 'ellipse(78% 92% at 50% 8%)' }}>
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
          <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-white via-white/85 to-transparent" />
        </div>

        {/* Watermark logo */}
        <div className="absolute bottom-0 left-1/2 top-[56%] hidden w-[min(1120px,calc(100vw-96px))] -translate-x-1/2 overflow-hidden lg:block">
          <Image
            src="/images/Mesa de trabajo 4.png"
            alt=""
            fill
            priority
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
            {/* Badge */}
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

            {/* Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
              className="hero-glow-text mb-5 text-5xl font-extrabold tracking-[-1.5px] text-[#0A1F2E] md:text-[64px] md:leading-[1.08]"
            >
              Software hecho por Médicos para Médicos
            </motion.h1>

            {/* Subheading */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mx-auto mb-7 max-w-2xl text-xl leading-relaxed text-[#4A6572]"
            >
              Un software para optimizar la gestión clínica y administrativa de tu clínica.
            </motion.p>

            {/* Feature pills */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="mb-10 flex flex-wrap items-center justify-center gap-3"
            >
              {featurePills.map((item) => (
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
                <span>Más información</span>
                <span className="relative h-5 w-5 overflow-hidden">
                  <Plus className="absolute inset-0 h-5 w-5 transition-all duration-300 ease-out group-hover:-translate-y-full group-hover:opacity-0" />
                  <ArrowUpRight className="absolute inset-0 h-5 w-5 translate-y-full opacity-0 transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100" />
                </span>
              </a>
              <a
                href="#contacto"
                className="btn-glow btn-glow-outline group relative inline-flex h-12 items-center gap-2.5 rounded-full bg-white px-7 text-base font-semibold text-[#0A1F2E]"
              >
                <span>Obtén tu demo</span>
                <span className="relative h-5 w-5 overflow-hidden">
                  <Plus className="absolute inset-0 h-5 w-5 transition-all duration-300 ease-out group-hover:-translate-y-full group-hover:opacity-0" />
                  <ArrowUpRight className="absolute inset-0 h-5 w-5 translate-y-full opacity-0 transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100" />
                </span>
              </a>
            </motion.div>
          </motion.div>

          {/* 4 Floating glass cards — outer div: scroll parallax (y1/y2), inner: float bounce */}

          {/* LEFT BOTTOM — Total Revenue */}
          <motion.div style={{ y: y1 }} className="absolute -left-20 bottom-[-4rem] z-10 hidden xl:block">
            <motion.div
              animate={floatAnim1}
              transition={floatTrans1}
              className="w-56 rounded-2xl border border-white/80 bg-[rgba(255,255,255,0.96)] p-5 text-left shadow-[0_24px_64px_rgba(0,100,100,0.08)] backdrop-blur-lg"
            >
            <div className="mb-2 text-sm text-[#4A6572]">Total revenue</div>
            <div className="mb-2 text-3xl font-bold text-[#0A1F2E]">$18,055.94</div>
            <div className="text-sm font-medium text-[#E67E22]">+15.03%</div>
            <div className="mt-4 h-24 overflow-hidden rounded-xl bg-gradient-to-br from-[#F5FAFD] via-white to-[#F3FCFA]">
              <svg viewBox="0 0 200 80" className="h-full w-full">
                <path d="M0 60 Q30 50, 50 55 T100 35 T150 45 T200 20" fill="none" stroke="#00BFB3" strokeWidth="2" strokeLinecap="round" />
                <path d="M0 60 Q30 50, 50 55 T100 35 T150 45 T200 20 V80 H0 Z" fill="url(#chartGradientL)" opacity="0.15" />
                <defs>
                  <linearGradient id="chartGradientL" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#00BFB3" />
                    <stop offset="100%" stopColor="#00BFB3" stopOpacity="0" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
            </motion.div>
          </motion.div>

          {/* LEFT TOP — Total active users */}
          <motion.div style={{ y: y2 }} className="absolute -left-20 bottom-[13rem] z-20 hidden xl:block">
            <motion.div
              animate={floatAnim2}
              transition={floatTrans2}
              className="w-64 rounded-2xl border border-white/80 bg-[rgba(255,255,255,0.96)] p-5 text-left shadow-[0_24px_64px_rgba(0,100,100,0.08)] backdrop-blur-lg"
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
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F5FAFD] text-xs font-semibold text-[#4A6572]">+12</div>
            </div>
            </motion.div>
          </motion.div>

          {/* RIGHT TOP — Digital / Physical Product */}
          <motion.div style={{ y: y2 }} className="absolute -right-16 bottom-[14rem] z-10 hidden xl:block">
            <motion.div
              animate={floatAnim3}
              transition={floatTrans3}
              className="w-56 rounded-2xl border border-white/80 bg-[rgba(255,255,255,0.96)] p-5 text-left shadow-[0_24px_64px_rgba(0,100,100,0.08)] backdrop-blur-lg"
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
          </motion.div>

          {/* RIGHT BOTTOM — Citas de hoy */}
          <motion.div style={{ y: y1 }} className="absolute -right-16 bottom-[-2rem] z-10 hidden xl:block">
          <motion.div
            animate={floatAnim4}
            transition={floatTrans4}
            className="rounded-2xl border border-white/80 bg-[rgba(255,255,255,0.96)] p-4 text-left shadow-[0_24px_64px_rgba(0,100,100,0.10)] backdrop-blur-lg"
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
                  transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut', delay: i * 0.12 }}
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
          </motion.div>
        </div>

        <div className="hero-bottom-divider" aria-hidden="true" />

        {/* GSAP anchor */}
        <div
          id="card-dummy"
          style={{ position: 'absolute', bottom: '6rem', left: '50%', transform: 'translateX(-50%)', width: 300, height: 182, pointerEvents: 'none' }}
        />
      </section>
    );
  }

  /* ─── DARK HERO ──────────────────────────────────────── */
  return (
    <section ref={sectionRef} className="relative z-0 min-h-screen overflow-hidden" id="inicio">
      {/* Animated mesh gradient */}
      <div className="hero-mesh absolute inset-0" />

      {/* Particles */}
      <ParticleField />

      {/* 3D cube */}
      <Hero3DObject />

      {/* Geometric shapes */}
      <div className="pointer-events-none absolute inset-0 z-[2] overflow-hidden">
        <motion.div style={{ y: y1 }} className="absolute left-[8%] top-[15%] animate-float-rotate">
          <div className="h-20 w-20 rotate-45 rounded-lg border-2 border-white/10" />
        </motion.div>
        <motion.div style={{ y: y2 }} className="absolute right-[12%] top-[25%] animate-float-slow">
          <div className="h-16 w-16 rounded-full border-2 border-white/10" />
        </motion.div>
        <motion.div style={{ y: y1 }} className="absolute bottom-[30%] left-[15%] animate-float-slow">
          <div className="h-12 w-12 rotate-45 border-2 border-[#7FD8D8]/20" />
        </motion.div>
        <div className="animate-float absolute right-[20%] top-[40%] h-3 w-3 rounded-full bg-[#7FD8D8]/30" />
        <div className="animate-float-slow absolute left-[25%] top-[60%] h-2 w-2 rounded-full bg-white/20" />
        <div className="animate-float absolute left-[45%] top-[20%] h-2 w-2 rounded-full bg-[#7FD8D8]/20" />
      </div>

      {/* Bottom fade */}
      <div className="absolute inset-0 z-[3] bg-gradient-to-b from-transparent via-transparent to-[#0A1F2E]" />

      {/* Main content */}
      <motion.div style={{ y: y2, scale, opacity }} className="container relative z-10 mx-auto px-6 pb-32 pt-36">
        <motion.div style={{ perspective: 1200 }} className="mx-auto max-w-4xl text-center">
          <motion.div style={{ rotateX }}>
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2.5 text-white/90 backdrop-blur-md"
            >
              <span className="relative flex h-5 w-5 items-center justify-center">
                <Sparkles className="h-4 w-4 text-accent" />
                <span className="badge-shimmer absolute inset-0 rounded-full" />
              </span>
              <span className="text-sm font-medium">Nuevo · Potenciado con inteligencia artificial</span>
            </motion.div>

            {/* Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.3, ease: 'easeOut' }}
              className="hero-glow-text mb-6 text-5xl font-extrabold tracking-[-2px] md:text-7xl md:leading-[1.05]"
            >
              Software hecho por Médicos para Médicos
            </motion.h1>

            {/* Subheading */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.45 }}
              className="mx-auto mb-8 max-w-2xl text-xl leading-relaxed text-white/70"
            >
              Un software para optimizar la gestión clínica y administrativa de tu clínica.
            </motion.p>

            {/* Feature pills */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.55 }}
              className="mb-10 flex flex-wrap items-center justify-center gap-3"
            >
              {featurePills.map((item) => (
                <motion.div
                  key={item.label}
                  whileHover={{ scale: 1.05, y: -2 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 17 }}
                  className="flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-white backdrop-blur-sm"
                >
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#54C5C5]/30">
                    <item.icon className="h-3.5 w-3.5 text-[#7FD8D8]" />
                  </span>
                  <span className="text-sm font-medium">{item.label}</span>
                </motion.div>
              ))}
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.65 }}
              className="flex flex-wrap items-center justify-center gap-4"
            >
              <a
                href="#contacto"
                className="btn-glow btn-glow-celeste group relative inline-flex h-14 items-center gap-2.5 rounded-full bg-primary px-8 text-base font-semibold text-primary-foreground shadow-[0_0_24px_rgba(84,197,197,0.4),0_8px_32px_rgba(84,197,197,0.25)]"
              >
                <span>Obtén tu demo</span>
                <span className="relative h-5 w-5 overflow-hidden">
                  <Plus className="absolute inset-0 h-5 w-5 transition-all duration-300 ease-out group-hover:-translate-y-full group-hover:opacity-0" />
                  <ArrowUpRight className="absolute inset-0 h-5 w-5 translate-y-full opacity-0 transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100" />
                </span>
              </a>
              <a
                href="#beneficios"
                className="group relative inline-flex h-14 items-center gap-2.5 rounded-full border-2 border-white/40 bg-white/20 px-8 text-base font-semibold text-white backdrop-blur-md shadow-[0_4px_20px_rgba(255,255,255,0.1)] transition-all duration-300 hover:border-white/60 hover:bg-white/30 hover:shadow-[0_4px_28px_rgba(255,255,255,0.18)]"
              >
                <span>Más información</span>
                <span className="relative h-5 w-5 overflow-hidden">
                  <Plus className="absolute inset-0 h-5 w-5 transition-all duration-300 ease-out group-hover:-translate-y-full group-hover:opacity-0" />
                  <ArrowUpRight className="absolute inset-0 h-5 w-5 translate-y-full opacity-0 transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100" />
                </span>
              </a>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Stats grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.85 }}
          className="mx-auto mt-16 grid max-w-3xl grid-cols-2 gap-4 md:grid-cols-4"
        >
          {heroStats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.9 + i * 0.1 }}
              whileHover={{ scale: 1.05, y: -4 }}
              className="group rounded-2xl border border-white/10 bg-white/[0.07] p-4 text-center backdrop-blur-md transition-colors duration-300 hover:bg-white/[0.12]"
            >
              <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-[#54C5C5]/20 transition-all duration-300 group-hover:scale-110 group-hover:bg-[#54C5C5]/30">
                <stat.icon className="h-5 w-5 text-[#7FD8D8]" />
              </div>
              <div className="text-2xl font-bold text-white md:text-3xl">
                <HeroCounter value={stat.value} suffix={stat.suffix} />
              </div>
              <p className="mt-1 text-xs font-medium text-white/50">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Left floating card */}
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, delay: 1 }}
        style={{ y: y1 }}
        className="absolute left-8 top-[38%] z-10 hidden xl:block"
      >
        <div className="animate-float w-56 rounded-2xl border border-white/15 bg-white/10 p-5 text-left backdrop-blur-xl">
          <div className="mb-2 text-sm text-white/60">Ingresos totales</div>
          <div className="mb-2 text-3xl font-bold text-white">$18,055.94</div>
          <div className="text-sm font-medium text-accent">+15.03%</div>
          <div className="mt-4 h-16 overflow-hidden rounded-xl bg-white/5">
            <svg viewBox="0 0 200 60" className="h-full w-full">
              <path d="M0 45 Q30 35, 50 40 T100 25 T150 30 T200 10" fill="none" stroke="#7FD8D8" strokeWidth="2" strokeLinecap="round" />
              <path d="M0 45 Q30 35, 50 40 T100 25 T150 30 T200 10 V60 H0 Z" fill="url(#heroChartGrad)" opacity="0.2" />
              <defs>
                <linearGradient id="heroChartGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#7FD8D8" />
                  <stop offset="100%" stopColor="#7FD8D8" stopOpacity="0" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>
      </motion.div>

      {/* Right floating card */}
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, delay: 1.2 }}
        style={{ y: y2 }}
        className="absolute right-8 top-[33%] z-10 hidden xl:block"
      >
        <div className="animate-float w-60 rounded-2xl border border-white/15 bg-white/10 p-5 text-left backdrop-blur-xl" style={{ animationDelay: '1s' }}>
          <div className="mb-3 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#54C5C5] text-white shadow-[0_8px_20px_rgba(84,197,197,0.3)]">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <div className="text-sm font-semibold text-white/70">Usuarios activos</div>
              <div className="text-2xl font-bold text-white">150K+</div>
            </div>
          </div>
          <div className="flex gap-2">
            <div className="h-8 w-8 rounded-full bg-gradient-to-br from-[#F2C28D] to-[#E67E22] shadow-sm" />
            <div className="h-8 w-8 rounded-full bg-gradient-to-br from-[#7BDDD6] to-[#54C5C5] shadow-sm" />
            <div className="h-8 w-8 rounded-full bg-gradient-to-br from-[#BCEDE8] to-[#7FD8D8] shadow-sm" />
            <div className="h-8 w-8 rounded-full bg-gradient-to-br from-[#D8E3E8] to-[#CBD8DE] shadow-sm" />
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-xs font-semibold text-white/70">+12</div>
          </div>
        </div>
      </motion.div>

      {/* GSAP anchor */}
      <div
        id="card-dummy"
        style={{ position: 'absolute', bottom: '6rem', left: '50%', transform: 'translateX(-50%)', width: 300, height: 182, pointerEvents: 'none' }}
      />
    </section>
  );
}
