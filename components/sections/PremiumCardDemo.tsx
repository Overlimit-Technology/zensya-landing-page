'use client';

import { useRef, useState, useCallback, useEffect } from 'react';
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useMotionValue,
  useMotionValueEvent,
} from 'framer-motion';
import Image from 'next/image';

// ─── EASY-TO-TUNE CONSTANTS ──────────────────────────────────────────────────
const logoSrc     = '/images/logo.png'; // ← swap this path to change the logo
const TILT_MAX    = 14;   // Mouse tilt max degrees
const GLARE_MAX   = 0.20; // Glare peak opacity (0–1)
const PARALLAX_PX = 10;   // Mouse parallax shift in px
// ─────────────────────────────────────────────────────────────────────────────

// Scroll keyframe input breakpoints (0 = top, 1 = bottom of container)
const K = [0, 0.18, 0.32, 0.48, 0.62, 0.72, 0.86, 1.0];

// Labels shown at each scroll stage
const STAGES = [
  { from: 0,    text: 'Hover sobre la tarjeta para interactuar' },
  { from: 0.15, text: 'Deslizando a la izquierda' },
  { from: 0.30, text: 'Mostrando el reverso' },
  { from: 0.45, text: 'Cruzando la pantalla' },
  { from: 0.60, text: 'Volviendo al frente' },
  { from: 0.70, text: 'Giro completo' },
  { from: 0.84, text: 'Regresando al centro' },
];

function useIsMobile(): boolean {
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    const check = () => setMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);
  return mobile;
}

// ── Card front face ──────────────────────────────────────────────────────────
function CardFront({
  cardRef, isMobile, hovered, glarePos,
  mouseRotX, mouseRotY, pX, pY,
  onMouseMove, onMouseEnter, onMouseLeave,
}: {
  cardRef: React.RefObject<HTMLDivElement>;
  isMobile: boolean;
  hovered: boolean;
  glarePos: { x: number; y: number };
  mouseRotX: ReturnType<typeof useSpring>;
  mouseRotY: ReturnType<typeof useSpring>;
  pX: ReturnType<typeof useTransform>;
  pY: ReturnType<typeof useTransform>;
  onMouseMove: (e: React.MouseEvent<HTMLDivElement>) => void;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}) {
  return (
    <motion.div
      ref={cardRef}
      className="absolute inset-0 cursor-pointer select-none overflow-hidden rounded-[22px]"
      style={{
        backfaceVisibility: 'hidden',
        WebkitBackfaceVisibility: 'hidden',
        rotateX: mouseRotX,
        rotateY: mouseRotY,
        transformStyle: 'preserve-3d',
        boxShadow:
          '0 40px 80px rgba(0,0,0,0.55), 0 20px 40px rgba(0,0,0,0.3), 0 0 60px rgba(0,191,179,0.07)',
      }}
      onMouseMove={onMouseMove}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      {/* Base gradient */}
      <div
        className="absolute inset-0 rounded-[22px]"
        style={{
          background:
            'linear-gradient(135deg, #0d2340 0%, #0a1d36 35%, #071a30 70%, #050f1e 100%)',
        }}
      />
      {/* Holographic sheen */}
      <div
        className="absolute inset-0 rounded-[22px]"
        style={{
          background:
            'linear-gradient(115deg, rgba(0,191,179,0.13) 0%, transparent 38%, rgba(100,120,255,0.08) 62%, transparent 80%, rgba(0,191,179,0.06) 100%)',
          mixBlendMode: 'screen',
        }}
      />
      {/* Border rings */}
      <div className="pointer-events-none absolute inset-0 rounded-[22px] border border-white/10" />
      <div
        className="pointer-events-none absolute inset-[1px] rounded-[21px]"
        style={{ border: '1px solid rgba(255,255,255,0.04)' }}
      />
      {/* Dynamic glare — follows cursor */}
      <div
        className="pointer-events-none absolute inset-0 rounded-[22px]"
        style={{
          opacity: hovered && !isMobile ? GLARE_MAX : 0,
          background: `radial-gradient(ellipse 55% 45% at ${glarePos.x}% ${glarePos.y}%, rgba(255,255,255,0.75) 0%, rgba(255,255,255,0.08) 40%, transparent 65%)`,
          transition: 'opacity 0.25s ease',
        }}
      />
      {/* Parallax content — shifts opposite to tilt */}
      <motion.div
        style={!isMobile ? { x: pX, y: pY } : {}}
        className="absolute inset-0 flex flex-col justify-between p-5 sm:p-6 md:p-7"
      >
        <div className="flex items-start justify-between">
          {/* EMV chip (decorative) */}
          <div
            className="relative flex-shrink-0 overflow-hidden rounded-[5px]"
            style={{
              width: 44,
              height: 34,
              background:
                'linear-gradient(145deg, #d4a843 0%, #f2cc60 40%, #b8862e 100%)',
              boxShadow:
                'inset 0 1px 2px rgba(255,255,255,0.40), 0 2px 8px rgba(0,0,0,0.50)',
            }}
          >
            {[8, 14, 20, 26].map((t) => (
              <div
                key={`h${t}`}
                className="absolute left-[4px] right-[4px] h-px"
                style={{ top: t, background: 'rgba(100,60,0,0.45)' }}
              />
            ))}
            {[12, 22, 32].map((l) => (
              <div
                key={`v${l}`}
                className="absolute top-[4px] bottom-[4px] w-px"
                style={{ left: l, background: 'rgba(100,60,0,0.40)' }}
              />
            ))}
          </div>
          {/* Brand logo */}
          <div className="relative" style={{ width: 96, height: 36 }}>
            <Image
              src={logoSrc}
              alt="Brand logo"
              fill
              sizes="96px"
              className="object-contain object-right"
              style={{
                filter:
                  'drop-shadow(0 2px 10px rgba(0,191,179,0.55)) brightness(1.1)',
              }}
            />
          </div>
        </div>
        <div className="space-y-2 sm:space-y-3">
          <p className="font-mono text-[13px] tracking-[0.20em] text-white/55 sm:text-[15px]">
            •••• &nbsp;•••• &nbsp;•••• &nbsp;4291
          </p>
          <div className="flex items-end justify-between">
            <div>
              <p className="text-[9px] font-medium uppercase tracking-[0.18em] text-white/30">
                Card Holder
              </p>
              <p className="mt-0.5 text-[13px] font-semibold tracking-wider text-white/80">
                ZENSYA USER
              </p>
            </div>
            <div className="text-right">
              <p className="text-[9px] font-medium uppercase tracking-[0.18em] text-white/30">
                Expires
              </p>
              <p className="mt-0.5 text-[13px] font-semibold tracking-wider text-white/80">
                12/28
              </p>
            </div>
          </div>
        </div>
      </motion.div>
      {/* Bottom teal accent line */}
      <div
        className="pointer-events-none absolute bottom-0 left-8 right-8 rounded-full"
        style={{
          height: 2,
          background:
            'linear-gradient(90deg, transparent 0%, rgba(0,191,179,0.55) 50%, transparent 100%)',
        }}
      />
    </motion.div>
  );
}

