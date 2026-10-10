'use client';

import { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ScrollReveal from './ScrollReveal';
import { useHeroTheme } from '@/lib/hero-theme';

function StarIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 2l3 7 7 .6-5.3 4.6L18 21l-6-3.6L6 21l1.3-6.8L2 9.6 9 9z" />
    </svg>
  );
}

const testimonials = [
  {
    id: 0,
    initials: 'CM',
    name: 'Dr. Carlos Mendoza',
    role: 'Director, Clínica San Rafael',
    stars: 5,
    quote: 'Zensya cambió la forma en que operamos. La eficiencia subió 300% y los pacientes están más satisfechos que nunca. La mejor inversión tecnológica que hemos hecho.',
    color: '#54C5C5',
  },
  {
    id: 1,
    initials: 'IL',
    name: 'Dra. Isabel Lagos',
    role: 'Directora, Centro Médico Norte',
    stars: 5,
    quote: 'Desde que implementamos Zensya, redujimos los tiempos de espera a la mitad. El equipo lo adoptó sin fricción desde el primer día.',
    color: '#7FD8D8',
  },
  {
    id: 2,
    initials: 'RF',
    name: 'Roberto Fuentes',
    role: 'CEO, MedGroup Chile',
    stars: 5,
    quote: 'La IA de Zensya detectó patrones que nunca hubiéramos visto manualmente. Aumentamos la ocupación de agenda en un 40% en el primer mes.',
    color: '#54C5C5',
  },
  {
    id: 3,
    initials: 'HW',
    name: 'Henry Williams',
    role: 'Ops Manager, MediCenter',
    stars: 5,
    quote: 'Las funciones son potentes y fáciles de usar. Crecimos más rápido con esta solución de lo que esperábamos.',
    color: '#7FD8D8',
  },
  {
    id: 4,
    initials: 'GJ',
    name: 'Grace Johnson',
    role: 'VP Operations, Vectra Health',
    stars: 5,
    quote: 'Su enfoque innovador agilizó nuestros procesos y aumentó la eficiencia operativa de forma notable. Súper recomendado.',
    color: '#54C5C5',
  },
  {
    id: 5,
    initials: 'JT',
    name: 'James Thompson',
    role: 'Director, Realty Health',
    stars: 5,
    quote: 'Servicio impecable de principio a fin. Entregaron exactamente lo que necesitábamos y el soporte post-implementación es excelente.',
    color: '#7FD8D8',
  },
];

