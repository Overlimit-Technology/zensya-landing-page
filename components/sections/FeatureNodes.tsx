'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// ─────────────────────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────────────────────
interface NodeDef {
  id: number;
  label: string;
  desc: string;
  angleDeg: number;
  icon: React.ReactNode;
}

// ─────────────────────────────────────────────────────────────
// Node icons (20×20 viewBox inline SVGs)
// ─────────────────────────────────────────────────────────────
function IconCRM() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="7" cy="6" r="2.5" />
      <circle cx="14" cy="5" r="2" />
      <path d="M1 17c0-3.314 2.686-5 6-5s6 1.686 6 5" />
      <path d="M14 9c2.5 0 5 1.2 5 4" />
    </svg>
  );
}

function IconIA() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10 2l1.5 3.5L15 7l-3.5 1.5L10 12l-1.5-3.5L5 7l3.5-1.5L10 2z" />
      <path d="M4 14l.8 1.8L6.5 16.5l-1.7.7L4 19l-.8-1.8L1.5 16.5l1.7-.7L4 14z" />
      <path d="M16 13l.6 1.4L18 15l-1.4.6L16 17l-.6-1.4L14 15l1.4-.6L16 13z" />
    </svg>
  );
}

function IconAgenda() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="4" width="16" height="14" rx="2" />
      <path d="M6 2v4M14 2v4" />
      <path d="M2 9h16" />
      <path d="M6 13h2M10 13h2M6 16h2" />
    </svg>
  );
}

function IconFinanzas() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 17V10" />
      <path d="M8 17V6" />
      <path d="M13 17v-5" />
      <path d="M18 17V3" />
      <path d="M1 17h18" />
    </svg>
  );
}

function IconPacientes() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="2" width="12" height="16" rx="1.5" />
      <path d="M8 2v2h4V2" />
      <path d="M7 9h6M7 12h4" />
    </svg>
  );
}

function IconSeguridad() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10 2L3 5v5c0 4.5 3 7.5 7 9 4-1.5 7-4.5 7-9V5L10 2z" />
      <path d="M7 10l2 2 4-4" />
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// Node data — angles: 300°, 0°, 60°, 120°, 180°, 240°
// ─────────────────────────────────────────────────────────────
const NODES: NodeDef[] = [
  {
    id: 0,
    label: 'CRM Conectado',
    desc: 'Gestiona relaciones con pacientes y leads desde un panel unificado.',
    angleDeg: 300,
    icon: <IconCRM />,
  },
  {
    id: 1,
    label: 'Agente IA Predictivo',
    desc: 'Anticipa cancelaciones, sugiere horarios y detecta oportunidades.',
    angleDeg: 0,
    icon: <IconIA />,
  },
  {
    id: 2,
    label: 'Agenda Inteligente',
    desc: 'Citas automáticas, recordatorios y gestión de disponibilidad en tiempo real.',
    angleDeg: 60,
    icon: <IconAgenda />,
  },
  {
    id: 3,
    label: 'Finanzas & Reportes',
    desc: 'Control financiero completo con reportes visuales y proyecciones.',
    angleDeg: 120,
    icon: <IconFinanzas />,
  },
  {
    id: 4,
    label: 'Historial Pacientes',
    desc: 'Ficha clínica digital accesible, segura y sincronizada al instante.',
    angleDeg: 180,
    icon: <IconPacientes />,
  },
  {
    id: 5,
    label: 'Seguridad Clínica',
    desc: 'Cifrado de extremo a extremo y cumplimiento normativo garantizado.',
    angleDeg: 240,
    icon: <IconSeguridad />,
  },
];

const RADIUS = 285; // px from center to node center
const NODE_SIZE = 48; // node circle diameter
const CARD_W = 300;
const CARD_H = 182;
const DIAGRAM_SIZE = 740; // container square

// Convert angle to x/y (0° = right, clockwise)
function angleToXY(deg: number, r: number) {
  const rad = ((deg - 90) * Math.PI) / 180; // 0° maps to top
  return {
    x: Math.cos(rad) * r,
    y: Math.sin(rad) * r,
  };
}

