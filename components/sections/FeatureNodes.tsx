'use client';

import React, { useEffect, useRef, useState, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useHeroTheme } from '@/lib/hero-theme';

gsap.registerPlugin(ScrollTrigger);

// ─────────────────────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────────────────────
interface NodeDef {
  id: number;
  label: string;
  desc: string;
  icon: React.ReactNode;
}

interface CircuitCoords {
  // Trunk: from card connection point to bifurcation X
  trunkX1: number;
  trunkY: number;
  trunkX2: number; // bifurcation X
  // Vertical spine: from topmost module center-Y to bottommost
  spineX: number;
  spineY1: number;
  spineY2: number;
  // Per-module: junction Y on the spine, and branch from spineX to module left edge
  modules: {
    junctionY: number;
    branchX2: number; // module left edge X
  }[];
}

// ─────────────────────────────────────────────────────────────
// Icons (20×20 inline SVG)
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
// Node data
// ─────────────────────────────────────────────────────────────
const NODES: NodeDef[] = [
  {
    id: 0,
    label: 'CRM Conectado',
    desc: 'Gestiona relaciones con pacientes y leads desde un panel unificado.',
    icon: <IconCRM />,
  },
  {
    id: 1,
    label: 'Agente IA Predictivo',
    desc: 'Anticipa cancelaciones, sugiere horarios y detecta oportunidades.',
    icon: <IconIA />,
  },
  {
    id: 2,
    label: 'Agenda Inteligente',
    desc: 'Citas automáticas, recordatorios y gestión de disponibilidad en tiempo real.',
    icon: <IconAgenda />,
  },
  {
    id: 3,
    label: 'Finanzas & Reportes',
    desc: 'Control financiero completo con reportes visuales y proyecciones.',
    icon: <IconFinanzas />,
  },
  {
    id: 4,
    label: 'Historial Pacientes',
    desc: 'Ficha clínica digital accesible, segura y sincronizada al instante.',
    icon: <IconPacientes />,
  },
  {
    id: 5,
    label: 'Seguridad Clínica',
    desc: 'Cifrado de extremo a extremo y cumplimiento normativo garantizado.',
    icon: <IconSeguridad />,
  },
];

