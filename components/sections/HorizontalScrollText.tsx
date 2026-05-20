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
        <span className="text-[6rem] font-extrabold leading-none tracking-[-4px] text-[#0A1F2E]/[0.06] md:text-[8rem] lg:text-[10rem]">
          Gestión clínica inteligente
          <span className="mx-8 text-[#54C5C5]/20">·</span>
          Automatización total
          <span className="mx-8 text-[#54C5C5]/20">·</span>
          Resultados reales
        </span>
      </motion.div>

      {/* Line 2 - moves right */}
      <motion.div style={{ x: x2 }} className="-mt-4 whitespace-nowrap">
        <span className="text-[6rem] font-extrabold leading-none tracking-[-4px] md:text-[8rem] lg:text-[10rem]">
          <span className="text-transparent [-webkit-text-stroke:2px_rgba(84,197,197,0.2)]">
            Software por médicos
          </span>
          <span className="mx-8 text-[#54C5C5]/20">·</span>
          <span className="text-transparent [-webkit-text-stroke:2px_rgba(10,31,46,0.08)]">
            Para médicos
          </span>
          <span className="mx-8 text-[#54C5C5]/20">·</span>
          <span className="text-transparent [-webkit-text-stroke:2px_rgba(84,197,197,0.15)]">
            Zensya
          </span>
        </span>
      </motion.div>
    </section>
  );
}