// ── Card back face ───────────────────────────────────────────────────────────
function CardBack() {
  return (
    <motion.div
      className="absolute inset-0 select-none overflow-hidden rounded-[22px]"
      style={{
        rotateY: 180,
        backfaceVisibility: 'hidden',
        WebkitBackfaceVisibility: 'hidden',
        background:
          'linear-gradient(225deg, #071a30 0%, #083040 45%, #0d3a40 80%, #061a28 100%)',
        boxShadow: '0 40px 80px rgba(0,0,0,0.55)',
      }}
    >
      {/* Dot-grid texture */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(circle, rgba(0,191,179,0.20) 1px, transparent 1px)',
          backgroundSize: '22px 22px',
          opacity: 0.55,
        }}
      />
      {/* Magnetic stripe */}
      <div
        className="absolute left-0 right-0"
        style={{
          top: '16%',
          height: '16%',
          background: 'rgba(0,0,0,0.60)',
        }}
      />
      {/* Border rings */}
      <div className="pointer-events-none absolute inset-0 rounded-[22px] border border-white/10" />
      <div
        className="pointer-events-none absolute inset-[1px] rounded-[21px]"
        style={{ border: '1px solid rgba(0,191,179,0.08)' }}
      />
      {/* Centered logo with strong glow */}
      <div
        className="relative z-10 mx-auto"
        style={{ width: 128, height: 48, marginTop: '38%' }}
      >
        <Image
          src={logoSrc}
          alt="Brand logo back"
          fill
          sizes="128px"
          className="object-contain"
          style={{
            filter:
              'drop-shadow(0 0 18px rgba(0,191,179,0.80)) brightness(1.25)',
          }}
        />
      </div>
      {/* Signature strip */}
      <div className="absolute bottom-[18%] left-[8%] right-[8%]">
        <div className="h-6 overflow-hidden rounded-[3px] bg-white/90">
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="h-[3px]"
              style={{
                background:
                  i % 2 === 0 ? 'rgba(0,0,0,0.07)' : 'rgba(0,0,0,0.03)',
              }}
            />
          ))}
        </div>
      </div>
      {/* Security text */}
      <p
        className="absolute bottom-[10%] left-0 right-0 text-center text-[8px] font-medium uppercase tracking-[0.22em] text-white/20"
      >
        Authorized signature
      </p>
    </motion.div>
  );
}

