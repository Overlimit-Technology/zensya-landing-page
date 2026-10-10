'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useHeroTheme } from '@/lib/hero-theme';

gsap.registerPlugin(ScrollTrigger);

const CARD_W = 300;
const CARD_H = 182;
const PHONE_W = 480;  // laptop screen width
const PHONE_H = 370;  // laptop screen (320) + base (28) + gap (22)

// ─────────────────────────────────────────────────────────────
// StoryCard — same design as FeatureNodes ClinicalCard
// This is the card that "flies" from the tree section down to the laptop
// ─────────────────────────────────────────────────────────────
function StoryCard({ dark }: { dark: boolean }) {
  return (
    <div
      style={{
        background: dark
          ? 'linear-gradient(135deg, #0E2D3E, #0A1F2E)'
          : 'linear-gradient(135deg, #C8EAE5, #EAF7F5)',
        border: dark
          ? '1px solid rgba(84,197,197,0.2)'
          : '1px solid rgba(84,197,197,0.4)',
        borderRadius: 20,
        boxShadow: dark
          ? '0 20px 60px rgba(0,0,0,0.4), 0 0 40px rgba(84,197,197,0.1)'
          : '0 20px 60px rgba(84,197,197,0.15), 0 0 40px rgba(84,197,197,0.1)',
        padding: 28,
        width: CARD_W,
        position: 'relative',
      }}
    >
      {/* Top row */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 32, height: 32, borderRadius: 8, background: 'rgba(84,197,197,0.15)', border: '1px solid rgba(84,197,197,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#54C5C5', flexShrink: 0 }}>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <rect x="5" y="0" width="4" height="14" rx="1.5" fill="currentColor" />
              <rect x="0" y="5" width="14" height="4" rx="1.5" fill="currentColor" />
            </svg>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
            <span style={{ fontSize: 13, fontWeight: 600, color: dark ? '#E8F4FB' : '#0A1F2E', letterSpacing: '-0.01em' }}>
              Zensya Clínica
            </span>
            <span style={{ fontSize: 10.5, color: dark ? 'rgba(255,255,255,0.38)' : 'rgba(10,31,46,0.45)', letterSpacing: '0.02em' }}>
              Panel de gestión · 2026
            </span>
          </div>
        </div>
        <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: '0.12em', color: '#54C5C5', background: 'rgba(84,197,197,0.12)', border: '1px solid rgba(84,197,197,0.25)', borderRadius: 6, padding: '3px 8px' }}>
          PRO
        </div>
      </div>

      {/* Amount */}
      <div style={{ marginBottom: 20 }}>
        <div style={{ fontSize: 28, fontWeight: 700, color: dark ? '#FFFFFF' : '#0A1F2E', letterSpacing: '-0.03em', lineHeight: 1, marginBottom: 6 }}>
          $2.400.000
        </div>
        <div style={{ fontSize: 12, color: '#54C5C5', display: 'flex', alignItems: 'center', gap: 4, fontWeight: 500 }}>
          <span style={{ fontSize: 13 }}>↑</span>
          +18% vs mes anterior
        </div>
      </div>

      {/* Footer */}
      <div style={{ display: 'flex', alignItems: 'center', paddingTop: 16, borderTop: dark ? '1px solid rgba(255,255,255,0.07)' : '1px solid rgba(10,31,46,0.07)' }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 10, color: dark ? 'rgba(255,255,255,0.35)' : 'rgba(10,31,46,0.4)', marginBottom: 3, letterSpacing: '0.04em', textTransform: 'uppercase' as const }}>
            Pacientes
          </div>
          <div style={{ fontSize: 13, fontWeight: 600, color: '#54C5C5' }}>48 activos</div>
        </div>
        <div style={{ width: 1, height: 28, background: dark ? 'rgba(255,255,255,0.08)' : 'rgba(10,31,46,0.08)' }} />
        <div style={{ flex: 1, paddingLeft: 20 }}>
          <div style={{ fontSize: 10, color: dark ? 'rgba(255,255,255,0.35)' : 'rgba(10,31,46,0.4)', marginBottom: 3, letterSpacing: '0.04em', textTransform: 'uppercase' as const }}>
            Disponible
          </div>
          <div style={{ fontSize: 13, fontWeight: 600, color: dark ? 'rgba(255,255,255,0.7)' : 'rgba(10,31,46,0.7)' }}>
            5 hrs hoy
          </div>
        </div>
      </div>

      {/* Top inner glow */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 1, background: 'linear-gradient(90deg, transparent, rgba(84,197,197,0.4), transparent)', borderRadius: '20px 20px 0 0', pointerEvents: 'none' }} />
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Phone screens
// ─────────────────────────────────────────────────────────────
function ScreenDashboard() {
  return (
    <div className="phone-screen" style={{ opacity: 1 }}>
      <div className="ps-topbar">
        <span className="ps-topbar-time">9:41</span>
        <div className="ps-topbar-icons">
          <span />
        </div>
      </div>
      <div className="ps-header">
        <span className="ps-greeting">Panel Principal</span>
        <span className="ps-date">Dr. López · Martes 27 mayo</span>
      </div>
      <div className="ps-stats-grid">
        <div className="ps-stat">
          <span className="ps-stat-n teal">12</span>
          <span className="ps-stat-l">Citas hoy</span>
        </div>
        <div className="ps-stat">
          <span className="ps-stat-n teal" style={{ opacity: 0.7 }}>48</span>
          <span className="ps-stat-l">Pacientes</span>
        </div>
        <div className="ps-stat">
          <span className="ps-stat-n">$2.4M</span>
          <span className="ps-stat-l">Ingresos</span>
        </div>
      </div>
      <div className="ps-chart-label">Actividad semanal</div>
      <div className="ps-chart">
        {[55, 40, 68, 82, 50, 95, 72].map((h, i) => (
          <div
            key={i}
            className="ps-bar"
            style={{ height: `${h}%`, opacity: i === 5 ? 1 : 0.35 }}
          />
        ))}
      </div>
      <div className="ps-next">
        <span className="ps-next-label">Próxima cita</span>
        <span className="ps-next-name">María González — 10:00 AM</span>
      </div>
    </div>
  );
}

