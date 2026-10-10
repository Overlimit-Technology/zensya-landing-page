'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { Sparkles } from 'lucide-react';

export default function FloatingCard() {
  // Track the entire page scroll (no target = window scroll)
  const { scrollYProgress } = useScroll();

  // Card transforms driven by global scroll progress
  const rotateX = useTransform(scrollYProgress, [0, 0.15, 0.35, 0.55, 0.75, 1], [0, 20, -12, 25, -8, 0]);
  const rotateY = useTransform(scrollYProgress, [0, 0.1, 0.3, 0.5, 0.7, 0.9, 1], [0, -25, 18, -30, 15, -20, 0]);
  const rotateZ = useTransform(scrollYProgress, [0, 0.3, 0.6, 1], [0, -6, 4, -2]);
  const y = useTransform(scrollYProgress, [0, 0.2, 0.4, 0.6, 0.8, 1], ['12vh', '30vh', '18vh', '45vh', '25vh', '55vh']);
  const x = useTransform(scrollYProgress, [0, 0.15, 0.35, 0.55, 0.75, 1], ['0vw', '6vw', '-8vw', '10vw', '-5vw', '3vw']);
  const scale = useTransform(scrollYProgress, [0, 0.2, 0.5, 0.8, 1], [0.95, 0.85, 0.9, 0.82, 0.78]);
  const opacity = useTransform(scrollYProgress, [0, 0.03, 0.82, 0.92], [0, 1, 1, 0]);

  return (
    <div className="pointer-events-none fixed inset-0 z-40 hidden xl:block" style={{ perspective: '1200px' }}>
      <motion.div
        style={{
          rotateX,
          rotateY,
          rotateZ,
          y,
          x,
          scale,
          opacity,
          transformStyle: 'preserve-3d',
        }}
        className="absolute right-[6%] top-0"
      >
        {/* Card */}
        <div
          className="relative h-[220px] w-[360px] overflow-hidden rounded-2xl border border-white/20 shadow-[0_32px_80px_rgba(0,0,0,0.25),0_0_40px_rgba(0,191,179,0.15)]"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* Glass background */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#0A1F2E]/90 via-[#0F2B3D]/85 to-[#0A1F2E]/90 backdrop-blur-xl" />

          {/* Shimmer overlay */}
          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.07] to-transparent" />

          {/* Subtle grid pattern */}
          <div
            className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.8) 0.5px, transparent 0.5px)',
              backgroundSize: '16px 16px',
            }}
          />

          {/* Teal glow orb */}
          <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-[#54C5C5]/20 blur-3xl" />
          <div className="absolute -bottom-6 -left-6 h-24 w-24 rounded-full bg-[#38BDF8]/15 blur-3xl" />

          {/* Card content */}
          <div className="relative z-10 flex h-full flex-col justify-between p-6">
            {/* Top row */}
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#54C5C5]/20">
                    <Sparkles className="h-4 w-4 text-[#54C5C5]" />
                  </div>
                  <span className="text-lg font-bold tracking-tight text-white">Zensya</span>
                </div>
                <p className="mt-1 text-[10px] font-medium uppercase tracking-[0.2em] text-white/40">
                  Clinical Management
                </p>
              </div>
              <div className="rounded-full bg-[#54C5C5]/15 px-3 py-1">
                <span className="text-[11px] font-semibold text-[#54C5C5]">PRO</span>
              </div>
            </div>

            {/* Card number */}
            <div className="flex items-center gap-4">
              <span className="font-mono text-[15px] tracking-[0.25em] text-white/70">&bull;&bull;&bull;&bull;</span>
              <span className="font-mono text-[15px] tracking-[0.25em] text-white/70">&bull;&bull;&bull;&bull;</span>
              <span className="font-mono text-[15px] tracking-[0.25em] text-white/70">&bull;&bull;&bull;&bull;</span>
              <span className="font-mono text-[15px] tracking-[0.25em] text-white/90">2026</span>
            </div>

            {/* Bottom row */}
            <div className="flex items-end justify-between">
              <div>
                <p className="text-[9px] font-medium uppercase tracking-[0.15em] text-white/30">
                  Clínica
                </p>
                <p className="text-sm font-medium text-white/80">Centro Médico San Rafael</p>
              </div>
              {/* Contactless icon */}
              <svg
                className="h-7 w-7 text-white/30"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              >
                <path d="M8.5 16.5a5 5 0 0 1 0-9" />
                <path d="M12 19a8 8 0 0 1 0-14" />
                <path d="M15.5 21.5a11 11 0 0 1 0-19" />
              </svg>
            </div>
          </div>

          {/* Edge light reflections */}
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />
          <div className="absolute inset-y-0 left-0 w-px bg-gradient-to-b from-white/20 via-transparent to-transparent" />
        </div>
      </motion.div>
    </div>
  );
}