// ─────────────────────────────────────────────────────────────
// ClinicalCard
// ─────────────────────────────────────────────────────────────
function ClinicalCard({ cardRef, dark }: { cardRef: React.RefObject<HTMLDivElement>; dark: boolean }) {
  return (
    <div
      ref={cardRef}
      style={{
        background: dark ? 'linear-gradient(135deg, #0E2D3E, #0A1F2E)' : 'linear-gradient(135deg, #C8EAE5, #EAF7F5)',
        border: dark ? '1px solid rgba(84,197,197,0.2)' : '1px solid rgba(84,197,197,0.4)',
        borderRadius: 20,
        boxShadow: dark ? '0 20px 60px rgba(0,0,0,0.4), 0 0 40px rgba(84,197,197,0.1)' : '0 20px 60px rgba(84,197,197,0.15), 0 0 40px rgba(84,197,197,0.1)',
        padding: 28,
        width: '100%',
        position: 'relative',
        willChange: 'transform',
      }}
    >
      {/* Top row */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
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
            <span style={{ fontSize: 13, fontWeight: 600, color: dark ? '#E8F4FB' : '#0A1F2E', letterSpacing: '-0.01em' }}>
              Zensya Clínica
            </span>
            <span style={{ fontSize: 10.5, color: dark ? 'rgba(255,255,255,0.38)' : 'rgba(10,31,46,0.45)', letterSpacing: '0.02em' }}>
              Panel de gestión · 2026
            </span>
          </div>
        </div>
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
            color: dark ? '#FFFFFF' : '#0A1F2E',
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
          paddingTop: 16,
          borderTop: dark ? '1px solid rgba(255,255,255,0.07)' : '1px solid rgba(10,31,46,0.07)',
        }}
      >
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 10, color: dark ? 'rgba(255,255,255,0.35)' : 'rgba(10,31,46,0.4)', marginBottom: 3, letterSpacing: '0.04em', textTransform: 'uppercase' }}>
            Pacientes
          </div>
          <div style={{ fontSize: 13, fontWeight: 600, color: '#54C5C5' }}>48 activos</div>
        </div>
        <div style={{ width: 1, height: 28, background: dark ? 'rgba(255,255,255,0.08)' : 'rgba(10,31,46,0.08)' }} />
        <div style={{ flex: 1, paddingLeft: 20 }}>
          <div style={{ fontSize: 10, color: dark ? 'rgba(255,255,255,0.35)' : 'rgba(10,31,46,0.4)', marginBottom: 3, letterSpacing: '0.04em', textTransform: 'uppercase' }}>
            Disponible
          </div>
          <div style={{ fontSize: 13, fontWeight: 600, color: dark ? 'rgba(255,255,255,0.7)' : 'rgba(10,31,46,0.7)' }}>5 hrs hoy</div>
        </div>
      </div>

      {/* Top inner glow */}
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

      {/* Connection dot on the right edge */}
      <div
        style={{
          position: 'absolute',
          right: -5,
          top: '50%',
          transform: 'translateY(-50%)',
          width: 8,
          height: 8,
          borderRadius: '50%',
          background: '#54C5C5',
          boxShadow: '0 0 8px rgba(84,197,197,0.8)',
          zIndex: 2,
        }}
      />
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Circuit SVG overlay — PCB motherboard-style traces
// ─────────────────────────────────────────────────────────────
function CircuitLines({
  coords,
  activeId,
  animating,
  dark,
}: {
  coords: CircuitCoords | null;
  activeId: number | null;
  animating: boolean;
  dark: boolean;
}) {
  if (!coords) return null;

  // Theme-dependent SVG values — light mode gets stronger contrast
  const t = {
    traceInactive:   dark ? 'rgba(84,197,197,0.45)' : 'rgba(84,197,197,0.80)',
    traceWidth:      dark ? 1.5 : 2.2,
    viaFill:         dark ? 'rgba(84,197,197,0.06)' : 'rgba(84,197,197,0.18)',
    viaStroke:       dark ? 'rgba(84,197,197,0.22)' : 'rgba(84,197,197,0.60)',
    componentFill:   dark ? 'rgba(84,197,197,0.07)' : 'rgba(84,197,197,0.18)',
    componentStroke: dark ? 'rgba(84,197,197,0.32)' : 'rgba(84,197,197,0.65)',
    stubStroke:      dark ? 'rgba(84,197,197,0.16)' : 'rgba(84,197,197,0.45)',
    dotFill:         dark ? 'rgba(84,197,197,0.22)' : 'rgba(84,197,197,0.55)',
    textFill:        dark ? 'rgba(84,197,197,0.35)' : 'rgba(84,197,197,0.70)',
    fineLine:        dark ? 'rgba(84,197,197,0.20)' : 'rgba(84,197,197,0.50)',
  };

  const { trunkX1, trunkY, modules } = coords;

  // Unique multi-segment PCB trace per module.
  // Each module computes its own bus columns relative to its own routing span,
  // so left-column chips (short span) and right-column chips (long span) both
  // get appropriate, varied traces.
  const getWaypoints = (i: number): [number, number][] => {
    const jY = modules[i].junctionY;
    const mX = modules[i].branchX2;
    const sp = mX - trunkX1; // this module's routing span
    const S: [number, number] = [trunkX1, trunkY];
    const E: [number, number] = [mX, jY];

    // Bus columns proportional to THIS module's span
    const ma = trunkX1 + sp * 0.28;
    const mb = trunkX1 + sp * 0.55;
    const mc = trunkX1 + sp * 0.80;

    switch (i) {
      case 0: // Left col, above center — simple L going up
        return [S, [ma, trunkY], [ma, jY], E];

      case 1: // Right col, above center — two-step staircase up
        return [S, [mb, trunkY], [mb, (trunkY + jY) / 2 + 12], [mc, (trunkY + jY) / 2 + 12], [mc, jY], E];

      case 2: // Left col, near center — small rectangular bump
        return [S, [ma + 5, trunkY], [ma + 5, jY + 14], [mc - 5, jY + 14], [mc - 5, jY], E];

      case 3: // Right col, near center — Z going below trunkY then up to jY
        return [S, [mb, trunkY], [mb, trunkY + 32], [mc + 5, trunkY + 32], [mc + 5, jY], E];

      case 4: // Left col, below center — Z with downward step
        return [S, [ma + 6, trunkY], [ma + 6, jY - 10], [mc - 3, jY - 10], [mc - 3, jY], E];

      case 5: // Right col, below center — serpentine from mb (skips ma=124px which crosses Pacientes chip x=[38,194])
        return [S, [mb, trunkY], [mb, jY - 20], [mc + 5, jY - 20], [mc + 5, jY + 10], [mc - 2, jY + 10], [mc - 2, jY], E];

      default:
        return [S, E];
    }
  };

  // Total orthogonal path length (sum of |Δx| + |Δy| for each segment)
  const pathLen = (pts: [number, number][]) =>
    pts.slice(1).reduce((sum, pt, i) => {
      const prev = pts[i];
      return sum + Math.abs(pt[0] - prev[0]) + Math.abs(pt[1] - prev[1]);
    }, 0);

  const ptsToD = (pts: [number, number][]) =>
    pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ');

  const ptsToPolyline = (pts: [number, number][]) =>
    pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');

  // Pre-compute all waypoints and lengths once
  const allWaypoints = modules.map((_, i) => getWaypoints(i));
  const allLengths = allWaypoints.map((pts) => pathLen(pts));

  // Routing zone for left-column decorative vias (between card and ~module left edge)
  const viaZoneRight = Math.min((modules[0]?.branchX2 ?? trunkX1 + 100), trunkX1 + 90);
  const viaXs = [trunkX1 + 18, trunkX1 + 42, Math.min(trunkX1 + 68, viaZoneRight - 8)];
  const viaYOffsets = [-88, -58, -28, 2, 32, 62, 92];

  return (
    <svg
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        overflow: 'visible',
        zIndex: 5,
      }}
    >
      <defs>
        {/* Stronger glow for lead electron */}
        <filter id="electronGlow" x="-150%" y="-150%" width="400%" height="400%">
          <feGaussianBlur stdDeviation="3.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        {/* Softer glow for trailing electron */}
        <filter id="electronGlowSoft" x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="2" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        {/* Electron motion paths following PCB routes */}
        {allWaypoints.map((pts, i) => (
          <path key={i} id={`ep${i}`} d={ptsToD(pts)} fill="none" />
        ))}
      </defs>

      {/* ── PCB background: decorative via holes in routing zone ── */}
      {animating &&
        viaXs.flatMap((x, xi) =>
          viaYOffsets.map((dy, yi) => (
            <circle
              key={`via-${xi}-${yi}`}
              cx={x}
              cy={trunkY + dy}
              r="2.2"
              fill={t.viaFill}
              stroke={t.viaStroke}
              strokeWidth="0.8"
              style={{ animation: `fadeInDot 0.3s ease-out ${0.35 + (xi + yi * 3) * 0.03}s both` }}
            />
          ))
        )}

      {/* ── Tree PCB — decorative vias & components in open routing zones ── */}
      {animating && (() => {
        const getJY = (i: number) => modules[i]?.junctionY ?? trunkY;
        const jIA  = getJY(1);  // IA center Y (upper branch)
        const jAg  = getJY(2);  // Agenda center Y (lower branch)
        const lx   = trunkX1 + 128; // X anchor in left open zones
        return (
          <>
            {/* Via cluster — near the card→CRM trunk */}
            {([
              { x: trunkX1 + 22, y: trunkY - 22 },
              { x: trunkX1 + 22, y: trunkY       },
              { x: trunkX1 + 22, y: trunkY + 22 },
            ] as { x: number; y: number }[]).map((v, i) => (
              <circle key={`tv-${i}`} cx={v.x} cy={v.y} r="2.4"
                fill={t.viaFill} stroke={t.viaStroke} strokeWidth="0.8"
                style={{ animation: `fadeInDot 0.3s ease-out ${0.65 + i * 0.04}s both` }} />
            ))}

            {/* Via cluster — along the IA upper branch path */}
            {([
              { x: trunkX1 + 88, y: jIA + 22 },
              { x: trunkX1 + 88, y: jIA + 50 },
            ] as { x: number; y: number }[]).map((v, i) => (
              <circle key={`iv-${i}`} cx={v.x} cy={v.y} r="2.4"
                fill={t.viaFill} stroke={t.viaStroke} strokeWidth="0.8"
                style={{ animation: `fadeInDot 0.3s ease-out ${0.70 + i * 0.04}s both` }} />
            ))}

            {/* Via cluster — along the Agenda lower branch path */}
            {([
              { x: trunkX1 + 88, y: jAg - 22 },
              { x: trunkX1 + 88, y: jAg - 50 },
            ] as { x: number; y: number }[]).map((v, i) => (
              <circle key={`av-${i}`} cx={v.x} cy={v.y} r="2.4"
                fill={t.viaFill} stroke={t.viaStroke} strokeWidth="0.8"
                style={{ animation: `fadeInDot 0.3s ease-out ${0.73 + i * 0.04}s both` }} />
            ))}

            {/* U2 — SOT-23 in upper-left open zone (above IA row) */}
            <g style={{ animation: `fadeInDot 0.28s ease-out 0.72s both` }}>
              <rect x={lx}      y={jIA - 68} width={10} height={5} rx="0.6"
                fill={t.componentFill} stroke={t.componentStroke} strokeWidth="0.7" />
              <rect x={lx + 16} y={jIA - 68} width={10} height={5} rx="0.6"
                fill={t.componentFill} stroke={t.componentStroke} strokeWidth="0.7" />
              <rect x={lx + 4}  y={jIA - 80} width={14} height={18} rx="2"
                fill="none" stroke={t.dotFill} strokeWidth="0.9" strokeDasharray="2.5 1.5" />
              <circle cx={lx + 6} cy={jIA - 78} r="1" fill={t.dotFill} />
              <text x={lx + 2} y={jIA - 86} fontSize="6" fontFamily="monospace"
                fill={t.textFill} letterSpacing="0.06em">U2</text>
            </g>
            {/* Stub: via → U2 */}
            <polyline
              points={`${trunkX1 + 88},${jIA + 50} ${trunkX1 + 88},${jIA - 65} ${lx},${jIA - 65}`}
              fill="none" stroke={t.stubStroke} strokeWidth="1" strokeLinecap="square"
              style={{ animation: `fadeInDot 0.28s ease-out 0.76s both` }} />

            {/* C3 — 0805 capacitor in lower-left open zone (below Agenda row) */}
            <g style={{ animation: `fadeInDot 0.28s ease-out 0.80s both` }}>
              <rect x={lx - 8}  y={jAg + 60} width={10} height={7} rx="0.6"
                fill={t.componentFill} stroke={t.componentStroke} strokeWidth="0.7" />
              <rect x={lx + 8} y={jAg + 60} width={10} height={7} rx="0.6"
                fill={t.componentFill} stroke={t.componentStroke} strokeWidth="0.7" />
              <line x1={lx + 2} y1={jAg + 61} x2={lx + 2} y2={jAg + 66}
                stroke={t.fineLine} strokeWidth="1" />
              <line x1={lx + 4} y1={jAg + 61} x2={lx + 4} y2={jAg + 66}
                stroke={t.fineLine} strokeWidth="1" />
              <text x={lx - 9} y={jAg + 54} fontSize="6" fontFamily="monospace"
                fill={t.textFill} letterSpacing="0.06em">C3</text>
            </g>
            {/* Stub: via → C3 */}
            <polyline
              points={`${trunkX1 + 88},${jAg - 50} ${trunkX1 + 88},${jAg + 63} ${lx - 8},${jAg + 63}`}
              fill="none" stroke={t.stubStroke} strokeWidth="1" strokeLinecap="square"
              style={{ animation: `fadeInDot 0.28s ease-out 0.84s both` }} />
          </>
        );
      })()}

      {/* ── PCB traces — one polyline per module ── */}
      {allWaypoints.map((pts, i) => {
        const len = allLengths[i];
        const isActive = activeId === i;
        return (
          <polyline
            key={i}
            points={ptsToPolyline(pts)}
            fill="none"
            stroke={isActive ? 'rgba(84,197,197,0.95)' : t.traceInactive}
            strokeWidth={t.traceWidth}
            strokeLinecap="square"
            strokeLinejoin="miter"
            style={{
              transition: 'stroke 0.2s',
              ...(animating
                ? {
                    strokeDasharray: len,
                    strokeDashoffset: 0,
                    animation: `drawPCB${i} 0.55s ease-out ${0.08 + i * 0.12}s both`,
                  }
                : { strokeDasharray: len, strokeDashoffset: len }),
            }}
          />
        );
      })}

      {/* ── Corner pad dots at each waypoint interior ── */}
      {animating &&
        allWaypoints.map((pts, i) =>
          pts.slice(1, -1).map((p, j) => (
            <circle
              key={`pad-${i}-${j}`}
              cx={p[0]}
              cy={p[1]}
              r="2.5"
              fill="#54C5C5"
              opacity="0.75"
              style={{
                animation: `fadeInDot 0.25s ease-out ${0.12 + i * 0.12 + j * 0.05}s both`,
              }}
            />
          ))
        )}

      {/* ── Origin: connection point + sonar pulse ── */}
      {animating && (
        <>
          <circle cx={trunkX1} cy={trunkY} r="4.5" fill="#54C5C5" opacity="0.95"
            style={{ animation: 'fadeInDot 0.25s ease-out 0.04s both' }} />
          {/* Sonar ping — expands outward from the source */}
          <circle cx={trunkX1} cy={trunkY} fill="none" stroke="#54C5C5">
            <animate attributeName="r" values="4.5;22;4.5" dur="3s" repeatCount="indefinite" begin="1.6s" />
            <animate attributeName="opacity" values="0.65;0;0.65" dur="3s" repeatCount="indefinite" begin="1.6s" />
            <animate attributeName="stroke-width" values="1.8;0.4;1.8" dur="3s" repeatCount="indefinite" begin="1.6s" />
          </circle>
          <circle cx={trunkX1} cy={trunkY} fill="none" stroke="#54C5C5">
            <animate attributeName="r" values="4.5;22;4.5" dur="3s" repeatCount="indefinite" begin="3.1s" />
            <animate attributeName="opacity" values="0.65;0;0.65" dur="3s" repeatCount="indefinite" begin="3.1s" />
            <animate attributeName="stroke-width" values="1.8;0.4;1.8" dur="3s" repeatCount="indefinite" begin="3.1s" />
          </circle>
        </>
      )}

      {/* ── Endpoint dots (module connection pads) ── */}
      {animating &&
        modules.map((m, i) => (
          <circle
            key={`end-${i}`}
            cx={m.branchX2}
            cy={m.junctionY}
            r="3"
            fill="#54C5C5"
            opacity="0.7"
            style={{ animation: `fadeInDot 0.25s ease-out ${0.55 + i * 0.1}s both` }}
          />
        ))}

      {/* ── Electron energy flow — 2 particles per trace (lead + trail) ── */}
      {animating &&
        modules.flatMap((_, i) =>
          [0, 1].map((k) => (
            <circle
              key={`el-${i}-${k}`}
              r={k === 0 ? 4 : 2.5}
              fill="#54C5C5"
              filter={k === 0 ? 'url(#electronGlow)' : 'url(#electronGlowSoft)'}
              style={{ opacity: k === 0 ? 1 : 0.5 }}
            >
              <animateMotion
                dur="2.2s"
                begin={`${1.2 + i * 0.42 + k * 1.1}s`}
                repeatCount="indefinite"
                calcMode="spline"
                keyTimes="0;1"
                keySplines="0.42 0 0.58 1"
              >
                <mpath href={`#ep${i}`} />
              </animateMotion>
            </circle>
          ))
        )}

      {/* Keyframe styles — computed client-side, suppressed hydration warning */}
      <style suppressHydrationWarning>{`
        ${allLengths
          .map(
            (len, i) => `@keyframes drawPCB${i} {
          from { stroke-dashoffset: ${len.toFixed(1)}; }
          to   { stroke-dashoffset: 0; }
        }`
          )
          .join('\n')}
        @keyframes fadeInDot {
          from { opacity: 0; transform-box: fill-box; transform-origin: center; transform: scale(0); }
          to   { opacity: 0.85; transform-box: fill-box; transform-origin: center; transform: scale(1); }
        }
      `}</style>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// Module row (right-side card)
