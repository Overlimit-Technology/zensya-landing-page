'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export default function SectionDivider() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start center', 'end center'],
  });

  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div ref={ref} className="section-divider">
      <motion.div
        style={{ scaleX, transformOrigin: 'left' }}
        className="absolute inset-0 bg-gradient-to-r from-transparent via-[#54C5C5] to-transparent"
      />
    </div>
  );
}
