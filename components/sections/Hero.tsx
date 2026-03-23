'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Sparkles, CircleCheck as CheckCircle, Zap, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Hero() {
  const floatingAnimation1 = { y: [0, -20, 0] };
  const floatingAnimation2 = { y: [0, -15, 0] };
  const floatingAnimation3 = { y: [0, -25, 0] };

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

  return (
    <section className="relative overflow-hidden pb-14 pt-28" id="inicio">
      <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-[#FFFFFF] via-[#FFFFFF]/92 to-transparent" />
      <div className="hero-corner-fall absolute -left-10 -top-8 h-[28rem] w-48 lg:w-56" />
      <div className="hero-corner-fall hero-corner-fall-right absolute -right-10 -top-8 h-[28rem] w-48 lg:w-56" />
      <div className="hero-corner-beam absolute -left-24 -top-16 h-80 w-[26rem] rounded-b-[9rem]" />
      <div className="hero-corner-beam hero-corner-beam-right absolute -right-24 -top-16 h-80 w-[26rem] rounded-b-[9rem]" />
      <div className="absolute left-[-9rem] top-16 h-80 w-80 rounded-full bg-[#BFE8FF]/55 blur-[120px]" />
      <div className="absolute right-[-8rem] top-12 h-72 w-72 rounded-full bg-white/90 blur-[120px]" />

      <div className="absolute bottom-0 left-[18%] right-[18%] top-24 hidden overflow-hidden rounded-t-[3.5rem] lg:block">
        <video
          className="h-full w-full object-cover opacity-90"
          autoPlay
          loop
          muted
          playsInline
        >
          <source
            src="/images/wea%20blanca%20%E2%80%90%20Hecho%20con%20Clipchamp%20(2).mp4"
            type="video/mp4"
          />
        </video>
      </div>

      <div className="absolute inset-x-[14%] bottom-0 top-[56%] hidden overflow-hidden lg:block">
        <Image
          src="/images/Mesa%20de%20trabajo%204.png"
          alt=""
          fill
          priority
          className="object-contain object-bottom opacity-50"
        />
      </div>

      <div className="absolute bottom-0 left-[18%] right-[18%] top-24 hidden rounded-t-[3.5rem] bg-[linear-gradient(180deg,rgba(245,250,255,0.72),rgba(230,240,250,0.68))] lg:block" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.7),rgba(255,255,255,0.62))]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(191,232,255,0.62),transparent_42%)]" />

      <div className="container relative z-10 mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mx-auto max-w-4xl text-center"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mb-5 mt-3 inline-flex items-center gap-2 rounded-full border border-[#CEEAFB] bg-[#F8FBFF]/90 px-4 py-2 text-[#64748B] shadow-[0_12px_40px_rgba(59,159,227,0.08)] backdrop-blur-sm"
          >
            <Sparkles className="h-4 w-4 text-[#3B9FE3]" />
            <span className="text-sm">Nuevo · Potenciado con inteligencia artificial</span>
          </motion.div>

          <h1 className="mb-5 text-5xl font-bold tracking-tight text-[#1E293B] md:text-7xl">
            Software hecho por Medicos para Medicos
          </h1>

          <p className="mx-auto mb-7 max-w-2xl text-xl text-[#64748B]">
            Un software para optimizar la gestion clinica y administrativa de tu clinica.
          </p>

          <div className="mb-10 flex flex-wrap items-center justify-center gap-4">
            <div className="flex items-center gap-2 rounded-full border border-[#CEEAFB] bg-[#F8FBFF]/90 px-4 py-2 text-[#1E293B] shadow-sm">
              <CheckCircle className="h-4 w-4 text-[#3B9FE3]" />
              <span className="text-sm">Personalizable</span>
            </div>
            <div className="flex items-center gap-2 rounded-full border border-[#CEEAFB] bg-[#F8FBFF]/90 px-4 py-2 text-[#1E293B] shadow-sm">
              <Zap className="h-4 w-4 text-[#3B9FE3]" />
              <span className="text-sm">Maximo rendimiento</span>
            </div>
            <div className="flex items-center gap-2 rounded-full border border-[#CEEAFB] bg-[#F8FBFF]/90 px-4 py-2 text-[#1E293B] shadow-sm">
              <Shield className="h-4 w-4 text-[#3B9FE3]" />
              <span className="text-sm">Maxima seguridad</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button
              size="lg"
              className="h-12 rounded-full bg-[#111827] px-7 text-base text-white shadow-[0_18px_40px_rgba(17,24,39,0.22)] hover:bg-[#1E293B]"
            >
              Mas informacion
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-12 rounded-full border border-[#CEEAFB] bg-[#FFFFFF]/92 px-7 text-base text-[#111827] shadow-[0_12px_30px_rgba(17,24,39,0.08)] hover:bg-[#F8FBFF]"
            >
              <a href="#contacto">Obten tu demo</a>
            </Button>
          </div>
        </motion.div>

        <div className="relative mt-8 flex min-h-[14rem] items-center justify-center gap-8">
          <motion.div
            animate={floatingAnimation1}
            transition={floatingTransition1}
            className="absolute left-0 top-2 hidden w-64 rounded-[28px] border border-[#F8FBFF] bg-[#FFFFFF]/92 p-6 text-left shadow-[0_30px_80px_rgba(17,24,39,0.12)] backdrop-blur-lg lg:block"
          >
            <div className="mb-2 text-sm text-[#64748B]">Total revenue</div>
            <div className="mb-2 text-3xl font-bold text-[#111827]">$18,055.94</div>
            <div className="text-sm text-orange-400">+15.03%</div>
            <div className="mt-4 h-24 rounded-xl bg-gradient-to-br from-[#EBF4FD] via-white to-[#F8FBFF]" />
          </motion.div>

          <motion.div
            animate={floatingAnimation2}
            transition={floatingTransition2}
            className="absolute right-0 top-1 hidden w-72 rounded-[28px] border border-[#F8FBFF] bg-[#FFFFFF]/92 p-6 text-left shadow-[0_30px_80px_rgba(17,24,39,0.12)] backdrop-blur-lg lg:block"
          >
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#3B9FE3] text-white">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <div className="font-semibold text-[#64748B]">Total active users</div>
                <div className="text-2xl font-bold text-[#111827]">150K+</div>
              </div>
            </div>
            <div className="flex gap-2">
              <div className="h-8 w-8 rounded-full bg-gradient-to-br from-amber-200 to-orange-300" />
              <div className="h-8 w-8 rounded-full bg-gradient-to-br from-sky-300 to-cyan-400" />
              <div className="h-8 w-8 rounded-full bg-gradient-to-br from-emerald-200 to-teal-300" />
              <div className="h-8 w-8 rounded-full bg-gradient-to-br from-slate-200 to-slate-300" />
            </div>
          </motion.div>

          <motion.div
            animate={floatingAnimation3}
            transition={floatingTransition3}
            className="absolute bottom-4 right-6 hidden w-64 rounded-[28px] border border-[#F8FBFF] bg-[#FFFFFF]/92 p-6 text-left shadow-[0_30px_80px_rgba(17,24,39,0.12)] backdrop-blur-lg lg:block"
          >
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="mb-1 text-sm text-[#64748B]">Digital Product</div>
                <div className="text-2xl font-bold text-emerald-500">5,490</div>
              </div>
              <div>
                <div className="mb-1 text-sm text-[#64748B]">Physical Product</div>
                <div className="text-2xl font-bold text-orange-400">8,370</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