// ─────────────────────────────────────────────────────────────
function ModuleRow({
  node,
  active,
  onEnter,
  onLeave,
  rowRef,
  dark,
}: {
  node: NodeDef;
  active: boolean;
  onEnter: () => void;
  onLeave: () => void;
  rowRef: React.RefObject<HTMLDivElement>;
  dark: boolean;
}) {
  return (
    <div
      ref={rowRef}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      style={{
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 8,
        padding: '13px 14px 11px',
        borderRadius: 14,
        width: 156,
        minHeight: 100,
        background: dark
          ? active ? 'rgba(7,27,46,0.97)' : 'rgba(7,27,46,0.92)'
          : active ? 'rgba(255,255,255,0.99)' : 'rgba(255,255,255,0.95)',
        border: `1px solid ${dark
          ? active ? 'rgba(84,197,197,0.5)' : 'rgba(84,197,197,0.15)'
          : active ? 'rgba(84,197,197,0.65)' : 'rgba(84,197,197,0.40)'}`,
        cursor: 'default',
        transition: 'background 0.2s, border-color 0.2s, box-shadow 0.2s',
        boxShadow: dark
          ? active ? '0 0 20px rgba(84,197,197,0.15)' : 'none'
          : active
            ? '0 6px 24px rgba(10,31,46,0.14), 0 0 0 1px rgba(84,197,197,0.25)'
            : '0 4px 18px rgba(10,31,46,0.10), 0 1px 4px rgba(84,197,197,0.12)',
        opacity: 0, // GSAP will animate in
      }}
    >
      {/* Tooltip — shows above chip on hover */}
      {active && (
        <div
          style={{
            position: 'absolute',
            bottom: 'calc(100% + 10px)',
            left: '50%',
            transform: 'translateX(-50%)',
            background: dark ? 'rgba(10,31,46,0.97)' : 'rgba(255,255,255,0.97)',
            border: '1px solid rgba(84,197,197,0.35)',
            borderRadius: 10,
            padding: '10px 14px',
            fontSize: 12.5,
            color: dark ? 'rgba(255,255,255,0.88)' : 'rgba(10,31,46,0.75)',
            lineHeight: 1.5,
            width: 210,
            wordBreak: 'break-word' as const,
            boxShadow: '0 8px 24px rgba(0,0,0,0.4), 0 0 0 1px rgba(84,197,197,0.1)',
            zIndex: 20,
            pointerEvents: 'none',
            animation: 'tooltipFade 0.18s ease-out forwards',
          }}
        >
          {node.desc}
          <div
            style={{
              position: 'absolute',
              top: '100%',
              left: '50%',
              transform: 'translateX(-50%)',
              width: 0,
              height: 0,
              borderLeft: '6px solid transparent',
              borderRight: '6px solid transparent',
              borderTop: '6px solid rgba(84,197,197,0.35)',
            }}
          />
        </div>
      )}

      {/* PCB connection pad — left edge, where circuit trace arrives */}
      <div
        style={{
          position: 'absolute',
          left: -4,
          top: '50%',
          transform: 'translateY(-50%)',
          width: 7,
          height: 7,
          borderRadius: '50%',
          background: active ? '#54C5C5' : 'rgba(84,197,197,0.35)',
          boxShadow: active ? '0 0 6px rgba(84,197,197,0.8)' : 'none',
          transition: 'background 0.2s, box-shadow 0.2s',
          zIndex: 2,
        }}
      />

      {/* Icon */}
      <div
        style={{
          width: 36,
          height: 36,
          borderRadius: 9,
          background: active ? 'rgba(84,197,197,0.18)' : 'rgba(84,197,197,0.10)',
          border: `1px solid ${active ? 'rgba(84,197,197,0.35)' : 'rgba(84,197,197,0.18)'}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: active ? '#54C5C5' : dark ? 'rgba(84,197,197,0.65)' : 'rgba(84,197,197,0.90)',
          flexShrink: 0,
          transition: 'color 0.2s, background 0.2s',
        }}
      >
        {node.icon}
      </div>

      {/* Label — centered, allows 2-line wrap */}
      <div
        style={{
          fontSize: 12.5,
          fontWeight: 600,
          color: dark
            ? active ? '#E8F4FB' : 'rgba(232,244,251,0.75)'
            : active ? '#0A1F2E' : 'rgba(10,31,46,0.85)',
          letterSpacing: '-0.01em',
          lineHeight: 1.35,
          textAlign: 'center',
          transition: 'color 0.2s',
        }}
      >
        {node.label}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Main component
// ─────────────────────────────────────────────────────────────
export default function FeatureNodes() {
  const { heroTheme } = useHeroTheme();
  const dark = heroTheme === 'dark';

  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const layoutRef = useRef<HTMLDivElement>(null);
  const cardColRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const modulesColRef = useRef<HTMLDivElement>(null);
  const moduleRowRefs = useRef<React.RefObject<HTMLDivElement>[]>(
    NODES.map(() => React.createRef<HTMLDivElement>())
  );

  const [activeNode, setActiveNode] = useState<number | null>(null);
  const [coords, setCoords] = useState<CircuitCoords | null>(null);
  const [animating, setAnimating] = useState(false);

  // ── Coordinate calculation ──────────────────────────────────
  const calcCoords = useCallback(() => {
    const layout = layoutRef.current;
    const cardCol = cardColRef.current;
    if (!layout || !cardCol) return;

    const layoutRect = layout.getBoundingClientRect();
    const cardColRect = cardCol.getBoundingClientRect();

    // Card right edge X in layout-local coords, vertically centered
    const trunkX1 = cardColRect.right - layoutRect.left;
    const trunkY = cardColRect.top - layoutRect.top + cardColRect.height / 2;

    // Bifurcation X: 42% of the layout width
    const trunkX2 = layoutRect.width * 0.42;
    const spineX = trunkX2;

    const moduleYs: number[] = [];
    const branchX2s: number[] = [];

    moduleRowRefs.current.forEach((ref) => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      moduleYs.push(r.top - layoutRect.top + r.height / 2);
      branchX2s.push(r.left - layoutRect.left);
    });

    if (moduleYs.length === 0) return;

    const spineY1 = moduleYs[0];
    const spineY2 = moduleYs[moduleYs.length - 1];

    const modulesCoords = moduleYs.map((y, i) => ({
      junctionY: y,
      branchX2: branchX2s[i],
    }));

    setCoords({
      trunkX1,
      trunkY,
      trunkX2,
      spineX,
      spineY1,
      spineY2,
      modules: modulesCoords,
    });
  }, []);

  // ── ResizeObserver ──────────────────────────────────────────
  useEffect(() => {
    const layout = layoutRef.current;
    if (!layout) return;

    const ro = new ResizeObserver(() => {
      calcCoords();
    });
    ro.observe(layout);
    // Also observe each module row
    moduleRowRefs.current.forEach((ref) => {
      if (ref.current) ro.observe(ref.current);
    });

    // Initial calc after a short frame delay to ensure layout is painted
    const raf = requestAnimationFrame(() => {
      calcCoords();
    });

    return () => {
      ro.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [calcCoords]);

  // ── GSAP scroll-triggered animations ───────────────────────
  useEffect(() => {
    const section = sectionRef.current;
    const header = headerRef.current;
    const layout = layoutRef.current;
    if (!section || !header || !layout) return;

    const ctx = gsap.context(() => {
      // Header fade-up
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

      // Layout fade-in
      gsap.fromTo(
        layout,
        { y: 30, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: layout,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
            onEnter: () => {
              // Stagger module rows
              const rows = moduleRowRefs.current.map((r) => r.current).filter(Boolean);
              gsap.fromTo(
                rows,
                { x: 20, autoAlpha: 0 },
                {
                  x: 0,
                  autoAlpha: 1,
                  duration: 0.5,
                  ease: 'power2.out',
                  stagger: 0.08,
                  delay: 0.3,
                  onComplete: () => {
                    // Recalc coords after rows are in final position, then start circuit anim
                    calcCoords();
                    setTimeout(() => setAnimating(true), 100);
                  },
                }
              );
            },
          },
        }
      );

      // Gentle card float
      if (cardRef.current) {
        gsap.to(cardRef.current, {
          y: -6,
          duration: 3.5,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1,
        });
      }
    });

    return () => ctx.revert();
  }, [calcCoords]);

  // ── Mouse tilt on card ──────────────────────────────────────
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const onMouseMove = (e: MouseEvent) => {
      const card = cardRef.current;
      if (!card) return;
      const rect = section.getBoundingClientRect();
      const dx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const dy = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      gsap.to(card, { rotateY: dx * 10, rotateX: -dy * 10, duration: 0.4, ease: 'power2.out' });
    };

    const onMouseLeave = () => {
      const card = cardRef.current;
      if (!card) return;
      gsap.to(card, { rotateY: 0, rotateX: 0, duration: 0.6, ease: 'elastic.out(1,0.5)' });
    };

    section.addEventListener('mousemove', onMouseMove);
    section.addEventListener('mouseleave', onMouseLeave);
    return () => {
      section.removeEventListener('mousemove', onMouseMove);
      section.removeEventListener('mouseleave', onMouseLeave);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="modulos"
      style={{
        background: dark
          ? 'radial-gradient(ellipse 80% 35% at 50% 5%, rgba(84,197,197,0.08) 0%, transparent 55%), linear-gradient(180deg, #071B2E 0%, #040E1C 100%)'
          : 'radial-gradient(ellipse 70% 35% at 50% 5%, rgba(84,197,197,0.14) 0%, transparent 55%), linear-gradient(180deg, #E6F8F5 0%, #F3FCFA 40%, #FAFFFE 100%)',
        padding: '120px 0 140px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Top fade from sections above — matches hero theme to avoid white flash */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 120,
          background: dark
            ? 'linear-gradient(180deg, #071B2E 0%, transparent 100%)'
            : 'linear-gradient(180deg, #F0FBFA 0%, transparent 100%)',
          pointerEvents: 'none',
          zIndex: 5,
        }}
      />

      {/* Bottom fade */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: 80,
          background: dark ? 'linear-gradient(180deg, transparent, #040E1C)' : 'linear-gradient(180deg, transparent, #FAFFFE)',
          pointerEvents: 'none',
          zIndex: 5,
        }}
      />

      <div className="container mx-auto px-6" style={{ position: 'relative', zIndex: 1 }}>

        {/* ── Section header ──────────────────────────────── */}
        <div ref={headerRef} className="sec-head" style={{ opacity: 0 }}>
          <div
            className="eyebrow"
            style={dark ? { color: 'rgba(255,255,255,0.55)', borderColor: 'rgba(84,197,197,0.25)' } : {}}
          >
            <span className="dot" />
            Módulos integrados
          </div>
          <h2 className="sec-title" style={dark ? { color: '#E8F4FB' } : {}}>
            Una plataforma.{' '}
            <em className="serif-italic">Todo conectado.</em>
          </h2>
          <p className="sec-intro mx-auto max-w-xl" style={dark ? { color: 'rgba(255,255,255,0.5)' } : {}}>
            Cada herramienta sincronizada en tiempo real. Sin integraciones manuales, sin datos
            perdidos.
          </p>
        </div>

        {/* ── Circuit layout ──────────────────────────────── */}
        <div
          ref={layoutRef}
          style={{
            position: 'relative',
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            gap: 0,
            maxWidth: 1120,
            margin: '56px auto 0',
            opacity: 0,
          }}
          className="circuit-layout"
        >
          {/* SVG circuit overlay */}
          <CircuitLines coords={coords} activeId={activeNode} animating={animating} dark={dark} />

          {/* ── Left column: ClinicalCard ── */}
          <div
            ref={cardColRef}
            style={{
              flex: '0 0 28%',
              maxWidth: '28%',
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              perspective: 800,
              zIndex: 10,
            }}
          >
            <ClinicalCard cardRef={cardRef} dark={dark} />
            {/* Downward connector — visual continuity toward StorySection */}
            {animating && (
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  bottom: -38,
                  left: '50%',
                  transform: 'translateX(-50%)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  pointerEvents: 'none',
                }}
              >
                <div style={{ width: 1.5, height: 28, background: 'linear-gradient(180deg, rgba(84,197,197,0.5) 0%, transparent 100%)' }} />
                <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'rgba(84,197,197,0.3)', marginTop: 2, boxShadow: '0 0 6px rgba(84,197,197,0.4)' }} />
              </div>
            )}
          </div>

          {/* ── Right column: Scattered module chips (PCB layout) ── */}
          <div
            ref={modulesColRef}
            style={{
              flex: '0 0 72%',
              maxWidth: '72%',
              position: 'relative',
              height: 600,
              zIndex: 10,
            }}
          >
            {(() => {
              // Tree layout: 1 root → 2 branches → 3 leaves. Reads left→right like a
              // schematic tree. Same y-level chips are at different x levels so traces
              // fan out naturally and never share the same horizontal lane.
              const CHIP_POS = [
                { left: 48,  top: 232 },  // 0 CRM       — level 1, root (vertically centered)
                { left: 246, top: 72  },  // 1 IA        — level 2, upper branch
                { left: 252, top: 392 },  // 2 Agenda    — level 2, lower branch
                { left: 456, top: 10  },  // 3 Finanzas  — level 3, top leaf
                { left: 442, top: 232 },  // 4 Pacientes — level 3, center leaf (same row as root)
                { left: 456, top: 452 },  // 5 Seguridad — level 3, bottom leaf
              ];
              return NODES.map((node, i) => {
                const pos = CHIP_POS[i];
                return (
                  <div key={node.id} style={{ position: 'absolute', left: pos.left, top: pos.top, zIndex: 20 }}>
                    <ModuleRow
                      node={node}
                      active={activeNode === node.id}
                      onEnter={() => setActiveNode(node.id)}
                      onLeave={() => setActiveNode(null)}
                      rowRef={moduleRowRefs.current[i]}
                      dark={dark}
                    />
                  </div>
                );
              });
            })()}
          </div>
        </div>
      </div>

    </section>
  );
}