// ─────────────────────────────────────────────────────────────
// Inline styles (dark palette matching StorySection)
// ─────────────────────────────────────────────────────────────
const sectionStyle: React.CSSProperties = {
  background:
    'radial-gradient(ellipse 80% 35% at 50% 5%, rgba(84,197,197,0.08) 0%, transparent 55%), linear-gradient(180deg, #071B2E 0%, #040E1C 100%)',
  padding: '120px 0 140px',
  position: 'relative',
  overflow: 'hidden',
};

const cardStyle: React.CSSProperties = {
  background: 'linear-gradient(135deg, #0E2D3E, #0A1F2E)',
  border: '1px solid rgba(84,197,197,0.2)',
  borderRadius: 20,
  boxShadow: '0 20px 60px rgba(0,0,0,0.4), 0 0 40px rgba(84,197,197,0.1)',
  padding: 28,
  width: CARD_W,
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%,-50%)',
  transformOrigin: 'center center',
  willChange: 'transform',
  zIndex: 10,
  perspective: 600,
};

// ─────────────────────────────────────────────────────────────
// ClinicalCard — static replica of BalanceCard with tilt
// ─────────────────────────────────────────────────────────────
function ClinicalCard({ cardRef }: { cardRef: React.RefObject<HTMLDivElement> }) {
  return (
    <div ref={cardRef} style={cardStyle}>
      {/* Top row */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          {/* Zensya cross logo */}
          <div
            style={{
              width: 32,
              height: 32,
              borderRadius: 8,
              background: 'rgba(84,197,197,0.15)',
              border: '1px solid rgba(84,197,197,0.3)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#54C5C5',
              flexShrink: 0,
            }}
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <rect x="5" y="0" width="4" height="14" rx="1.5" fill="currentColor" />
              <rect x="0" y="5" width="14" height="4" rx="1.5" fill="currentColor" />
            </svg>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
            <span style={{ fontSize: 13, fontWeight: 600, color: '#E8F4FB', letterSpacing: '-0.01em' }}>
              Zensya Clínica
            </span>
            <span style={{ fontSize: 10.5, color: 'rgba(255,255,255,0.38)', letterSpacing: '0.02em' }}>
              Panel de gestión · 2026
            </span>
          </div>
        </div>
        {/* PRO badge */}
        <div
          style={{
            fontSize: 9,
            fontWeight: 700,
            letterSpacing: '0.12em',
            color: '#54C5C5',
            background: 'rgba(84,197,197,0.12)',
            border: '1px solid rgba(84,197,197,0.25)',
            borderRadius: 6,
            padding: '3px 8px',
          }}
        >
          PRO
        </div>
      </div>

      {/* Amount */}
      <div style={{ marginBottom: 20 }}>
        <div
          style={{
            fontSize: 28,
            fontWeight: 700,
            color: '#FFFFFF',
            letterSpacing: '-0.03em',
            lineHeight: 1,
            marginBottom: 6,
          }}
        >
          $2.400.000
        </div>
        <div
          style={{
            fontSize: 12,
            color: '#54C5C5',
            display: 'flex',
            alignItems: 'center',
            gap: 4,
            fontWeight: 500,
          }}
        >
          <span style={{ fontSize: 13 }}>↑</span>
          +18% vs mes anterior
        </div>
      </div>

      {/* Footer row */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 0,
          paddingTop: 16,
          borderTop: '1px solid rgba(255,255,255,0.07)',
        }}
      >
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.35)', marginBottom: 3, letterSpacing: '0.04em', textTransform: 'uppercase' }}>
            Pacientes
          </div>
          <div style={{ fontSize: 13, fontWeight: 600, color: '#54C5C5' }}>48 activos</div>
        </div>
        <div style={{ width: 1, height: 28, background: 'rgba(255,255,255,0.08)' }} />
        <div style={{ flex: 1, paddingLeft: 20 }}>
          <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.35)', marginBottom: 3, letterSpacing: '0.04em', textTransform: 'uppercase' }}>
            Disponible
          </div>
          <div style={{ fontSize: 13, fontWeight: 600, color: 'rgba(255,255,255,0.7)' }}>5 hrs hoy</div>
        </div>
      </div>

      {/* Subtle inner glow top edge */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 1,
          background: 'linear-gradient(90deg, transparent, rgba(84,197,197,0.4), transparent)',
          borderRadius: '20px 20px 0 0',
          pointerEvents: 'none',
        }}
      />
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Single feature node
// ─────────────────────────────────────────────────────────────
function FeatureNode({
  node,
  active,
  onEnter,
  onLeave,
  cx,
  cy,
}: {
  node: NodeDef;
  active: boolean;
  onEnter: () => void;
  onLeave: () => void;
  cx: number; // center x in diagram coords
  cy: number; // center y
}) {
  const { x, y } = angleToXY(node.angleDeg, RADIUS);
  // Position: center of diagram + offset, minus half node size
  const left = cx + x - NODE_SIZE / 2;
  const top = cy + y - NODE_SIZE / 2;

  // Tooltip positioning: invert for nodes on the left side
  const onLeft = x < -30;
  const onRight = x > 30;
  const tooltipLeft = onLeft ? 'auto' : onRight ? '110%' : '-50%';
  const tooltipRight = onLeft ? '110%' : 'auto';
  const tooltipTranslate = !onLeft && !onRight ? (y < 0 ? 'translate(-50%,-110%)' : 'translate(-50%,10%)') : 'none';

  return (
    <div
      style={{
        position: 'absolute',
        left,
        top,
        width: NODE_SIZE,
        height: NODE_SIZE,
        borderRadius: '50%',
        background: active ? 'rgba(84,197,197,0.15)' : 'rgba(84,197,197,0.07)',
        border: `1px solid ${active ? 'rgba(84,197,197,0.6)' : 'rgba(84,197,197,0.25)'}`,
        boxShadow: active ? '0 0 20px rgba(84,197,197,0.3)' : 'none',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: active ? '#54C5C5' : 'rgba(84,197,197,0.6)',
        cursor: 'pointer',
        transition: 'background 0.25s, border-color 0.25s, box-shadow 0.25s, color 0.25s',
        zIndex: 20,
      }}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
    >
      {node.icon}

      {/* Label below */}
      <div
        style={{
          position: 'absolute',
          top: '110%',
          left: '50%',
          transform: 'translateX(-50%)',
          marginTop: 6,
          whiteSpace: 'nowrap',
          fontSize: 11,
          fontWeight: 600,
          color: active ? '#54C5C5' : 'rgba(255,255,255,0.45)',
          letterSpacing: '0.01em',
          transition: 'color 0.25s',
          pointerEvents: 'none',
          textAlign: 'center',
        }}
      >
        {node.label}
      </div>

      {/* Tooltip on hover */}
      {active && (
        <div
          style={{
            position: 'absolute',
            left: tooltipLeft,
            right: tooltipRight,
            top: !onLeft && !onRight ? undefined : '50%',
            bottom: undefined,
            transform: !onLeft && !onRight ? tooltipTranslate : 'translateY(-50%)',
            background: 'rgba(7,27,46,0.96)',
            border: '1px solid rgba(84,197,197,0.35)',
            borderRadius: 10,
            padding: '10px 14px',
            width: 180,
            zIndex: 50,
            pointerEvents: 'none',
            backdropFilter: 'blur(12px)',
            boxShadow: '0 8px 30px rgba(0,0,0,0.4)',
          }}
        >
          <div style={{ fontSize: 11.5, fontWeight: 700, color: '#54C5C5', marginBottom: 5 }}>
            {node.label}
          </div>
          <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.6)', lineHeight: 1.5 }}>
            {node.desc}
          </div>
        </div>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// SVG connecting lines
// ─────────────────────────────────────────────────────────────
function ConnectingLines({
  activeId,
  cx,
  cy,
}: {
  activeId: number | null;
  cx: number;
  cy: number;
}) {
  return (
    <svg
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 5,
        overflow: 'visible',
      }}
    >
      <defs>
        {NODES.map((node) => {
          const { x, y } = angleToXY(node.angleDeg, RADIUS);
          const nx = cx + x;
          const ny = cy + y;
          const gradId = `lineGrad${node.id}`;
          return (
            <linearGradient
              key={gradId}
              id={gradId}
              x1={cx}
              y1={cy}
              x2={nx}
              y2={ny}
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#54C5C5" stopOpacity="0.05" />
              <stop offset="100%" stopColor="#54C5C5" stopOpacity={activeId === node.id ? 0.7 : 0.3} />
            </linearGradient>
          );
        })}
      </defs>
      {NODES.map((node) => {
        const { x, y } = angleToXY(node.angleDeg, RADIUS);
        const nx = cx + x;
        const ny = cy + y;
        const isActive = activeId === node.id;
        // Estimated line length for dasharray
        const len = Math.hypot(x, y);
        return (
          <line
            key={node.id}
            x1={cx}
            y1={cy}
            x2={nx}
            y2={ny}
            stroke={`url(#lineGrad${node.id})`}
            strokeWidth={isActive ? 1.5 : 1}
            strokeDasharray={len}
            strokeLinecap="round"
            style={{
              transition: 'stroke-width 0.25s',
              animation: `drawLine${node.id} 1.2s ease-out ${node.id * 0.12}s forwards`,
              strokeDashoffset: 0,
            }}
          />
        );
      })}
      <style>{`
        ${NODES.map((node) => {
          const { x, y } = angleToXY(node.angleDeg, RADIUS);
          const len = Math.hypot(x, y);
          return `
            @keyframes drawLine${node.id} {
              from { stroke-dashoffset: ${len}; }
              to   { stroke-dashoffset: 0; }
            }
          `;
        }).join('')}
      `}</style>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// Orbital rings (decorative)
// ─────────────────────────────────────────────────────────────
function OrbitalRings({ cx, cy }: { cx: number; cy: number }) {
  return (
    <svg
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 2,
        overflow: 'visible',
      }}
    >
      {[RADIUS + 20, RADIUS + 46].map((r, i) => (
        <circle
          key={i}
          cx={cx}
          cy={cy}
          r={r}
          fill="none"
          stroke="rgba(84,197,197,0.06)"
          strokeWidth="1"
          strokeDasharray={i === 0 ? '4 8' : '2 12'}
        />
      ))}
      {/* Inner glow ring around card */}
      <circle
        cx={cx}
        cy={cy}
        r={80}
        fill="none"
        stroke="rgba(84,197,197,0.08)"
        strokeWidth="1"
      />
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// Main component
// ─────────────────────────────────────────────────────────────
export default function FeatureNodes() {
  const sectionRef = useRef<HTMLElement>(null);
  const diagramRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const [activeNode, setActiveNode] = useState<number | null>(null);

  // Diagram center coords
  const cx = DIAGRAM_SIZE / 2;
  const cy = DIAGRAM_SIZE / 2;

  // ── Mouse tilt on card ────────────────────────────────────
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const onMouseMove = (e: MouseEvent) => {
      const card = cardRef.current;
      if (!card) return;
      const rect = section.getBoundingClientRect();
      const dx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const dy = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      gsap.to(card, {
        rotateY: dx * 12,
        rotateX: -dy * 12,
        duration: 0.4,
        ease: 'power2.out',
      });
    };

    const onMouseLeave = () => {
      const card = cardRef.current;
      if (!card) return;
      gsap.to(card, {
        rotateY: 0,
        rotateX: 0,
        duration: 0.6,
        ease: 'elastic.out(1,0.5)',
      });
    };

    section.addEventListener('mousemove', onMouseMove);
    section.addEventListener('mouseleave', onMouseLeave);
    return () => {
      section.removeEventListener('mousemove', onMouseMove);
      section.removeEventListener('mouseleave', onMouseLeave);
    };
  }, []);

  // ── GSAP scroll-triggered entrance animations ─────────────
  useEffect(() => {
    const section = sectionRef.current;
    const header = headerRef.current;
    const diagram = diagramRef.current;
    if (!section || !header || !diagram) return;

    const ctx = gsap.context(() => {
      // Header fade-in
      gsap.fromTo(
        header,
        { y: 40, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: header,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Diagram scale-in
      gsap.fromTo(
        diagram,
        { scale: 0.88, autoAlpha: 0 },
        {
          scale: 1,
          autoAlpha: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: diagram,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Gentle floating on card
      const card = cardRef.current;
      if (card) {
        gsap.to(card, {
          y: -8,
          duration: 3.5,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1,
        });
      }

      // Subtle node entrance stagger — handled via CSS animation so no extra refs needed
    });

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="modulos" style={sectionStyle}>
      {/* Ambient background dots */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'radial-gradient(circle, rgba(84,197,197,0.12) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
          opacity: 0.35,
          pointerEvents: 'none',
        }}
      />

      <div className="container mx-auto px-6" style={{ position: 'relative', zIndex: 1 }}>
        {/* ── Section header ─────────────────────────────── */}
        <div ref={headerRef} className="sec-head" style={{ opacity: 0 }}>
          <div className="eyebrow" style={{ color: 'rgba(255,255,255,0.55)', borderColor: 'rgba(84,197,197,0.25)' }}>
            <span className="dot" />
            Módulos integrados
          </div>
          <h2 className="sec-title" style={{ color: '#E8F4FB' }}>
            Una plataforma.{' '}
            <em className="serif-italic">Todo conectado.</em>
          </h2>
          <p className="sec-intro mx-auto max-w-xl" style={{ color: 'rgba(255,255,255,0.5)' }}>
            Cada herramienta sincronizada en tiempo real. Sin integraciones
            manuales, sin datos perdidos.
          </p>
        </div>

        {/* ── Radial diagram ─────────────────────────────── */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            marginTop: 16,
            opacity: 0,
          }}
          ref={diagramRef}
        >
          <div
            style={{
              position: 'relative',
              width: DIAGRAM_SIZE,
              height: DIAGRAM_SIZE,
              maxWidth: '100%',
            }}
          >
            {/* Orbital decorative rings */}
            <OrbitalRings cx={cx} cy={cy} />

            {/* SVG connecting lines */}
            <ConnectingLines activeId={activeNode} cx={cx} cy={cy} />

            {/* Center clinical card */}
            <div
              style={{
                position: 'absolute',
                top: cy,
                left: cx,
                zIndex: 10,
                perspective: 800,
              }}
            >
              <ClinicalCard cardRef={cardRef} />
            </div>

            {/* Feature nodes */}
            {NODES.map((node) => (
              <FeatureNode
                key={node.id}
                node={node}
                active={activeNode === node.id}
                onEnter={() => setActiveNode(node.id)}
                onLeave={() => setActiveNode(null)}
                cx={cx}
                cy={cy}
              />
            ))}

            {/* Ambient glow behind diagram */}
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%,-50%)',
                width: 360,
                height: 360,
                borderRadius: '50%',
                background:
                  'radial-gradient(circle, rgba(84,197,197,0.07) 0%, transparent 70%)',
                pointerEvents: 'none',
                zIndex: 0,
              }}
            />
          </div>
        </div>
      </div>

      {/* Top fade from white sections above */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 120,
          background: 'linear-gradient(180deg, #FAFCFB 0%, transparent 100%)',
          pointerEvents: 'none',
          zIndex: 5,
        }}
      />

      {/* Bottom fade to next dark section */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: 80,
          background: 'linear-gradient(180deg, transparent, #040E1C)',
          pointerEvents: 'none',
        }}
      />
    </section>
  );
}
