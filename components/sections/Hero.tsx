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
    <section className="relative overflow-hidden pb-20 pt-28" id="inicio">
      <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-white via-white/92 to-transparent" />
      <div className="hero-corner-fall absolute -left-10 -top-8 h-[28rem] w-48 lg:w-56" />
      <div className="hero-corner-fall hero-corner-fall-right absolute -right-10 -top-8 h-[28rem] w-48 lg:w-56" />
      <div className="hero-corner-beam absolute -left-24 -top-16 h-80 w-[26rem] rounded-b-[9rem]" />
      <div className="hero-corner-beam hero-corner-beam-right absolute -right-24 -top-16 h-80 w-[26rem] rounded-b-[9rem]" />
      <div className="absolute left-[-9rem] top-16 h-80 w-80 rounded-full bg-[#E8F4FB] blur-[120px]" />
      <div className="absolute right-[-8rem] top-12 h-72 w-72 rounded-full bg-[#EAF7F5] blur-[120px]" />

      <div className="absolute inset-x-0 top-0 hidden h-[44rem] overflow-hidden lg:block">
        <div className="absolute inset-x-[-14%] top-8 h-[33rem] [clip-path:ellipse(78%_92%_at_50%_8%)]">
          <video
            className="h-full w-full scale-[1.08] object-cover object-center opacity-[0.32] saturate-[0.92]"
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
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.28)_0%,rgba(255,255,255,0.08)_42%,rgba(255,255,255,0.88)_100%)]" />
          <div className="absolute inset-x-[8%] top-0 h-28 bg-[radial-gradient(circle_at_top,rgba(0,191,179,0.12),transparent_62%)] blur-2xl" />
        </div>
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-white via-white/88 to-transparent" />
        <div className="absolute inset-x-0 top-[18rem] h-[22rem] bg-[linear-gradient(180deg,rgba(232,244,251,0.08)_0%,rgba(255,255,255,0.45)_44%,rgba(234,247,245,0.88)_100%)]" />
      </div>

      <div className="absolute bottom-0 left-1/2 top-[56%] hidden w-[min(1120px,calc(100vw-96px))] -translate-x-1/2 overflow-hidden lg:block">
        <Image
          src="/images/Mesa%20de%20trabajo%204.png"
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
            className="mb-5 mt-3 inline-flex items-center gap-2 rounded-full border border-[rgba(0,191,179,0.35)] bg-white/88 px-4 py-2 text-[#4A6572] shadow-[0_12px_32px_rgba(0,100,100,0.06)] backdrop-blur-sm"
          >
            <Sparkles className="h-4 w-4 text-[#00BFB3]" />
            <span className="text-sm">Nuevo · Potenciado con inteligencia artificial</span>
          </motion.div>

          <h1 className="mb-5 text-5xl font-extrabold tracking-[-1.5px] text-[#0A1F2E] md:text-[64px]">
            Software hecho por Medicos para Medicos
          </h1>

          <p className="mx-auto mb-7 max-w-2xl text-xl text-[#4A6572]">
            Un software para optimizar la gestion clinica y administrativa de tu clinica.
          </p>

          <div className="mb-10 flex flex-wrap items-center justify-center gap-4">
            <div className="flex items-center gap-2 rounded-full border border-[#CBD8DE] bg-white/92 px-4 py-2 text-[#0A1F2E] shadow-[0_10px_20px_rgba(0,100,100,0.04)]">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[rgba(0,190,179,0.15)]">
                <CheckCircle className="h-3.5 w-3.5 text-[#00BFB3]" />
              </span>
              <span className="text-sm">Personalizable</span>
            </div>
            <div className="flex items-center gap-2 rounded-full border border-[#CBD8DE] bg-white/92 px-4 py-2 text-[#0A1F2E] shadow-[0_10px_20px_rgba(0,100,100,0.04)]">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[rgba(0,190,179,0.15)]">
                <Zap className="h-3.5 w-3.5 text-[#00BFB3]" />
              </span>
              <span className="text-sm">Maximo rendimiento</span>
            </div>
            <div className="flex items-center gap-2 rounded-full border border-[#CBD8DE] bg-white/92 px-4 py-2 text-[#0A1F2E] shadow-[0_10px_20px_rgba(0,100,100,0.04)]">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[rgba(0,190,179,0.15)]">
                <Shield className="h-3.5 w-3.5 text-[#00BFB3]" />
              </span>
              <span className="text-sm">Maxima seguridad</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button
              size="lg"
              className="h-12 rounded-full bg-[#0A1F2E] px-7 text-base text-white shadow-[0_18px_40px_rgba(10,31,46,0.18)] hover:bg-[#0F2B3D]"
            >
              Mas informacion
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-12 rounded-full border-[1.5px] border-[#CBD8DE] bg-transparent px-7 text-base text-[#0A1F2E] shadow-[0_12px_30px_rgba(0,100,100,0.06)] hover:bg-white/70"
            >
              <a href="#contacto">Obten tu demo</a>
            </Button>
            <Button
              asChild
              size="lg"
              className="h-12 rounded-full bg-[#0A1F2E] px-7 text-base text-white shadow-[0_18px_40px_rgba(10,31,46,0.18)] hover:bg-[#0F2B3D]"
            >
              <a href="https://app.zensya.cl/login">Iniciar sesion</a>
            </Button>
          </div>
        </motion.div>

        <div className="relative mt-8 flex min-h-[14rem] items-center justify-center gap-8">
          <motion.div
            animate={floatingAnimation1}
            transition={floatingTransition1}
            className="absolute left-0 top-2 hidden w-64 rounded-2xl border border-white/80 bg-[rgba(255,255,255,0.96)] p-6 text-left shadow-[0_24px_64px_rgba(0,100,100,0.08)] backdrop-blur-lg lg:block"
          >
            <div className="mb-2 text-sm text-[#4A6572]">Total revenue</div>
            <div className="mb-2 text-3xl font-bold text-[#0A1F2E]">$18,055.94</div>
            <div className="text-sm font-medium text-[#E67E22]">+15.03%</div>
            <div className="mt-4 h-24 rounded-xl bg-gradient-to-br from-[#F5FAFD] via-white to-[#F3FCFA]" />
          </motion.div>

          <motion.div
            animate={floatingAnimation2}
            transition={floatingTransition2}
            className="absolute right-0 top-1 hidden w-72 rounded-2xl border border-white/80 bg-[rgba(255,255,255,0.96)] p-6 text-left shadow-[0_24px_64px_rgba(0,100,100,0.08)] backdrop-blur-lg lg:block"
          >
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#00BFB3] text-white">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <div className="font-semibold text-[#4A6572]">Total active users</div>
                <div className="text-2xl font-bold text-[#0A1F2E]">150K+</div>
              </div>
            </div>
            <div className="flex gap-2">
              <div className="h-8 w-8 rounded-full bg-gradient-to-br from-[#F2C28D] to-[#E67E22]" />
              <div className="h-8 w-8 rounded-full bg-gradient-to-br from-[#7BDDD6] to-[#00BFB3]" />
              <div className="h-8 w-8 rounded-full bg-gradient-to-br from-[#BCEDE8] to-[#72D6CB]" />
              <div className="h-8 w-8 rounded-full bg-gradient-to-br from-[#D8E3E8] to-[#CBD8DE]" />
            </div>
          </motion.div>

          <motion.div
            animate={floatingAnimation3}
            transition={floatingTransition3}
            className="absolute bottom-4 right-6 hidden w-64 rounded-2xl border border-white/80 bg-[rgba(255,255,255,0.96)] p-6 text-left shadow-[0_24px_64px_rgba(0,100,100,0.08)] backdrop-blur-lg lg:block"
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
        </div>
      </div>
    </section>
  );
}
