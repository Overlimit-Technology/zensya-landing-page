'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function HorizontalScrollText() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const x1 = useTransform(scrollYProgress, [0, 1], ['10%', '-60%']);
  const x2 = useTransform(scrollYProgress, [0, 1], ['-40%', '10%']);

  return (
    <section ref={sectionRef} className="relative overflow-hidden py-24">
      {/* Line 1 - moves left */}
      <motion.div style={{ x: x1 }} className="whitespace-nowrap">
        <span className="text-[5rem] font-extrabold leading-none tracking-[-3px] text-[#0A1F2E]/[0.09] md:text-[7rem] lg:text-[9rem]" style={{ fontFamily: 'var(--font-sans, "Inter", sans-serif)' }}>
          Gestión clínica inteligente
          <span className="mx-8 text-[#54C5C5]/40">·</span>
          Automatización total
          <span className="mx-8 text-[#54C5C5]/40">·</span>
          Resultados reales
          <span className="mx-8 text-[#54C5C5]/40">·</span>
          Gestión clínica inteligente
        </span>
      </motion.div>

      {/* Line 2 - moves right */}
      <motion.div style={{ x: x2 }} className="-mt-6 whitespace-nowrap">
        <span className="text-[5rem] font-extrabold leading-none tracking-[-3px] md:text-[7rem] lg:text-[9rem]" style={{ fontFamily: 'var(--font-sans, "Inter", sans-serif)' }}>
          <span className="text-transparent" style={{ WebkitTextStroke: '1.5px rgba(84,197,197,0.28)' }}>
            Software por médicos
          </span>
          <span className="mx-8 text-[#54C5C5]/40">·</span>
          <span className="text-transparent" style={{ WebkitTextStroke: '1.5px rgba(10,31,46,0.12)' }}>
            Hecho para clínicas
          </span>
          <span className="mx-8 text-[#54C5C5]/40">·</span>
          <span className="text-transparent" style={{ WebkitTextStroke: '1.5px rgba(84,197,197,0.22)' }}>
            Zensya ERP Clínico
          </span>
        </span>
      </motion.div>
    </section>
  );
}
