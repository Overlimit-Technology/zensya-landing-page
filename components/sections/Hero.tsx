'use client';

import Image from 'next/image';
import { motion, useMotionValue, useSpring, useInView, useScroll, useTransform } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { Sparkles, CircleCheck as CheckCircle, Zap, Shield, Plus, ArrowUpRight, Star, Users, Award, Cpu } from 'lucide-react';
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
  { value: 100, suffix: 'k+', label: 'Resenas positivas', icon: Star },
  { value: 78, suffix: 'k+', label: 'Usuarios satisfechos', icon: Users },
  { value: 9.5, suffix: '/10', label: 'Calificacion general', icon: Award },
  { value: 99, suffix: '%', label: 'Automatizacion', icon: Cpu },
];

export default function Hero() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // 3D parallax transforms
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.95]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const rotateX = useTransform(scrollYProgress, [0, 0.5], [0, 8]);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen overflow-hidden"
      id="inicio"
    >
      {/* Animated mesh gradient background */}
      <div className="hero-mesh absolute inset-0" />

      {/* Particle field */}
      <ParticleField />

      {/* 3D rotating cube */}
      <Hero3DObject />

      {/* Geometric floating shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-[2]">
        {/* Hexagon */}
        <motion.div
          style={{ y: y1 }}
          className="absolute top-[15%] left-[8%] animate-float-rotate"
        >
          <div className="w-20 h-20 border-2 border-white/10 rotate-45 rounded-lg" />
        </motion.div>

        {/* Circle */}
        <motion.div
          style={{ y: y2 }}
          className="absolute top-[25%] right-[12%] animate-float-slow"
        >
          <div className="w-16 h-16 rounded-full border-2 border-white/10" />
        </motion.div>

        {/* Diamond */}
        <motion.div
          style={{ y: y1 }}
          className="absolute bottom-[30%] left-[15%] animate-float-slow"
        >
          <div className="w-12 h-12 border-2 border-[#7FD8D8]/20 rotate-45" />
        </motion.div>

        {/* Small dots */}
        <div className="absolute top-[40%] right-[20%] w-3 h-3 rounded-full bg-[#7FD8D8]/30 animate-float" />
        <div className="absolute top-[60%] left-[25%] w-2 h-2 rounded-full bg-white/20 animate-float-slow" />
        <div className="absolute top-[20%] left-[45%] w-2 h-2 rounded-full bg-[#7FD8D8]/20 animate-float" />
      </div>

      {/* Gradient overlays */}
      <div className="absolute inset-0 z-[3] bg-gradient-to-b from-transparent via-transparent to-[#FAFCFB]" />

      {/* Main hero content */}
      <motion.div
        style={{ y: y2, scale, opacity }}
        className="container relative z-10 mx-auto px-6 pt-36 pb-32"
      >
        <motion.div
          style={{ perspective: 1200 }}
          className="mx-auto max-w-4xl text-center"
        >
          <motion.div style={{ rotateX }}>
            {/* AI Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2.5 text-white/90 backdrop-blur-md"
            >
              <span className="relative flex h-5 w-5 items-center justify-center">
                <Sparkles className="h-4 w-4 text-[#7FD8D8]" />
                <span className="badge-shimmer absolute inset-0 rounded-full" />
              </span>
              <span className="text-sm font-medium">Nuevo · Potenciado con inteligencia artificial</span>
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.3, ease: 'easeOut' }}
              className="hero-glow-text mb-6 text-5xl font-extrabold tracking-[-2px] md:text-7xl md:leading-[1.05]"
            >
              Software hecho por Medicos para Medicos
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

            {/* Value props pills */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.55 }}
              className="mb-10 flex flex-wrap items-center justify-center gap-3"
            >
              {[
                { icon: CheckCircle, label: 'Personalizable' },
                { icon: Zap, label: 'Máximo rendimiento' },
                { icon: Shield, label: 'Máxima seguridad' },
              ].map((item) => (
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

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.65 }}
              className="flex flex-wrap items-center justify-center gap-4"
            >
              <a
                href="#beneficios"
                className="btn-glow btn-glow-celeste group relative inline-flex h-14 items-center gap-2.5 rounded-full bg-[#54C5C5] px-8 text-base font-semibold text-white shadow-[0_0_24px_rgba(84,197,197,0.4),0_8px_32px_rgba(84,197,197,0.25)]"
              >
                <span>Mas Información</span>
                <span className="relative h-5 w-5 overflow-hidden">
                  <Plus className="absolute inset-0 h-5 w-5 transition-all duration-300 ease-out group-hover:-translate-y-full group-hover:opacity-0" />
                  <ArrowUpRight className="absolute inset-0 h-5 w-5 translate-y-full opacity-0 transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100" />
                </span>
              </a>
              <a
                href="#contacto"
                className="group relative inline-flex h-14 items-center gap-2.5 rounded-full border-2 border-white/40 bg-white/20 px-8 text-base font-semibold text-white backdrop-blur-md shadow-[0_4px_20px_rgba(255,255,255,0.1)] transition-all duration-300 hover:bg-white/30 hover:border-white/60 hover:shadow-[0_4px_28px_rgba(255,255,255,0.18)]"
              >
                <span>Obten tu demo</span>
                <span className="relative h-5 w-5 overflow-hidden">
                  <Plus className="absolute inset-0 h-5 w-5 transition-all duration-300 ease-out group-hover:-translate-y-full group-hover:opacity-0" />
                  <ArrowUpRight className="absolute inset-0 h-5 w-5 translate-y-full opacity-0 transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100" />
                </span>
              </a>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Hero Stats Counters */}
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
              <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-[#54C5C5]/20 transition-all duration-300 group-hover:bg-[#54C5C5]/30 group-hover:scale-110">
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

      {/* Floating dashboard cards */}
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, delay: 1 }}
        style={{ y: y1 }}
        className="absolute left-8 top-[40%] z-10 hidden xl:block"
      >
        <div className="animate-float w-56 rounded-2xl border border-white/15 bg-white/10 p-5 text-left backdrop-blur-xl">
          <div className="mb-2 text-sm text-white/60">Total revenue</div>
          <div className="mb-2 text-3xl font-bold text-white">$18,055.94</div>
          <div className="text-sm font-medium text-[#7FD8D8]">+15.03%</div>
          <div className="mt-4 h-16 overflow-hidden rounded-xl bg-white/5">
            <svg viewBox="0 0 200 60" className="h-full w-full">
              <path
                d="M0 45 Q30 35, 50 40 T100 25 T150 30 T200 10"
                fill="none"
                stroke="#7FD8D8"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M0 45 Q30 35, 50 40 T100 25 T150 30 T200 10 V60 H0 Z"
                fill="url(#heroChartGrad)"
                opacity="0.2"
              />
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

      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, delay: 1.2 }}
        style={{ y: y2 }}
        className="absolute right-8 top-[35%] z-10 hidden xl:block"
      >
        <div className="animate-float w-60 rounded-2xl border border-white/15 bg-white/10 p-5 text-left backdrop-blur-xl" style={{ animationDelay: '1s' }}>
          <div className="mb-3 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#54C5C5] text-white shadow-[0_8px_20px_rgba(84,197,197,0.3)]">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <div className="text-sm font-semibold text-white/70">Active users</div>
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
    </section>
  );
}