export default function Testimonials() {
  const { heroTheme } = useHeroTheme();
  const dark = heroTheme === 'dark';

  const [activeIdx, setActiveIdx] = useState(0);
  const [autoplay, setAutoplay] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const next = useCallback(() => {
    setActiveIdx((i) => (i + 1) % testimonials.length);
  }, []);

  useEffect(() => {
    if (!autoplay) return;
    const id = setInterval(next, 9000);
    return () => clearInterval(id);
  }, [autoplay, next]);

  const featured = testimonials[activeIdx];

  // Right panel bg
  const rightBg = dark ? '#0B2030' : '#F7FBFD';
  const cardBg = (isActive: boolean) =>
    dark
      ? isActive ? 'rgba(84,197,197,0.10)' : 'rgba(255,255,255,0.04)'
      : isActive ? 'white' : 'rgba(255,255,255,0.7)';
  const cardBorder = (isActive: boolean) =>
    isActive ? 'rgba(84,197,197,0.50)' : dark ? 'rgba(255,255,255,0.09)' : 'rgba(203,216,222,0.6)';
  const cardNameColor = dark ? '#E8F4FB' : '#0A1F2E';
  const cardRoleColor = dark ? 'rgba(255,255,255,0.35)' : '#8DA4B0';
  const cardQuoteColor = dark ? 'rgba(255,255,255,0.50)' : '#4A6572';

  return (
    <section
      className="sec"
      id="testimonios"
      style={{ overflow: 'hidden' }}
      onMouseEnter={() => setAutoplay(false)}
      onMouseLeave={() => setAutoplay(true)}
    >
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="sec-head">
          <ScrollReveal>
            <div className="eyebrow"><span className="dot" />Testimonios</div>
          </ScrollReveal>
          <ScrollReveal delay={0.08}>
            <h2 className="sec-title">
              Lo que dicen <em className="serif-italic">nuestros clientes</em>.
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.16}>
            <p className="sec-intro">Más de 1.200 clínicas en LATAM confían en Zensya cada día.</p>
          </ScrollReveal>
        </div>

        {/* ── Featured panel (shared between mobile + desktop) ── */}
        {(() => {
          const featuredPanel = (isFullRound: boolean) => (
            <div
              style={{
                background: 'linear-gradient(140deg, #0A1F2E 0%, #071B2E 100%)',
                padding: isMobile ? '36px 28px' : '52px 48px',
                borderRadius: isMobile ? (isFullRound ? 20 : '20px 20px 0 0') : 0,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                position: 'relative',
                minHeight: isMobile ? 320 : undefined,
                ...(isMobile ? {} : {
                  position: 'absolute' as const,
                  inset: '0 0 0 0',
                  clipPath: 'polygon(0 0, 52% 0, 65% 100%, 0 100%)',
                  zIndex: 1,
                }),
              }}
            >
              {/* Teal glow */}
              <div style={{ position: 'absolute', top: -60, left: -60, width: 240, height: 240, background: 'radial-gradient(circle, rgba(84,197,197,0.12) 0%, transparent 65%)', pointerEvents: 'none' }} />

              {/* Stars */}
              <div style={{ display: 'flex', gap: 4, color: '#54C5C5', marginBottom: 24 }}>
                {Array.from({ length: featured.stars }).map((_, i) => <StarIcon key={i} />)}
              </div>

              {/* Quote */}
              <AnimatePresence mode="wait">
                <motion.blockquote
                  key={featured.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.45, ease: 'easeOut' }}
                  style={{ flex: 1, fontSize: isMobile ? 17 : 20, fontWeight: 500, color: '#E8F4FB', lineHeight: 1.62, letterSpacing: '-0.01em', marginBottom: 36, quotes: 'none', fontStyle: 'normal' }}
                >
                  &ldquo;{featured.quote}&rdquo;
                </motion.blockquote>
              </AnimatePresence>

              {/* Author */}
              <AnimatePresence mode="wait">
                <motion.div key={`author-${featured.id}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }} style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <div style={{ width: 44, height: 44, borderRadius: '50%', background: `${featured.color}22`, border: `2px solid ${featured.color}55`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 700, color: featured.color, flexShrink: 0 }}>
                    {featured.initials}
                  </div>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 600, color: '#E8F4FB' }}>{featured.name}</div>
                    <div style={{ fontSize: 12.5, color: 'rgba(255,255,255,0.45)', marginTop: 2 }}>{featured.role}</div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Progress dots */}
              <div style={{ display: 'flex', gap: 8, marginTop: 28 }}>
                {testimonials.map((_, i) => (
                  <button key={i} onClick={() => { setActiveIdx(i); setAutoplay(false); }} style={{ width: i === activeIdx ? 24 : 6, height: 6, borderRadius: 999, background: i === activeIdx ? '#54C5C5' : 'rgba(255,255,255,0.2)', border: 'none', cursor: 'pointer', transition: 'width 0.3s ease, background 0.3s ease', padding: 0 }} />
                ))}
              </div>
            </div>
          );

          const tickerPanel = (
            <div
              className="testimonials-ticker-wrap"
              style={{
                overflow: 'hidden',
                background: rightBg,
                padding: isMobile ? '16px' : undefined,
                ...(isMobile ? { borderRadius: '0 0 20px 20px', maxHeight: 220 } : {
                  position: 'absolute' as const,
                  top: 0,
                  right: 0,
                  bottom: 0,
                  width: '50%',
                  padding: '20px 20px 20px 8px',
                }),
              }}
            >
              <div
                className="testimonial-ticker"
                style={{
                  display: 'flex',
                  flexDirection: isMobile ? 'row' : 'column',
                  gap: 12,
                  animation: isMobile
                    ? 'testimonial-scroll 28s linear infinite'
                    : 'testimonials-scroll-up 26s linear infinite',
                  width: isMobile ? 'max-content' : undefined,
                }}
              >
                {[...testimonials, ...testimonials].map((t, i) => {
                  const idx = i % testimonials.length;
                  const isActive = idx === activeIdx;
                  return (
                    <button
                      key={i}
                      onClick={() => { setActiveIdx(idx); setAutoplay(false); }}
                      style={{
                        background: cardBg(isActive),
                        border: `1.5px solid ${cardBorder(isActive)}`,
                        borderRadius: 14,
                        padding: '14px 16px',
                        textAlign: 'left',
                        cursor: 'pointer',
                        transition: 'all 0.2s ease',
                        boxShadow: isActive ? '0 4px 20px rgba(84,197,197,0.12)' : dark ? 'none' : '0 1px 4px rgba(10,31,46,0.04)',
                        transform: isActive ? 'translateY(-1px)' : 'none',
                        flexShrink: 0,
                        ...(isMobile ? { width: 200 } : {}),
                      }}
                    >
                      <div style={{ display: 'flex', gap: 2, color: '#54C5C5', marginBottom: 8 }}>
                        {Array.from({ length: 5 }).map((_, j) => <StarIcon key={j} />)}
                      </div>
                      <p style={{ fontSize: 11.5, color: cardQuoteColor, lineHeight: 1.55, marginBottom: 10, display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                        {t.quote}
                      </p>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <div style={{ width: 26, height: 26, borderRadius: '50%', background: `${t.color}18`, border: `1.5px solid ${t.color}44`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 9, fontWeight: 700, color: t.color, flexShrink: 0 }}>
                          {t.initials}
                        </div>
                        <div>
                          <div style={{ fontSize: 11, fontWeight: 600, color: cardNameColor }}>{t.name}</div>
                          <div style={{ fontSize: 10, color: cardRoleColor }}>{t.role.split(',')[0]}</div>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          );

          if (isMobile) {
            return (
              <div style={{ borderRadius: 20, overflow: 'hidden', boxShadow: dark ? '0 24px 72px rgba(0,0,0,0.40)' : '0 24px 72px rgba(10,31,46,0.08)' }}>
                {featuredPanel(false)}
                {tickerPanel}
              </div>
            );
          }

          return (
            <div style={{ position: 'relative', minHeight: 480, borderRadius: 28, overflow: 'hidden', boxShadow: dark ? '0 24px 72px rgba(0,0,0,0.40)' : '0 24px 72px rgba(10,31,46,0.08)' }}>
              {/* Light background base */}
              <div style={{ position: 'absolute', inset: 0, background: rightBg }} />
              {tickerPanel}
              {featuredPanel(false)}
            </div>
          );
        })()}
      </div>
    </section>
  );
}