function ScreenPatients() {
  const patients = [
    { name: 'Carlos Rojas', time: '10:30', status: 'activo', color: '#54C5C5' },
    { name: 'Ana Morales', time: '11:00', status: 'espera', color: 'rgba(84,197,197,0.5)' },
    { name: 'Pedro Silva', time: '11:30', status: 'activo', color: '#54C5C5' },
    { name: 'Laura Díaz', time: '12:00', status: 'nuevo', color: 'rgba(84,197,197,0.7)' },
  ];
  return (
    <div className="phone-screen" style={{ opacity: 1 }}>
      <div className="ps-topbar">
        <span className="ps-topbar-time">9:41</span>
        <div className="ps-topbar-icons"><span /></div>
      </div>
      <div className="ps-header">
        <span className="ps-greeting">Pacientes</span>
        <span className="ps-date">48 registros activos</span>
      </div>
      <div className="ps-search">
        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
        </svg>
        Buscar paciente...
      </div>
      <div className="ps-patient-list">
        {patients.map((p, i) => (
          <div key={i} className="ps-patient-row">
            <div
              className="ps-patient-avatar"
              style={{ background: `${p.color}22`, color: p.color }}
            >
              {p.name.split(' ').map((n) => n[0]).join('')}
            </div>
            <div className="ps-patient-info">
              <span className="ps-patient-name">{p.name}</span>
              <span className="ps-patient-time">{p.time} · {p.status}</span>
            </div>
            <div
              className="ps-patient-dot"
              style={{ background: p.color, boxShadow: `0 0 6px ${p.color}` }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

function ScreenAgenda() {
  const slots = [
    { time: '09:00', name: 'María González', type: 'Consulta', color: '#54C5C5' },
    { time: '10:30', name: 'Carlos Rojas', type: 'Control', color: 'rgba(84,197,197,0.7)' },
    { time: '11:00', name: 'Ana Morales', type: 'Urgencia', color: 'rgba(84,197,197,0.45)' },
    { time: '12:30', name: '', type: 'Disponible', color: 'rgba(255,255,255,0.15)' },
  ];
  return (
    <div className="phone-screen" style={{ opacity: 1 }}>
      <div className="ps-topbar">
        <span className="ps-topbar-time">9:41</span>
        <div className="ps-topbar-icons"><span /></div>
      </div>
      <div className="ps-header">
        <span className="ps-greeting">Agenda</span>
        <span className="ps-date">27 de mayo, 2026</span>
      </div>
      <div className="ps-day-nav">
        {['L', 'M', 'X', 'J', 'V'].map((d, i) => (
          <div key={i} className={`ps-day-pill${i === 1 ? ' active' : ''}`}>
            {d}
          </div>
        ))}
      </div>
      <div className="ps-slot-list">
        {slots.map((s, i) => (
          <div key={i} className="ps-slot">
            <span className="ps-slot-time">{s.time}</span>
            <div className="ps-slot-bar" style={{ borderLeftColor: s.color }}>
              <span className="ps-slot-name">{s.name || s.type}</span>
              {s.name && <span className="ps-slot-type">{s.type}</span>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ScreenAnalytics() {
  const metrics = [
    { label: 'Ocupación', val: '85%', pct: 85, color: 'rgba(84,197,197,0.9)' },
    { label: 'Conversión', val: '72%', pct: 72, color: 'rgba(84,197,197,0.6)' },
    { label: 'Satisfacción', val: '91%', pct: 91, color: 'rgba(84,197,197,0.75)' },
  ];
  return (
    <div className="phone-screen" style={{ opacity: 1 }}>
      <div className="ps-topbar">
        <span className="ps-topbar-time">9:41</span>
        <div className="ps-topbar-icons"><span /></div>
      </div>
      <div className="ps-header">
        <span className="ps-greeting">Análisis</span>
        <span className="ps-date">Mayo 2026</span>
      </div>
      <div className="ps-revenue-big">
        <span className="ps-rev-num">$2.400.000</span>
        <span className="ps-rev-delta">↑ +18% vs mes anterior</span>
      </div>
      <div className="ps-metrics">
        {metrics.map((m, i) => (
          <div key={i} className="ps-metric">
            <span className="ps-metric-label">{m.label}</span>
            <div className="ps-metric-track" style={{ flex: 1, height: 5, background: 'rgba(255,255,255,0.07)', borderRadius: 999, overflow: 'hidden' }}>
              <div style={{ height: '100%', width: `${m.pct}%`, background: m.color, borderRadius: 999 }} />
            </div>
            <span className="ps-metric-val">{m.val}</span>
          </div>
        ))}
      </div>
      <div className="ps-ai-insight">
        <span className="ps-ai-label">
          IA detectó +23% de citas los jueves
        </span>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Screen sequence — one per story panel
// ─────────────────────────────────────────────────────────────
const SCREENS = [ScreenDashboard, ScreenPatients, ScreenAgenda, ScreenAnalytics];

// ─────────────────────────────────────────────────────────────
// Story panel data
// ─────────────────────────────────────────────────────────────
const PANELS = [
  {
    eyebrow: '01 — Gestión',
    line1: 'Todo el software',
    accent: 'unificado',
    body: 'Un solo panel que reemplaza todas tus herramientas. Ingresos, pacientes, agenda y equipo centralizados, sin saltar entre sistemas.',
  },
  {
    eyebrow: '02 — Pacientes',
    line1: 'Historial clínico',
    accent: 'siempre a mano',
    body: 'Accede a la ficha médica completa de cada paciente con un click. Diagnósticos, tratamientos y evolución en un solo lugar.',
  },
  {
    eyebrow: '03 — Agenda',
    line1: 'La agenda que',
    accent: 'trabaja por ti',
    body: 'El sistema gestiona horarios, confirma citas y envía recordatorios automáticos. Sin llamadas perdidas, sin errores humanos.',
  },
  {
    eyebrow: '04 — Análisis',
    line1: 'Decisiones basadas',
    accent: 'en datos reales',
    body: 'Reportes detallados de rendimiento clínico y financiero. Transforma datos en acciones estratégicas con inteligencia artificial.',
  },
];

// ─────────────────────────────────────────────────────────────
// Main component
// ─────────────────────────────────────────────────────────────
export default function StorySection() {
  const { heroTheme } = useHeroTheme();
  const dark = heroTheme === 'dark';

  const cardRef = useRef<HTMLDivElement>(null);
  const phoneRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const screenRefs = useRef<(HTMLDivElement | null)[]>([null, null, null, null]);

  useEffect(() => {
    const card = cardRef.current;
    const phone = phoneRef.current;
    const section = sectionRef.current;
    if (!card || !phone || !section) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const hero = document.querySelector<HTMLElement>('#inicio');

    // ── Positions ──────────────────────────────────────────
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const containerW = Math.min(vw, 1300);
    const padH = Math.min(vw * 0.04, 52);
    const innerW = containerW - padH * 2;
    const containerLeft = (vw - containerW) / 2 + padH;

    // Laptop: centered in right 50% of the container
    const phoneX = containerLeft + innerW * 0.5 + innerW * 0.25 - PHONE_W / 2;
    const phoneY = Math.max(20, (vh - PHONE_H) / 2);

    // Card start: match FeatureNodes card center (card column = 28% of 1120px layout)
    // so the animation feels like the card leaves the FeatureNodes section
    const fnLayoutW = Math.min(vw, 1120);
    const fnLayoutLeft = Math.max(0, (vw - fnLayoutW) / 2);
    const startX = fnLayoutLeft + fnLayoutW * 0.14 - CARD_W / 2;
    const startY = vh / 2 - CARD_H / 2;

    // Card end: upper-left corner of laptop, floating above-left
    const endX = phoneX - CARD_W * 0.3;
    const endY = phoneY - CARD_H * 0.2;

    // ── Mouse tilt handlers ─────────────────────────────────
    const onMouseMove = (e: MouseEvent) => {
      if (window.scrollY > vh * 0.4) return;
      const target = hero || document.documentElement;
      const rect = target.getBoundingClientRect();
      const dx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const dy = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      gsap.to(card, {
        rotateY: dx * 18,
        rotateX: -dy * 12,
        duration: 0.4,
        ease: 'power2.out',
      });
    };

    const onMouseLeave = () => {
      gsap.to(card, {
        rotateY: 0,
        rotateX: 0,
        duration: 0.6,
        ease: 'elastic.out(1,0.5)',
      });
    };

    const tiltTarget = hero || document.body;
    tiltTarget.addEventListener('mousemove', onMouseMove);
    tiltTarget.addEventListener('mouseleave', onMouseLeave);

    // ── GSAP context ────────────────────────────────────────
    const ctx = gsap.context(() => {
      // Initial states
      gsap.set(card, {
        x: startX, y: startY,
        autoAlpha: 0, scale: 0.9,
        rotateY: 0, rotateX: 0,
      });
      gsap.set(phone, {
        x: phoneX, y: vh + 100,
        autoAlpha: 0,
      });

      // Phase 1 — card flies in and laptop rises as StorySection enters viewport
      // Trigger fires ONLY when StorySection is actually entering the screen
      // (not when Hero exits — that was too early, causing overlap with FeatureNodes)
      const flightTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 90%',
          end: 'top 15%',
          scrub: 1.5,
        },
      });

      flightTl
        .fromTo(
          card,
          { x: startX, y: startY, autoAlpha: 0, rotateY: 0 },
          { x: endX, y: endY, autoAlpha: 1, rotateY: 360, ease: 'none' },
          0
        )
        .fromTo(
          phone,
          { y: vh + 100, autoAlpha: 0 },
          { y: phoneY, autoAlpha: 1, ease: 'none' },
          0
        );

      // Story panels — text slides in from left (no screen switching)
      const panels = section.querySelectorAll<HTMLElement>('.story-panel');

      const switchScreen = (idx: number) => {
        screenRefs.current.forEach((screen, j) => {
          if (screen) gsap.to(screen, { autoAlpha: j === idx ? 1 : 0, duration: 0.5, ease: 'power2.inOut' });
        });
      };

      panels.forEach((panel, i) => {
        const textEl = panel.querySelector<HTMLElement>('.story-panel-text');
        if (textEl) {
          gsap.fromTo(
            textEl,
            { x: -50, autoAlpha: 0 },
            {
              x: 0,
              autoAlpha: 1,
              duration: 0.9,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: panel,
                start: 'top 72%',
                toggleActions: 'play none none reverse',
              },
            }
          );
        }

        ScrollTrigger.create({
          trigger: panel,
          start: 'top 65%',
          onEnter: () => switchScreen(i),
          onEnterBack: () => switchScreen(i),
        });
      });

      // Exit — fade out before Features section text appears
      gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'bottom 100%',
          end: 'bottom 50%',
          scrub: 0.6,
        },
      }).to([card, phone], {
        autoAlpha: 0,
        scale: 0.88,
        y: '+=60',
        ease: 'none',
      });
    });

    return () => {
      ctx.revert();
      tiltTarget.removeEventListener('mousemove', onMouseMove);
      tiltTarget.removeEventListener('mouseleave', onMouseLeave);
    };
  }, []);

  return (
    <>
      {/* Gradient fade into dark story section */}
      <div className="story-fade-in" style={!dark ? { background: 'linear-gradient(180deg, #FFFFFF 0%, #B8E0D9 100%)' } : undefined} />

      {/* ── Cinema Stage (position:fixed overlay) ── */}
      <div className="cinema-stage">
        {/* Laptop mockup first (rendered behind card) */}
        <div ref={phoneRef} style={{ position: 'absolute', top: 0, left: 0, opacity: 0, visibility: 'hidden' }}>
          <div className={`cinema-laptop${!dark ? ' cinema-laptop-light' : ''}`}>
            <div className="laptop-camera" />
            <div className="laptop-screen-inner">
              {SCREENS.map((Screen, i) => (
                <div
                  key={i}
                  ref={el => { screenRefs.current[i] = el; }}
                  style={{ position: 'absolute', inset: 0, opacity: i === 0 ? 1 : 0 }}
                >
                  <Screen />
                </div>
              ))}
            </div>
            <div className="laptop-base" />
          </div>
        </div>

        {/* Zensya card (same as FeatureNodes card) — flies from tree section to laptop */}
        <div ref={cardRef} style={{ position: 'absolute', top: 0, left: 0, opacity: 0, visibility: 'hidden' }}>
          <StoryCard dark={dark} />
        </div>
      </div>

      {/* ── Story section (provides scroll space + text) ── */}
      <section ref={sectionRef} id="story" className="story-section" style={!dark ? { background: 'radial-gradient(ellipse 90% 35% at 50% 0%, rgba(84,197,197,0.25) 0%, transparent 55%), linear-gradient(180deg, #B8E0D9 0%, #D8F2EE 30%, #FFFFFF 65%, #D0EDE8 100%)' } : undefined}>
        <div className="story-inner">
          {/* Left: empty phase-1 space + 4 text panels */}
          <div className="story-left">
            <div className="story-p1-space" />

            {PANELS.map((p, i) => (
              <div key={i} className="story-panel">
                <div className="story-panel-text">
                  <span className="story-eyebrow" style={!dark ? { color: 'rgba(84,197,197,0.9)', borderColor: 'rgba(84,197,197,0.25)', background: 'rgba(84,197,197,0.06)' } : undefined}>
                    <span className="story-eyebrow-dot" />
                    {p.eyebrow}
                  </span>
                  <h2 className="story-title" style={!dark ? { color: '#0A1F2E' } : undefined}>
                    {p.line1}
                    <br />
                    <span className="story-accent">{p.accent}</span>
                  </h2>
                  <p className="story-body" style={!dark ? { color: 'rgba(10,31,46,0.6)' } : undefined}>{p.body}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Right: empty — phone overlays visually from cinema-stage */}
          <div className="story-right" />
        </div>
      </section>

      {/* Gradient fade into next section */}
      <div className="story-fade-out" style={!dark ? { background: 'linear-gradient(180deg, #D0EDE8 0%, #FFFFFF 100%)' } : undefined} />
    </>
  );
}
