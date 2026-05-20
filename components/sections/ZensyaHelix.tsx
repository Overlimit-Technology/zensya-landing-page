'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function ZensyaHelix() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const rotateY = useTransform(scrollYProgress, [0, 1], [0, 360]);
  const rotateX = useTransform(scrollYProgress, [0, 1], [-15, 15]);
  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

  const repeatedLines = Array.from({ length: 8 });

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden py-32 md:py-44"
    >
      <div className="container mx-auto flex flex-col items-center gap-16 px-6 md:flex-row md:gap-8">
        {/* Left side - CTA content */}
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
            className="mb-4 text-3xl font-bold tracking-tight text-[#0A1F2E] md:text-4xl lg:text-5xl"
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
            className="mb-8 max-w-md text-lg text-[#4A6572]"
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
              className="inline-flex h-12 items-center rounded-full border border-[#0A1F2E]/15 px-7 text-sm font-semibold text-[#0A1F2E] transition-all hover:border-[#54C5C5]/40 hover:shadow-md"
            >
              Solicitar demo
            </a>
          </motion.div>
        </div>

        {/* Right side - Repeated text + 3D Zensya helix */}
        <div className="relative flex-1">
          {/* Repeated text lines behind the 3D element */}
          <div className="absolute inset-0 flex flex-col items-end justify-center gap-0 overflow-hidden opacity-100">
            {repeatedLines.map((_, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.05 * i, duration: 0.5 }}
                className="block text-right text-[2.5rem] font-extrabold leading-[1.15] tracking-[-2px] md:text-[3.5rem] lg:text-[4rem]"
                style={{
                  color: i % 2 === 0 ? 'rgba(84, 197, 197, 0.12)' : 'rgba(10, 31, 46, 0.06)',
                }}
              >
                Empieza a crecer
              </motion.span>
            ))}
          </div>

          {/* 3D Zensya logo helix */}
          <motion.div
            style={{ rotateY, rotateX, y }}
            className="relative z-10 mx-auto flex h-[360px] w-[280px] items-center justify-center md:h-[440px] md:w-[340px]"
          >
            <div className="zensya-helix" style={{ perspective: '800px' }}>
              {/* DNA-like helix using Zensya logo motif (double loops with spheres) */}
              <svg
                viewBox="0 0 200 400"
                className="h-full w-full drop-shadow-[0_0_40px_rgba(84,197,197,0.3)]"
                style={{ filter: 'drop-shadow(0 0 60px rgba(84,197,197,0.2))' }}
              >
                <defs>
                  <linearGradient id="helixGrad1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#54C5C5" />
                    <stop offset="50%" stopColor="#7FD8D8" />
                    <stop offset="100%" stopColor="#54C5C5" />
                  </linearGradient>
                  <linearGradient id="helixGrad2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#0A1F2E" stopOpacity="0.6" />
                    <stop offset="50%" stopColor="#0E5F5F" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#0A1F2E" stopOpacity="0.6" />
                  </linearGradient>
                  <radialGradient id="sphereGrad1" cx="35%" cy="35%">
                    <stop offset="0%" stopColor="#A8E8E8" />
                    <stop offset="50%" stopColor="#54C5C5" />
                    <stop offset="100%" stopColor="#0E5F5F" />
                  </radialGradient>
                  <radialGradient id="sphereGrad2" cx="35%" cy="35%">
                    <stop offset="0%" stopColor="#B8E8E8" />
                    <stop offset="50%" stopColor="#7FD8D8" />
                    <stop offset="100%" stopColor="#3BA8A8" />
                  </radialGradient>
                  <filter id="glow">
                    <feGaussianBlur stdDeviation="4" result="coloredBlur" />
                    <feMerge>
                      <feMergeNode in="coloredBlur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* Helix strand 1 */}
                <path
                  d="M 40 20 C 160 60, 160 100, 40 140 C -80 180, 160 220, 40 260 C -80 300, 160 340, 40 380"
                  fill="none"
                  stroke="url(#helixGrad1)"
                  strokeWidth="3"
                  strokeLinecap="round"
                  opacity="0.8"
                />

                {/* Helix strand 2 */}
                <path
                  d="M 160 20 C 40 60, 40 100, 160 140 C 280 180, 40 220, 160 260 C 280 300, 40 340, 160 380"
                  fill="none"
                  stroke="url(#helixGrad2)"
                  strokeWidth="3"
                  strokeLinecap="round"
                  opacity="0.6"
                />

                {/* Cross connections */}
                {[80, 200, 320].map((cy) => (
                  <line
                    key={cy}
                    x1="70"
                    y1={cy}
                    x2="130"
                    y2={cy}
                    stroke="#54C5C5"
                    strokeWidth="1.5"
                    opacity="0.3"
                    strokeDasharray="4 4"
                  />
                ))}

                {/* Spheres at intersection/loop points */}
                <circle cx="40" cy="20" r="14" fill="url(#sphereGrad1)" filter="url(#glow)" />
                <circle cx="160" cy="20" r="10" fill="url(#sphereGrad2)" filter="url(#glow)" />

                <circle cx="100" cy="80" r="8" fill="url(#sphereGrad2)" opacity="0.7" />

                <circle cx="40" cy="140" r="12" fill="url(#sphereGrad1)" filter="url(#glow)" />
                <circle cx="160" cy="140" r="14" fill="url(#sphereGrad2)" filter="url(#glow)" />

                <circle cx="100" cy="200" r="10" fill="url(#sphereGrad1)" opacity="0.8" />

                <circle cx="40" cy="260" r="14" fill="url(#sphereGrad2)" filter="url(#glow)" />
                <circle cx="160" cy="260" r="12" fill="url(#sphereGrad1)" filter="url(#glow)" />

                <circle cx="100" cy="320" r="8" fill="url(#sphereGrad2)" opacity="0.7" />

                <circle cx="40" cy="380" r="10" fill="url(#sphereGrad1)" filter="url(#glow)" />
                <circle cx="160" cy="380" r="14" fill="url(#sphereGrad2)" filter="url(#glow)" />
              </svg>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
