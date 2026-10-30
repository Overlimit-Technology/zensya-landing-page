// Mini-demos animadas del explorador de funcionalidades (página Nosotros).
// Cada demo muestra en pequeño cómo se usa la funcionalidad. Se reinician al cambiar de funcionalidad (key)
// y avanzan en pasos con useStep; con "reducir movimiento" se muestran directamente terminadas.
import { useEffect, useState } from 'react';
import * as I from 'lucide-react';

const reduce = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
const clp = (n) => `$${Math.round(Math.abs(n)).toLocaleString('es-CL')}`;

export function useStep(total, ms = 900, hold = 2800) {
  const [s, setS] = useState(() => (reduce() ? total : 0));
  useEffect(() => {
    if (reduce()) return undefined;
    const t = setTimeout(() => setS((v) => (v >= total ? 0 : v + 1)), s >= total ? hold : s === 0 ? 700 : ms);
    return () => clearTimeout(t);
  }, [s, total, ms, hold]);
  return s;
}

function useCount(to, on, dur = 900) {
  const [v, setV] = useState(reduce() ? to : 0);
  useEffect(() => {
    if (!on) { setV(0); return undefined; }
    if (reduce()) { setV(to); return undefined; }
    let raf; const t0 = performance.now();
    const tick = (t) => { const k = Math.min(1, (t - t0) / dur); setV(to * (1 - (1 - k) ** 3)); if (k < 1) raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [to, on, dur]);
  return v;
}

function Typer({ text, speed = 38, className }) {
  const [n, setN] = useState(reduce() ? text.length : 0);
  useEffect(() => {
    if (reduce()) return undefined;
    setN(0);
    const id = setInterval(() => setN((v) => { if (v >= text.length) { clearInterval(id); return v; } return v + 1; }), speed);
    return () => clearInterval(id);
  }, [text, speed]);
  return <span className={className}>{text.slice(0, n)}{n < text.length && <span className="nd-caret" />}</span>;
}

const Ico = ({ n, s = 16 }) => { const C = I[n] || I.Circle; return <C size={s} strokeWidth={2} aria-hidden="true" />; };
const Head = ({ icon, title, right }) => (
  <div className="nd-head"><span className="nd-head-ico"><Ico n={icon} s={15} /></span><span className="nd-head-t">{title}</span>{right}</div>
);
const Ok = ({ children, show = true }) => (
  <div className={`nd-ok${show ? ' is-on' : ''}`}><I.CheckCircle2 size={16} aria-hidden="true" />{children}</div>
);

// ---------------- Pacientes ----------------
function Reserva() {
  const s = useStep(4, 1100);
  const horas = ['09:00', '10:30', '12:00', '16:00'];
  const dias = [['Lun', 13], ['Mar', 14], ['Mié', 15], ['Jue', 16], ['Vie', 17]];
  return (
    <div className="nd nd-reserva">
      <Head icon="CalendarCheck" title="Reserva tu hora · Clínica Zensya" />
      <p className="nd-label">Profesional</p>
      <div className="nd-row">
        {[['CR', 'Dra. Camila Rojas', 'Odontología'], ['AS', 'Dr. Andrés Soto', 'Medicina general']].map(([ini, n, e], i) => (
          <div key={n} className={`nd-pro${s >= 1 && i === 0 ? ' is-on' : ''}`}><span className="nd-av">{ini}</span><span><b>{n}</b><small>{e}</small></span></div>
        ))}
      </div>
      <p className="nd-label">Día</p>
      <div className="nd-row">{dias.map(([d, n], i) => <span key={d} className={`nd-chip${s >= 2 && i === 2 ? ' is-on' : ''}`}><small>{d}</small>{n}</span>)}</div>
      <p className="nd-label">Hora</p>
      <div className="nd-row">{horas.map((h, i) => <span key={h} className={`nd-chip${s >= 3 && i === 1 ? ' is-on' : ''}${i === 2 ? ' is-off' : ''}`}>{h}</span>)}</div>
      <Ok show={s >= 4}>Cita agendada: miércoles 15, 10:30 con la Dra. Rojas</Ok>
    </div>
  );
}

function Chat({ d }) {
  const s = useStep(d.msgs.length, 1500);
  const next = d.msgs[s];
  return (
    <div className={`nd nd-chat${d.ia ? ' is-ia' : ''}`}>
      <div className="nd-chat-top">
        <span className="nd-av">{d.ia ? <I.Sparkles size={15} /> : d.contacto.split(' ').map((w) => w[0]).slice(0, 2).join('')}</span>
        <span><b>{d.contacto}</b><small>{d.canal}</small></span>
      </div>
      <div className="nd-chat-body">
        {d.msgs.slice(0, s).map(([lado, txt], i) => <div key={i} className={`nd-msg is-${lado}`}>{txt}</div>)}
        {next && <div className={`nd-msg is-${next[0]} nd-typing`}><i /><i /><i /></div>}
      </div>
      <Ok show={s >= d.msgs.length}>{d.estado}</Ok>
    </div>
  );
}

function Ficha() {
  const s = useStep(4, 900);
  return (
    <div className="nd nd-ficha">
      <div className="nd-ficha-top">
        <span className="nd-av is-lg">ML</span>
        <span><b>María López</b><small>54 años · RUT 12.345.678-9 · Fonasa</small></span>
        <span className="nd-pill">Ficha activa</span>
      </div>
      <div className="nd-tabs"><span className="is-on">Resumen</span><span>Evoluciones</span><span>Exámenes</span><span>Documentos</span></div>
      <div className={`nd-field${s >= 1 ? ' is-on' : ''}`}><small>Alergias</small><span className="nd-tag is-red">Penicilina</span><span className="nd-tag">Látex</span></div>
      <div className={`nd-field${s >= 2 ? ' is-on' : ''}`}><small>Diagnósticos</small><b>Hipertensión arterial · Dislipidemia</b></div>
      <div className={`nd-field${s >= 3 ? ' is-on' : ''}`}><small>Última evolución · 02 oct</small><span>Control PA 128/82. Mantiene tratamiento. Se solicita perfil lipídico.</span></div>
      <div className={`nd-field${s >= 4 ? ' is-on' : ''}`}><small>Adjuntos</small><span className="nd-file"><I.FileText size={14} />perfil-lipidico.pdf</span><span className="nd-file"><I.Image size={14} />ecg-agosto.jpg</span></div>
    </div>
  );
}

function Firma({ d }) {
  const s = useStep(2, 1600, 3200);
  return (
    <div className="nd nd-firma">
      <div className="nd-paper">
        <div className="nd-paper-head"><img src="/framer-assets/zensya-mark.png" alt="" /><span><b>{d.doc}</b><small>{d.sub}</small></span></div>
        {Array.from({ length: d.lineas }, (_, i) => <span key={i} className="nd-skel" style={{ width: `${92 - i * 9}%` }} />)}
        <div className="nd-sign">
          <svg viewBox="0 0 220 60" className={s >= 1 ? 'is-on' : ''} aria-hidden="true">
            <path d="M8 42c14-22 22-30 28-26s-10 30-2 30 18-34 26-32-6 30 2 28 12-18 18-20 4 14 12 14 14-12 22-12 10 8 18 6 22-10 40-8" />
          </svg>
          <small>{d.quien}</small>
        </div>
        {d.qr && <span className={`nd-qr${s >= 2 ? ' is-on' : ''}`}><I.QrCode size={44} strokeWidth={1.4} /></span>}
        <span className={`nd-stamp${s >= 2 ? ' is-on' : ''}`}><I.CheckCheck size={14} />Firmado · 15/10 10:52</span>
      </div>
    </div>
  );
}

function Buscar({ d }) {
  const L = d.query.length;
  const s = useStep(L + 3, 260, 3000);
  const q = d.query.slice(0, Math.min(s, L));
  return (
    <div className="nd nd-buscar">
      <Head icon="Pill" title="Nueva receta · María López" />
      <div className="nd-input"><I.Search size={16} />{q || <span className="nd-ph">{d.placeholder}</span>}{s < L && <span className="nd-caret" />}</div>
      <div className={`nd-results${s > L ? ' is-on' : ''}`}>
        {d.resultados.map((r, i) => <div key={r} className={`nd-result${s >= L + 2 && i === 0 ? ' is-on' : ''}`}><I.Pill size={14} />{r}</div>)}
      </div>
      <div className={`nd-rx${s >= L + 3 ? ' is-on' : ''}`}><b>Rp. {d.detalle[0]}</b><span>{d.detalle[1]}</span></div>
    </div>
  );
}

function Plantilla() {
  const s = useStep(4, 900);
  const v = [['{paciente}', 'María López'], ['{rut}', '12.345.678-9'], ['{fecha}', '15 de octubre'], ['{profesional}', 'Dr. Andrés Soto']];
  const V = (i) => <span className={`nd-var${s > i ? ' is-on' : ''}`}>{s > i ? v[i][1] : v[i][0]}</span>;
  return (
    <div className="nd nd-plantilla">
      <div className="nd-paper">
        <div className="nd-paper-head"><img src="/framer-assets/zensya-mark.png" alt="" /><span><b>Certificado de atención</b><small>Clínica Zensya · Av. Providencia 1234</small></span></div>
        <p className="nd-doc-text">Certifico que {V(0)}, RUT {V(1)}, fue atendida el {V(2)} por {V(3)} en nuestras dependencias.</p>
        <span className="nd-skel" style={{ width: '70%' }} /><span className="nd-skel" style={{ width: '50%' }} />
      </div>
    </div>
  );
}

function Video() {
  const [t, setT] = useState(0);
  useEffect(() => { if (reduce()) return undefined; const id = setInterval(() => setT((v) => v + 1), 1000); return () => clearInterval(id); }, []);
  const mm = String(Math.floor((t + 312) / 60)).padStart(2, '0'); const ss = String((t + 312) % 60).padStart(2, '0');
  return (
    <div className="nd nd-video">
      <div className="nd-cam is-main">
        <span className="nd-av is-xl">PR</span><span className="nd-cam-name">Pedro Rivas</span>
        <span className="nd-live"><i />En línea · {mm}:{ss}</span>
        <span className="nd-wave">{Array.from({ length: 5 }, (_, i) => <i key={i} style={{ animationDelay: `${i * 0.12}s` }} />)}</span>
        <div className="nd-cam is-mini"><span className="nd-av">CV</span><small>Dra. Vidal</small></div>
      </div>
      <div className="nd-cam-bar"><span><I.Mic size={16} /></span><span><I.Video size={16} /></span><span className="is-red"><I.PhoneOff size={16} /></span><span className="nd-cam-note"><I.ClipboardList size={14} />Ficha abierta</span></div>
    </div>
  );
}

function Cara() {
  const zonas = [['Frente', '20 U', 100, 52], ['Entrecejo', '15 U', 100, 78], ['Patas de gallo', '12 U', 150, 98], ['Labios', '1 ml', 100, 168]];
  const s = useStep(zonas.length + 1, 900);
  return (
    <div className="nd nd-cara">
      <svg viewBox="0 0 200 230" className="nd-face" aria-hidden="true">
        <ellipse cx="100" cy="112" rx="70" ry="94" /><path d="M58 92q14-8 28 0M114 92q14-8 28 0" /><ellipse cx="72" cy="104" rx="10" ry="5" /><ellipse cx="128" cy="104" rx="10" ry="5" />
        <path d="M100 108v28q-8 6 0 8" /><path d="M80 166q20 12 40 0q-20-6-40 0" />
        {zonas.map(([n, , x, y], i) => (
          <g key={n} className={`nd-dot${s > i ? ' is-on' : ''}`}><circle cx={x} cy={y} r="11" className="nd-dot-halo" /><circle cx={x} cy={y} r="5" /></g>
        ))}
      </svg>
      <div className="nd-cara-list">
        <Head icon="Smile" title="Plan · Armonización facial" />
        {zonas.map(([n, u], i) => <div key={n} className={`nd-li${s > i ? ' is-on' : ''}`}><span>{n}</span><b>{u}</b></div>)}
        <div className={`nd-total${s > zonas.length ? ' is-on' : ''}`}><span>Presupuesto</span><b>$420.000</b></div>
      </div>
    </div>
  );
}

// Odontograma: las piezas se marcan una a una y la lista de hallazgos se completa
const PIEZAS = [[18, 17, 16, 15, 14, 13, 12, 11, 21, 22, 23, 24, 25, 26, 27, 28], [48, 47, 46, 45, 44, 43, 42, 41, 31, 32, 33, 34, 35, 36, 37, 38]];
const HALLAZGOS = [[16, 'caries', 'Pieza 16 · caries oclusal'], [26, 'obtu', 'Pieza 26 · obturación'], [11, 'corona', 'Pieza 11 · corona indicada'], [38, 'ext', 'Pieza 38 · extracción']];
function Dientes() {
  const s = useStep(HALLAZGOS.length, 900);
  const marca = (n) => { const i = HALLAZGOS.findIndex((h) => h[0] === n); return i >= 0 && s > i ? HALLAZGOS[i][1] : ''; };
  return (
    <div className="nd nd-dientes">
      <Head icon="SmilePlus" title="Odontograma · Juan Silva" right={<span className="nd-pill">{Math.min(s, HALLAZGOS.length)} hallazgos</span>} />
      <div className="nd-arcada">
        {PIEZAS.map((fila, r) => (
          <div key={r} className="nd-arcada-fila">
            {fila.map((n) => <span key={n} className={`nd-pieza${marca(n) ? ` is-${marca(n)}` : ''}`}><small>{n}</small></span>)}
          </div>
        ))}
      </div>
      {HALLAZGOS.map(([n, tipo, txt], i) => <div key={n} className={`nd-li${s > i ? ' is-on' : ''}`}><span><i className={`nd-sw is-${tipo}`} />{txt}</span></div>)}
    </div>
  );
}

function Semana() {
  const s = useStep(3, 1300);
  const dias = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie'];
  const citas = [
    { n: 'C. Muñoz', d: 0, h: 0, c: 'a' }, { n: 'P. Rivas', d: 1, h: 1, c: 'b', mv: true }, { n: 'J. Silva', d: 3, h: 0, c: 'c' },
    { n: 'A. Torres', d: 2, h: 3, c: 'a' }, { n: 'M. López', d: 4, h: 2, c: 'b' },
  ];
  return (
    <div className="nd nd-semana">
      <Head icon="CalendarDays" title="Semana 13 – 17 oct · Dra. Rojas" right={<span className="nd-pill">5 citas</span>} />
      <div className="nd-grid">
        <div className="nd-grid-h" />{dias.map((d) => <div key={d} className="nd-grid-h">{d}</div>)}
        {['09:00', '10:00', '11:00', '12:00'].map((h, r) => [<div key={h} className="nd-grid-t">{h}</div>, ...dias.map((d) => <div key={d + r} className="nd-grid-c" />)])}
        {citas.map((c) => {
          const moved = c.mv && s >= 1; const d = moved ? 2 : c.d; const h = moved ? 1 : c.h;
          return <span key={c.n} className={`nd-cita is-${c.c}${moved ? ' is-moved' : ''}`} style={{ gridColumn: d + 2, gridRow: h + 2 }}>{c.n}</span>;
        })}
        {s >= 2 && <span className="nd-cita is-new" style={{ gridColumn: 6, gridRow: 4 }}>+ R. Díaz</span>}
      </div>
      <Ok show={s >= 3}>Reagendado sin choques · paciente notificado</Ok>
    </div>
  );
}

// ---------------- Datos y finanzas ----------------
function Barras({ d }) {
  const s = useStep(2, 1100, 3200);
  return (
    <div className="nd nd-barras">
      <Head icon={d.icon || 'BarChart3'} title={d.titulo} />
      {d.filas.map(([n, v, bajo]) => (
        <div key={n} className={`nd-bar-row${bajo ? ' is-low' : ''}`}>
          <span>{n}</span>
          <span className="nd-bar"><i style={{ width: s >= 1 ? `${v}%` : '0%' }} /></span>
          <b>{v}{d.unidad}</b>
        </div>
      ))}
      {d.alerta && <div className={`nd-warn${s >= 2 ? ' is-on' : ''}`}><I.AlertTriangle size={15} />{d.alerta}</div>}
    </div>
  );
}

function Dona({ d }) {
  const s = useStep(1, 1000, 3800);
  const C = 2 * Math.PI * 40; let acc = 0;
  return (
    <div className="nd nd-dona">
      <svg viewBox="0 0 120 120" aria-hidden="true">
        <circle cx="60" cy="60" r="40" className="nd-dona-bg" />
        {d.filas.map(([n, v], i) => {
          const len = (v / 100) * C; const off = -acc; acc += len;
          return <circle key={n} cx="60" cy="60" r="40" className={`nd-seg is-${i}`} strokeDasharray={`${s >= 1 ? len - 2 : 0} ${C}`} strokeDashoffset={off} />;
        })}
        <text x="60" y="57" textAnchor="middle" className="nd-dona-t">$8,4 M</text><text x="60" y="72" textAnchor="middle" className="nd-dona-s">total</text>
      </svg>
      <div className="nd-legend">
        <Head icon="PieChart" title={d.titulo} />
        {d.filas.map(([n, v], i) => <div key={n} className="nd-li is-on"><span><i className={`nd-sw is-${i}`} />{n}</span><b>{v}%</b></div>)}
      </div>
    </div>
  );
}

function Montos({ d }) {
  const s = useStep(d.filas.length + 1, 800, 3200);
  const tot = d.filas.reduce((a, f) => a + f[2], 0);
  const v = useCount(tot, s > d.filas.length);
  return (
    <div className="nd nd-montos">
      <Head icon={d.icon || 'Receipt'} title={d.titulo} />
      {d.filas.map(([n, sub, m], i) => (
        <div key={n} className={`nd-li is-row${s > i ? ' is-on' : ''}`}><span><b>{n}</b><small>{sub}</small></span><b className={m < 0 ? 'is-neg' : ''}>{m < 0 ? '−' : ''}{clp(m)}</b></div>
      ))}
      <div className={`nd-total${s > d.filas.length ? ' is-on' : ''}`}><span>{d.total}</span><b>{clp(v)}</b></div>
    </div>
  );
}

function Pasos({ d }) {
  const s = useStep(d.pasos.length, 1100);
  return (
    <div className="nd nd-pasos">
      <Head icon={d.icon || 'ListChecks'} title={d.titulo} />
      <div className="nd-steps">
        {d.pasos.map((p, i) => (
          <div key={p} className={`nd-step${s > i ? ' is-done' : ''}${s === i ? ' is-now' : ''}`}>
            <span className="nd-step-dot">{s > i ? <I.Check size={13} strokeWidth={3} /> : i + 1}</span><span>{p}</span>
          </div>
        ))}
        <span className="nd-steps-line"><i style={{ height: `${(Math.min(s, d.pasos.length - 1) / (d.pasos.length - 1)) * 100}%` }} /></span>
      </div>
    </div>
  );
}

function Linea({ d }) {
  const s = useStep(d.items.length, 900);
  return (
    <div className="nd nd-linea">
      {d.items.map(([tag, txt, t], i) => (
        <div key={i} className={`nd-tl${s > i ? ' is-on' : ''}`}><span className="nd-tl-dot" /><span className="nd-tl-tag">{tag}</span><span className="nd-tl-txt">{txt}</span><small>{t}</small></div>
      ))}
    </div>
  );
}

function Tabla({ d }) {
  const s = useStep(d.filas.length + 1, 650, 3000);
  return (
    <div className="nd nd-tabla">
      <div className="nd-tr is-h">{d.cols.map((c) => <span key={c}>{c}</span>)}<span /></div>
      {d.filas.map((f, i) => (
        <div key={i} className="nd-tr">{f.map((c, j) => <span key={j}>{c}</span>)}<span className={`nd-chk${s > i ? ' is-on' : ''}`}><I.Check size={13} strokeWidth={3} /></span></div>
      ))}
      <Ok show={s > d.filas.length}>{d.fin}</Ok>
    </div>
  );
}

function Flujo({ d }) {
  const s = useStep(d.nodos.length, 1000);
  return (
    <div className="nd nd-flujo">
      {d.nodos.map(([ic, txt], i) => (
        <div key={txt} className="nd-node-wrap">
          <div className={`nd-node${s > i ? ' is-on' : ''}`}><span className="nd-node-ico"><Ico n={ic} /></span><span><small>{d.labels?.[i] || (i === 0 ? 'Cuando' : i === 1 ? 'Esperar' : 'Entonces')}</small><b>{txt}</b></span>{s > i && <I.Check className="nd-node-ok" size={16} />}</div>
          {i < d.nodos.length - 1 && <span className={`nd-link${s > i ? ' is-on' : ''}`}><i /></span>}
        </div>
      ))}
    </div>
  );
}

function Grafico({ d, titulo }) {
  const s = useStep(1, 900, 3800);
  const max = Math.max(...d.valores);
  return (
    <div className="nd nd-grafico">
      <Head icon="BarChart3" title={titulo || d.titulo} right={<span className="nd-up"><I.TrendingUp size={13} />+18%</span>} />
      <div className="nd-cols">
        {d.valores.map((v, i) => (
          <div key={i} className={`nd-col${v === max ? ' is-max' : ''}`}>
            <span className="nd-col-v">{s >= 1 ? v : ''}</span>
            <span className="nd-col-bar" style={{ height: s >= 1 ? `${(v / max) * 100}%` : '4%', transitionDelay: `${i * 0.07}s` }} />
            <small>{d.etiquetas[i]}</small>
          </div>
        ))}
      </div>
    </div>
  );
}

function Curva({ d }) {
  const s = useStep(1, 900, 4200);
  const max = Math.max(...d.valores); const W = 300; const H = 120;
  const pts = d.valores.map((v, i) => [(i / (d.valores.length - 1)) * W, H - (v / max) * (H - 14) - 4]);
  const line = pts.map((p) => p.join(',')).join(' ');
  const v = useCount(44.2, s >= 1, 1400);
  return (
    <div className="nd nd-curva">
      <Head icon="LineChart" title={d.titulo} right={<b className="nd-big">${v.toFixed(1).replace('.', ',')} M</b>} />
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className={s >= 1 ? 'is-on' : ''} aria-hidden="true">
        <defs><linearGradient id="ndArea" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#50c9d5" stopOpacity=".35" /><stop offset="1" stopColor="#50c9d5" stopOpacity="0" /></linearGradient></defs>
        <polygon points={`0,${H} ${line} ${W},${H}`} className="nd-area" />
        <polyline points={line} className="nd-path" pathLength="1" />
      </svg>
      <div className="nd-row is-between"><span className="nd-mini"><i className="is-in" />Ingresos $61,3 M</span><span className="nd-mini"><i className="is-out" />Egresos $17,1 M</span></div>
    </div>
  );
}

function Documento({ d }) {
  const s = useStep(2, 1300, 3400);
  const tot = d.lineas.reduce((a, l) => a + l[1], 0);
  return (
    <div className="nd nd-documento">
      <div className="nd-paper">
        <div className="nd-paper-head"><img src="/framer-assets/zensya-mark.png" alt="" /><span><b>{d.tipo}</b><small>{d.folio} · {d.cliente}</small></span></div>
        {d.lineas.map(([n, m]) => <div key={n} className="nd-li is-on"><span>{n}</span><b>{clp(m)}</b></div>)}
        <div className="nd-total is-on"><span>Total</span><b>{clp(tot)}</b></div>
      </div>
      <div className={`nd-emit${s >= 1 ? ' is-on' : ''}${s >= 2 ? ' is-done' : ''}`}>
        {s >= 2 ? <><I.CheckCircle2 size={16} />Emitida y enviada por correo</> : <><span className="nd-spin" />Emitiendo en el SII…</>}
      </div>
    </div>
  );
}

// ---------------- Fidelización y CRM ----------------
function Kpis({ d }) {
  const s = useStep(1, 900, 4000);
  return (
    <div className="nd nd-kpis">
      {d.kpis.map(([n, v], i) => (
        <div key={n} className="nd-kpi">
          <svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="32" className="nd-dona-bg" />
            <circle cx="40" cy="40" r="32" className={`nd-gauge${v < 70 ? ' is-warn' : ''}`} strokeDasharray={`${s >= 1 ? (v / 100) * 201 : 0} 201`} style={{ transitionDelay: `${i * 0.15}s` }} /></svg>
          <b>{v}%</b><small>{n}</small>
        </div>
      ))}
      <div className={`nd-warn${s >= 1 ? ' is-on' : ''}`}><I.Info size={15} />Meta mensual bajo lo esperado: faltan 38 citas</div>
    </div>
  );
}

function Correo() {
  const s = useStep(2, 1500, 3400);
  const a = useCount(1240, s >= 2); const b = useCount(58, s >= 2); const c = useCount(37, s >= 2);
  return (
    <div className="nd nd-correo">
      <div className="nd-mail">
        <div className="nd-mail-h"><small>Para: Pacientes con control pendiente (412)</small><b>María, es hora de tu control anual 🦷</b></div>
        <div className="nd-mail-img"><I.CalendarHeart size={30} /></div>
        <span className="nd-skel" style={{ width: '90%' }} /><span className="nd-skel" style={{ width: '70%' }} />
        <span className="nd-mail-btn">Agendar mi control</span>
        <div className={`nd-progress${s >= 1 ? ' is-on' : ''}`}><i /></div>
      </div>
      <div className={`nd-stats${s >= 2 ? ' is-on' : ''}`}>
        <span><b>{Math.round(a).toLocaleString('es-CL')}</b><small>enviados</small></span>
        <span><b>{Math.round(b)}%</b><small>aperturas</small></span>
        <span><b>{Math.round(c)}</b><small>citas</small></span>
      </div>
    </div>
  );
}

function Estrellas() {
  const s = useStep(6, 380, 3400);
  return (
    <div className="nd nd-estrellas">
      <div className="nd-survey">
        <small>Encuesta · Clínica Zensya</small>
        <b>¿Cómo fue tu atención con la Dra. Rojas?</b>
        <div className="nd-stars">{[0, 1, 2, 3, 4].map((i) => <I.Star key={i} size={30} className={s > i ? 'is-on' : ''} />)}</div>
        <div className={`nd-comment${s >= 6 ? ' is-on' : ''}`}>{s >= 6 && <Typer text="Muy amable y puntual. ¡La recomiendo!" speed={30} />}</div>
      </div>
      <div className="nd-nps"><span><b>4,8</b><small>promedio</small></span><span><b>96%</b><small>recomienda</small></span><span><b>312</b><small>respuestas</small></span></div>
    </div>
  );
}

function Kanban() {
  const s = useStep(3, 1300);
  const cols = ['Interesado', 'Presupuesto', 'Agendado', 'Paciente'];
  const fijos = [['Ana Pérez', 'Ortodoncia', 0], ['Luis Mora', 'Implante', 1], ['Rosa Vega', 'Limpieza', 3]];
  return (
    <div className="nd nd-kanban">
      {cols.map((c, ci) => (
        <div key={c} className="nd-kcol">
          <small>{c}</small>
          {fijos.filter((f) => f[2] === ci).map(([n, t]) => <div key={n} className="nd-kcard"><b>{n}</b><span>{t}</span></div>)}
          {s === ci && <div key={`p${s}`} className="nd-kcard is-hot"><b>Pedro Rivas</b><span>Estética</span><span>$180.000</span></div>}
        </div>
      ))}
    </div>
  );
}

function Segmento({ d }) {
  const s = useStep(d.filtros.length, 1100, 3200);
  const tot = s === 0 ? 1820 : d.pasos[s - 1];
  const v = useCount(tot, true, 700);
  return (
    <div className="nd nd-segmento">
      <Head icon="Filter" title="Nuevo segmento" />
      <div className="nd-row">{d.filtros.map((f, i) => <span key={f} className={`nd-chip is-filter${s > i ? ' is-on' : ''}`}><I.Plus size={13} />{f}</span>)}</div>
      <div className="nd-seg-count"><b>{Math.round(v).toLocaleString('es-CL')}</b><small>pacientes en el segmento</small></div>
      <div className="nd-seg-dots">{Array.from({ length: 40 }, (_, i) => <i key={i} className={i < Math.ceil((tot / 1820) * 40) ? 'is-on' : ''} />)}</div>
      <Ok show={s >= d.filtros.length}>Segmento listo para campañas y recordatorios</Ok>
    </div>
  );
}

function Tareas({ d }) {
  const s = useStep(d.items.length, 900);
  return (
    <div className="nd nd-tareas">
      <Head icon={d.icon || 'BellRing'} title={d.titulo || 'Tus pendientes de hoy'} right={<span className="nd-pill">{d.items.length - Math.min(s, d.items.length)} pendientes</span>} />
      {d.items.map((t, i) => (
        <div key={t} className={`nd-task${s > i ? ' is-done' : ''}`}><span className="nd-box">{s > i && <I.Check size={12} strokeWidth={3} />}</span>{t}</div>
      ))}
    </div>
  );
}

// ---------------- IA ----------------
function Alertas({ d }) {
  const s = useStep(d.items.length, 900);
  return (
    <div className="nd nd-alertas">
      <Head icon={d.icon || 'ShieldCheck'} title={d.titulo || 'Contralor IA · revisión de hoy'} right={d.ia === false ? null : <span className="nd-ia-tag"><I.Sparkles size={12} />IA</span>} />
      {d.items.map(([nivel, txt, quien], i) => (
        <div key={txt} className={`nd-alert is-${nivel}${s > i ? ' is-on' : ''}`}>
          {nivel === 'ok' ? <I.CheckCircle2 size={16} /> : <I.AlertCircle size={16} />}<span>{txt}</span><small>{quien}</small>
        </div>
      ))}
    </div>
  );
}

function Voz({ d }) {
  const s = useStep(d.campos.length + 1, 1500, 3000);
  return (
    <div className="nd nd-voz">
      <div className={`nd-rec${s === 0 ? ' is-on' : ''}`}>
        <span className="nd-mic"><I.Mic size={18} /></span>
        <span className="nd-bars">{Array.from({ length: 24 }, (_, i) => <i key={i} style={{ animationDelay: `${(i % 6) * 0.1}s` }} />)}</span>
        <small>{s === 0 ? 'Escuchando la consulta…' : 'Transcrito ✓'}</small>
      </div>
      <div className="nd-note">
        {d.campos.map(([k, v], i) => (
          <div key={k} className={`nd-note-f${s > i ? ' is-on' : ''}`}><small>{k}</small>{s === i + 1 ? <Typer text={v} speed={18} /> : s > i + 1 ? <span>{v}</span> : <span className="nd-skel" />}</div>
        ))}
      </div>
    </div>
  );
}

function Pregunta({ d }) {
  const s = useStep(3, 1900, 3800);
  return (
    <div className="nd nd-pregunta">
      <div className="nd-ask"><I.Sparkles size={16} />{s === 0 ? <Typer text={d.pregunta} speed={35} /> : <span>{d.pregunta}</span>}<span className="nd-send"><I.Send size={14} /></span></div>
      {s >= 1 && <div className="nd-answer">
        <Grafico d={{ ...d, titulo: 'Facturación por sede (M$)' }} />
      </div>}
      {s >= 2 && <p className="nd-ai-text"><Typer text={d.respuesta} speed={22} /></p>}
    </div>
  );
}

function Resumen({ d }) {
  const s = useStep(d.lineas.length + 1, 800, 3200);
  const ic = { alerta: 'AlertTriangle', dx: 'Stethoscope', ex: 'FlaskConical', tx: 'Pill' };
  return (
    <div className="nd nd-resumen">
      <Head icon="FileSearch" title={d.paciente} right={<span className="nd-ia-tag"><I.Sparkles size={12} />Resumen IA</span>} />
      <div className={`nd-shimmer${s === 0 ? ' is-on' : ''}`}><span /><span /><span /></div>
      {d.lineas.map(([k, txt], i) => (
        <div key={txt} className={`nd-sum is-${k}${s > i ? ' is-on' : ''}`}><Ico n={ic[k]} s={15} />{txt}</div>
      ))}
    </div>
  );
}

const MAPA = {
  reserva: Reserva, chat: Chat, ficha: Ficha, firma: Firma, buscar: Buscar, plantilla: Plantilla, video: Video, cara: Cara, dientes: Dientes, semana: Semana,
  barras: Barras, dona: Dona, montos: Montos, pasos: Pasos, linea: Linea, tabla: Tabla, flujo: Flujo, grafico: Grafico, curva: Curva,
  documento: Documento, kpis: Kpis, correo: Correo, estrellas: Estrellas, kanban: Kanban, segmento: Segmento, tareas: Tareas,
  alertas: Alertas, voz: Voz, pregunta: Pregunta, resumen: Resumen,
};

export default function Demo({ d }) {
  const C = MAPA[d.t];
  return C ? <C d={d} /> : null;
}
