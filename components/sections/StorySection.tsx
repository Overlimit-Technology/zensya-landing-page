'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const CARD_W = 300;
const CARD_H = 182;
const PHONE_W = 480;  // laptop screen width
const PHONE_H = 370;  // laptop screen (320) + base (28) + gap (22)

// ─────────────────────────────────────────────────────────────
// BalanceCard (CSS puro via globals.css)
// ─────────────────────────────────────────────────────────────
function BalanceCard() {
  return (
    <div className="bc-wrap">
      <div className="bc">
        {/* Top row */}
        <div className="bc-top">
          <div className="bc-bank">
            <div className="bc-logo">
              {/* Zensya cross icon */}
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <rect x="5" y="0" width="4" height="14" rx="1.5" fill="currentColor"/>
                <rect x="0" y="5" width="14" height="4" rx="1.5" fill="currentColor"/>
              </svg>
            </div>
            <div className="bc-bank-info">
              <span className="bc-bank-name">Zensya Clínica</span>
              <span className="bc-number">Panel de gestión · 2026</span>
            </div>
          </div>
          <div className="bc-chip bc-chip-zensya">
            <span>PRO</span>
          </div>
        </div>
        {/* Amount */}
        <div className="bc-mid">
          <div className="bc-amount">$2.400.000</div>
          <div className="bc-delta">↑ +18% vs mes anterior</div>
        </div>
        {/* Footer */}
        <div className="bc-bottom">
          <div className="bc-col">
            <span className="bc-col-label">Pacientes</span>
            <span className="bc-col-value income">48 activos</span>
          </div>
          <div className="bc-divider" />
          <div className="bc-col">
            <span className="bc-col-label">Disponible</span>
            <span className="bc-col-value">5 hrs hoy</span>
          </div>
        </div>
      </div>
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
          <span className="ps-stat-n purple">48</span>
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
    { name: 'Ana Morales', time: '11:00', status: 'espera', color: '#FFB347' },
    { name: 'Pedro Silva', time: '11:30', status: 'activo', color: '#54C5C5' },
    { name: 'Laura Díaz', time: '12:00', status: 'nuevo', color: '#9B8FEF' },
  ];
  return (
    <div className="phone-screen">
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
    { time: '10:30', name: 'Carlos Rojas', type: 'Control', color: '#8B3FD4' },
    { time: '11:00', name: 'Ana Morales', type: 'Urgencia', color: '#C4287A' },
    { time: '12:30', name: '', type: 'Disponible', color: 'rgba(255,255,255,0.2)' },
  ];
  return (
    <div className="phone-screen">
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
    { label: 'Ocupación', val: '85%', pct: 85, color: 'rgba(84,197,197,0.7)' },
    { label: 'Conversión', val: '72%', pct: 72, color: 'rgba(139,63,212,0.7)' },
    { label: 'Satisfacción', val: '91%', pct: 91, color: 'rgba(196,40,122,0.7)' },
  ];
  return (
    <div className="phone-screen">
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
          ✦ IA detectó +23% de citas los jueves
        </span>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Story panel data
// ─────────────────────────────────────────────────────────────
const PANELS = [
  {
    eyebrow: '01 — Gestión',
    line1: 'Todo tu negocio',
    accent: 'en un tablero',
    body: 'Visualiza en tiempo real el rendimiento de tu clínica: ingresos, citas activas y pacientes, todos desde una vista centralizada.',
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
  const cardRef = useRef<HTMLDivElement>(null);
  const phoneRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    const phone = phoneRef.current;
    const section = sectionRef.current;
    if (!card || !phone || !section) return;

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

    // Card start: center of screen — same position as FeatureNodes card
    // giving the visual impression the card flies out of the FeatureNodes section
    const startX = vw / 2 - CARD_W / 2;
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

      panels.forEach((panel) => {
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
      });

      // Exit — fade out as story section itself ends
      gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'bottom 85%',
          end: 'bottom 20%',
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
      <div className="story-fade-in" />

      {/* ── Cinema Stage (position:fixed overlay) ── */}
      <div className="cinema-stage">
        {/* Laptop mockup first (rendered behind card) */}
        <div ref={phoneRef} style={{ position: 'absolute', top: 0, left: 0, opacity: 0, visibility: 'hidden' }}>
          <div className="cinema-laptop">
            <div className="laptop-camera" />
            <div className="laptop-screen-inner">
              <ScreenDashboard />
            </div>
            <div className="laptop-base" />
          </div>
        </div>

        {/* Balance Card second (rendered on top of laptop) */}
        <div ref={cardRef} style={{ position: 'absolute', top: 0, left: 0, opacity: 0, visibility: 'hidden' }}>
          <BalanceCard />
        </div>
      </div>

      {/* ── Story section (provides scroll space + text) ── */}
      <section ref={sectionRef} id="story" className="story-section">
        <div className="story-inner">
          {/* Left: empty phase-1 space + 4 text panels */}
          <div className="story-left">
            <div className="story-p1-space" />

            {PANELS.map((p, i) => (
              <div key={i} className="story-panel">
                <div className="story-panel-text">
                  <span className="story-eyebrow">
                    <span className="story-eyebrow-dot" />
                    {p.eyebrow}
                  </span>
                  <h2 className="story-title">
                    {p.line1}
                    <br />
                    <span className="story-accent">{p.accent}</span>
                  </h2>
                  <p className="story-body">{p.body}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Right: empty — phone overlays visually from cinema-stage */}
          <div className="story-right" />
        </div>
      </section>

      {/* Gradient fade into next section */}
      <div className="story-fade-out" />
    </>
  );
}
