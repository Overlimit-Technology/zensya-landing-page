'use client';

import { useEffect, useRef, useState } from 'react';
import Reveal from './Reveal';
import ScrollReveal from './ScrollReveal';

function useCount(target: number, ms: number, start: boolean) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!start) return;
    let raf: number;
    let t0: number | undefined;
    const tick = (t: number) => {
      t0 = t0 ?? t;
      const p = Math.min(1, (t - t0) / ms);
      setV(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, target, ms]);
  return v;
}

function StatCard({ value, suffix, label, delay = 0 }: { value: number; suffix: string; label: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);
  const count = useCount(value, 1500, seen);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setSeen(true); io.disconnect(); } },
      { threshold: 0.3 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const display = value % 1 !== 0 ? count.toFixed(1) : Math.round(count).toString();

  return (
    <Reveal delay={delay} className="stat-card">
      <div ref={ref}>
        <div className="stat-n">
          {display}<span>{suffix}</span>
        </div>
        <div className="stat-l">{label}</div>
      </div>
    </Reveal>
  );
}

export default function Stats() {
  return (
    <section className="stats-section" id="estadisticas">
      <div className="container mx-auto px-6">
        <div className="stats-head">
          <ScrollReveal>
            <div className="eyebrow"><span className="dot" />Por qué elegirnos</div>
          </ScrollReveal>
          <ScrollReveal delay={0.08}>
            <h2 className="sec-title">
              Números que <em className="serif-italic">hablan</em> por nosotros.
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.16}>
            <p className="sec-intro">Resultados reales de clínicas que confían en Zensya.</p>
          </ScrollReveal>
        </div>

        <div className="stats-grid">
          <StatCard value={100} suffix="k+" label="Reseñas positivas" delay={0} />
          <StatCard value={78} suffix="k+" label="Usuarios satisfechos" delay={80} />
          <StatCard value={9.5} suffix="/10" label="Calificación general" delay={160} />
          <StatCard value={99} suffix="%" label="Automatización inteligente" delay={240} />
        </div>
      </div>
    </section>
  );
}