// ── Main component ────────────────────────────────────────────────────────────
export default function PremiumCardDemo() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRef      = useRef<HTMLDivElement>(null);
  const isMobile     = useIsMobile();

  const [hovered,    setHovered]    = useState(false);
  const [glarePos,   setGlarePos]   = useState({ x: 50, y: 50 });
  const [stageLabel, setStageLabel] = useState(STAGES[0].text);

  // ── Scroll progress ────────────────────────────────────────────────────────
  // Container is 600 vh tall; sticky viewport is 100 vh inside it.
  // scrollYProgress goes 0→1 as the container scrolls past the viewport.
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Spring-smooth the raw progress for silky inertia-like feel
  const sp = useSpring(scrollYProgress, {
    stiffness: 85,
    damping: 22,
    restDelta: 0.0005,
  });

  useMotionValueEvent(sp, 'change', (p) => {
    const s = [...STAGES].reverse().find((s) => p >= s.from) ?? STAGES[0];
    setStageLabel(s.text);
  });

  // ── Scroll-driven position / rotation transforms ───────────────────────────
  //
  // xFrac: fraction of viewport width to move left/right
  const xFrac = useTransform(sp, K, [0, 0, -0.28, -0.28, 0.28, 0.28, 0, 0]);
  // Convert fraction → px at render-time so it stays responsive on resize
  const xPx   = useTransform(xFrac, (f) =>
    f * (typeof window !== 'undefined' ? Math.min(window.innerWidth * 0.78, 370) : 0)
  );

  // yFrac: small vertical arc
  const yFrac = useTransform(sp, K, [0, 0, -0.07, -0.07, 0.07, 0.07, 0, 0]);
  const yPx   = useTransform(yFrac, (f) =>
    f * (typeof window !== 'undefined' ? window.innerHeight * 0.42 : 0)
  );

  // Z tilt: tilts as it slides, then a full 360° spin
  const scrollRotZ = useTransform(sp, K, [0, 0, -10, -10, 10, 10, 370, 360]);

  // Y flip: 0 = front visible, 180 = back visible, 360 = front again
  const scrollFlipY = useTransform(sp, K, [0, 0, 0, 180, 180, 360, 360, 360]);

  // Subtle scale change during movement
  const scrollScale = useTransform(sp, K, [1, 1, 0.95, 0.90, 0.90, 0.95, 1.0, 1.0]);

  // Hint fades out once the user starts scrolling
  const hintOpacity = useTransform(sp, [0, 0.07], [1, 0]);

  // ── Mouse 3-D tilt (only affects front face) ──────────────────────────────
  const rawRX     = useMotionValue(0);
  const rawRY     = useMotionValue(0);
  const mouseRotX = useSpring(rawRX, { stiffness: 160, damping: 22 });
  const mouseRotY = useSpring(rawRY, { stiffness: 160, damping: 22 });

  // Parallax: inner content shifts opposite to tilt direction
  const pX = useTransform(mouseRotY, [-TILT_MAX, TILT_MAX], [ PARALLAX_PX, -PARALLAX_PX]);
  const pY = useTransform(mouseRotX, [-TILT_MAX, TILT_MAX], [-PARALLAX_PX,  PARALLAX_PX]);

  const handleMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || isMobile) return;
    const r  = cardRef.current.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width  - 0.5; // –0.5 … 0.5
    const ny = (e.clientY - r.top)  / r.height - 0.5;
    rawRX.set(-ny * TILT_MAX * 2);
    rawRY.set( nx * TILT_MAX * 2);
    setGlarePos({
      x: ((e.clientX - r.left) / r.width)  * 100,
      y: ((e.clientY - r.top)  / r.height) * 100,
    });
  }, [isMobile, rawRX, rawRY]);

  const handleLeave = useCallback(() => {
    setHovered(false);
    rawRX.set(0);
    rawRY.set(0);
    setGlarePos({ x: 50, y: 50 });
  }, [rawRX, rawRY]);

  // ─────────────────────────────────────────────────────────────────────────

  return (
    <div className="bg-[#060d1a]">

      {/* ── Hero intro screen (before scrolling) ──────────────────────────── */}
      <div className="flex min-h-screen flex-col items-center justify-center px-4 py-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: -22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: 'easeOut' }}
        >
          <span className="mb-4 inline-block rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#00BFB3]">
            Interactive Preview
          </span>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-white md:text-5xl">
            Demo Card Effect
          </h1>
          <p className="mt-3 text-sm text-white/35">
            Hover sobre la tarjeta · scroll para animar
          </p>
        </motion.div>

        {/* Scroll-down indicator */}
        <motion.div
          className="mt-16 flex flex-col items-center gap-2"
          animate={{ y: [0, 7, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <span className="text-[10px] uppercase tracking-widest text-white/25">
            Scroll
          </span>
          <div className="h-8 w-px bg-gradient-to-b from-white/25 to-transparent" />
        </motion.div>
      </div>

      {/* ── Scroll container — tall so scrollYProgress spans all scenes ─────── */}
      <div ref={containerRef} className="relative" style={{ height: '600vh' }}>

        {/* Sticky card viewport — stays in view while the user scrolls */}
        <div className="sticky top-0 h-screen overflow-hidden">

          {/* Ambient glows */}
          <div aria-hidden className="pointer-events-none absolute inset-0">
            <div
              className="absolute rounded-full bg-[#00BFB3] opacity-[0.07] blur-[110px]"
              style={{
                left: '28%', top: '22%', width: 480, height: 480,
                transform: 'translate(-50%,-50%)',
              }}
            />
            <div
              className="absolute rounded-full bg-[#1a4fd6] opacity-[0.09] blur-[90px]"
              style={{ right: '20%', bottom: '26%', width: 380, height: 380 }}
            />
          </div>

          {/* Progress bar at top — fills left→right as you scroll */}
          <motion.div
            className="absolute top-0 left-0 h-[2px] w-full origin-left bg-gradient-to-r from-[#00BFB3] to-[#1a4fd6]"
            style={{ scaleX: sp }}
          />

          {/* Stage label at bottom */}
          <div className="pointer-events-none absolute bottom-10 left-0 right-0 flex justify-center">
            <motion.span
              key={stageLabel}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.32 }}
              className="rounded-full border border-white/10 bg-white/5 px-5 py-2 text-[11px] font-medium uppercase tracking-[0.16em] text-white/45 backdrop-blur-sm"
            >
              {stageLabel}
            </motion.span>
          </div>

          {/* Hover + scroll hint (fades out once the user scrolls) */}
          <motion.p
            className="absolute bottom-4 left-0 right-0 text-center text-[9px] uppercase tracking-widest text-white/18"
            style={{ opacity: hintOpacity }}
          >
            Hover · Scroll ↓
          </motion.p>

          {/* ── Card scene ─────────────────────────────────────────────────── */}
          <div className="absolute inset-0 flex items-center justify-center">

            {/* Layer 1: scroll position (x, y), tilt (rotateZ), scale */}
            <motion.div
              style={{
                x:       xPx,
                y:       yPx,
                rotateZ: scrollRotZ,
                scale:   scrollScale,
              }}
            >
              {/* Layer 2: flip container — rotateY drives front/back reveal */}
              <motion.div
                className="relative w-[320px] sm:w-[380px] md:w-[440px]"
                style={{
                  aspectRatio:    '85.6 / 53.98', // ISO/IEC 7810 credit-card ratio
                  rotateY:        scrollFlipY,
                  transformStyle: 'preserve-3d',
                  perspective:    1200,
                }}
              >
                {/* Front face — mouse 3-D tilt applied here */}
                <CardFront
                  cardRef={cardRef as React.RefObject<HTMLDivElement>}
                  isMobile={isMobile}
                  hovered={hovered}
                  glarePos={glarePos}
                  mouseRotX={mouseRotX}
                  mouseRotY={mouseRotY}
                  pX={pX}
                  pY={pY}
                  onMouseMove={handleMove}
                  onMouseEnter={() => setHovered(true)}
                  onMouseLeave={handleLeave}
                />

                {/* Back face — rotateY:180 makes it face away initially */}
                <CardBack />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* ── Footer below the scroll demo ──────────────────────────────────── */}
      <div className="flex min-h-[40vh] flex-col items-center justify-center px-4 text-center">
        <p className="text-sm text-white/25">Demo completado</p>
        <p className="mt-1.5 text-xs text-white/15">
          Scroll hacia arriba para repetir
        </p>
      </div>
    </div>
  );
}
