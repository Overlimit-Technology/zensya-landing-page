'use client';

import Reveal from './Reveal';
import ScrollReveal from './ScrollReveal';

function CheckIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12l4 4 10-10" />
    </svg>
  );
}

export default function Features() {
  return (
    <section className="sec" id="caracteristicas">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="sec-head">
          <ScrollReveal>
            <div className="eyebrow">
              <span className="dot" />
              Software 100% personalizable
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.08}>
            <h2 className="sec-title">
              Todo en una <em className="serif-italic">solución</em>.
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.16}>
            <p className="sec-intro mx-auto max-w-xl">
              Cada módulo de Zensya está diseñado para integrarse perfectamente con los demás. Sin fricciones, sin datos perdidos.
            </p>
          </ScrollReveal>
        </div>

        {/* Bento grid */}
        <div className="bento">

          {/* 1. Estadísticas — large */}
          <Reveal className="b b-stats">
            <div className="b-head">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M3 21h18M6 17V9M11 17V5M16 17v-7M21 17v-4"/></svg>
              Estadísticas en tiempo real
            </div>
            <div className="b-title">Visibilidad clínica <span className="serif-italic">al minuto</span>.</div>
            <div className="b-body">Supervisa el rendimiento con métricas clave de tu clínica.</div>
            <div className="b-viz">
              <div className="b-kpi-row">
                <div className="kpi-b">
                  <div className="kpi-l-b">Ingresos · Mayo</div>
                  <div className="kpi-n-b">$18.055.940</div>
                  <div className="kpi-d-b">↑ 15.03%</div>
                </div>
                <div className="kpi-b kpi-mini-b">
                  <div className="kpi-l-b">Citas</div>
                  <div className="kpi-n-b">248</div>
                  <div className="kpi-d-b">↑ 12%</div>
                </div>
              </div>
              <svg className="b-line" viewBox="0 0 320 160" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="bento-lg" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#54C5C5" stopOpacity="0.25" />
                    <stop offset="1" stopColor="#54C5C5" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path className="line-path" d="M0 130 C20 125 40 108 60 88 C80 68 88 100 108 82 C128 64 140 48 158 30 C172 16 184 38 200 22 C214 10 228 28 248 14 C262 6 284 18 320 8 L320 160 L0 160 Z" fill="url(#bento-lg)" />
                <path className="line-stroke" d="M0 130 C20 125 40 108 60 88 C80 68 88 100 108 82 C128 64 140 48 158 30 C172 16 184 38 200 22 C214 10 228 28 248 14 C262 6 284 18 320 8" stroke="#54C5C5" strokeWidth="2.5" fill="none" />
                {([[60,88],[108,82],[158,30],[200,22],[248,14],[320,8]] as [number,number][]).map(([x, y], i) => (
                  <circle key={i} cx={x} cy={y} r="4" fill="#fff" stroke="#54C5C5" strokeWidth="2" />
                ))}
              </svg>
            </div>
          </Reveal>

          {/* 2. Calendario */}
          <Reveal delay={80} className="b b-cal">
            <div className="b-head">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 9h18M8 3v4M16 3v4"/></svg>
              Vista general de citas
            </div>
            <div className="b-title">Planifica con un vistazo.</div>
            <div className="b-body">Programa el contenido en todas tus citas de manera eficiente.</div>
            <div className="b-viz">
              <div className="cal-wk" style={{ fontFamily: 'var(--font-mono, "JetBrains Mono", monospace)' }}>
                <span>L</span><span>M</span><span>M</span><span>J</span><span>V</span><span>S</span><span>D</span>
              </div>
              <div className="cal-grid">
                {Array.from({ length: 35 }).map((_, i) => {
                  const states: Record<number, string> = { 4: 'f', 5: 'f', 11: 'f', 12: 'now', 18: 'f', 19: 'f', 25: 'f', 26: 'f' };
                  return <div key={i} className={`cell ${states[i] === 'now' ? 'is-now' : states[i] === 'f' ? 'is-filled' : ''}`} />;
                })}
              </div>
              <div className="cal-event">
                <span className="ev-dot" />
                <div className="ev-info">
                  <div className="ev-time" style={{ fontFamily: 'var(--font-mono, "JetBrains Mono", monospace)' }}>11:15 · Hoy</div>
                  <div className="ev-name">Camila Soto · Primera visita</div>
                </div>
                <span className="ev-pill">Hoy</span>
              </div>
            </div>
          </Reveal>

          {/* 3. Comunicación — wide */}
          <Reveal delay={120} className="b b-chat">
            <div className="b-head">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a8 8 0 0 1-11.7 7.1L4 20l1-4.4A8 8 0 1 1 21 12z"/></svg>
              Comunicación con pacientes
            </div>
            <div className="b-title">Una bandeja, <span className="serif-italic">todos los canales</span>.</div>
            <div className="b-body">Gestiona las conversaciones para una coordinación fluida con tus pacientes.</div>
            <div className="b-viz">
              <div className="chat-channels">
                {([['WhatsApp', '#25D366'], ['Instagram', '#E1306C'], ['Messenger', '#0084FF'], ['Email', '#94A3B8']] as [string, string][]).map(([n, c]) => (
                  <span key={n} className="chan-pill">
                    <i style={{ background: c, boxShadow: `0 0 12px ${c}80` }} />
                    {n}
                  </span>
                ))}
              </div>
              <div className="chat-thread">
                <div className="msg msg-in">
                  <span className="msg-ava">CS</span>
                  <div className="msg-bubble">Hola doctora, ¿puedo cambiar mi hora a las 16:00?</div>
                </div>
                <div className="msg msg-out">
                  <div className="msg-bubble">Sí, te confirmo el cambio. ¡Nos vemos!</div>
                </div>
                <div className="msg-typing"><span /><span /><span /></div>
              </div>
            </div>
          </Reveal>

          {/* 4. Colaboración */}
          <Reveal delay={160} className="b b-team">
            <div className="b-head">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/></svg>
              Colaboración de equipo
            </div>
            <div className="b-title">Tu equipo, sincronizado.</div>
            <div className="b-body">Mejora la comunicación de tu equipo de manera eficiente.</div>
            <div className="b-viz b-team-viz">
              <div className="team-stack-lg">
                {([['AM', '#FB923C'], ['RS', '#54C5C5'], ['JR', '#A7F3D0'], ['LP', '#93C5FD'], ['+8', null]] as [string, string | null][]).map(([a, c], i) => (
                  <span key={i} className={`tav-lg ${!c ? 'tav-more' : ''}`} style={{ '--i': i, background: c ?? undefined } as React.CSSProperties}>{a}</span>
                ))}
              </div>
              <div className="team-status">
                <span className="now-pulse" />
                <div>
                  <div className="ts-h">11 profesionales activos</div>
                  <div className="ts-s" style={{ fontFamily: 'var(--font-mono, "JetBrains Mono", monospace)' }}>Última actividad · ahora</div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* 5. Paneles */}
          <Reveal delay={200} className="b b-panels">
            <div className="b-head">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3l9 5-9 5-9-5 9-5z"/><path d="M3 13l9 5 9-5M3 18l9 5 9-5"/></svg>
              Paneles personalizables
            </div>
            <div className="b-title">Tu espacio a tu medida.</div>
            <div className="b-body">Adapta tu trabajo para destacar lo que más importa.</div>
            <div className="b-viz b-panels-viz">
              <span className="widget w-1">
                <span className="w-bar" style={{ height: '60%' }} />
                <span className="w-bar" style={{ height: '85%' }} />
                <span className="w-bar" style={{ height: '40%' }} />
                <span className="w-bar" style={{ height: '70%' }} />
              </span>
              <span className="widget w-2"><span className="w-circle" /></span>
              <span className="widget w-3">
                <span className="w-line" />
                <span className="w-line w-line-2" />
                <span className="w-line w-line-3" />
              </span>
              <span className="widget w-4">
                <span className="w-num">98</span>
                <span className="w-pct">%</span>
              </span>
              <span className="widget-cursor" />
            </div>
          </Reveal>

          {/* 6. Seguridad — full width horizontal */}
          <Reveal delay={240} className="b b-security">
            <div className="b-sec-wide">
              {/* Left: header + body */}
              <div className="b-sec-left">
                <div className="b-head">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3l8 3v6c0 5-3.5 8.5-8 9-4.5-.5-8-4-8-9V6l8-3z"/><path d="M9 12l2 2 4-4"/></svg>
                  Seguridad avanzada
                </div>
                <div className="b-title">Cifrado de <span className="serif-italic">extremo a extremo</span>.</div>
                <div className="b-body" style={{ maxWidth: 280 }}>Cumplimiento con regulaciones médicas y protección total de datos de tus pacientes.</div>
              </div>
              {/* Center: shield visual */}
              <div className="b-sec-shield-col">
                <div className="sec-shield sec-shield-lg">
                  <svg viewBox="0 0 100 100" fill="none">
                    <path d="M50 8L82 20v28c0 20-14 34-32 38-18-4-32-18-32-38V20L50 8z" stroke="#54C5C5" strokeWidth="1.5" fill="rgba(84,197,197,0.06)" />
                    <path d="M38 50l10 10 18-18" stroke="#54C5C5" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span className="sec-ring" />
                  <span className="sec-ring sec-ring-2" />
                </div>
              </div>
              {/* Right: checks grid */}
              <div className="b-sec-checks-grid">
                {[
                  { label: 'AES-256 end-to-end', desc: 'Cifrado militar en todos los datos' },
                  { label: 'Ley 19.628 chilena', desc: 'Cumplimiento normativo nacional' },
                  { label: 'Backups diarios', desc: 'Recuperación garantizada 24/7' },
                  { label: 'Auditoría completa', desc: 'Log de todas las acciones del sistema' },
                ].map((item) => (
                  <div key={item.label} className="sec-check-card">
                    <span className="sec-check-icon"><CheckIcon /></span>
                    <div>
                      <div className="sec-check-label">{item.label}</div>
                      <div className="sec-check-desc">{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

        </div>
      </div>
    </section>
  );
}
