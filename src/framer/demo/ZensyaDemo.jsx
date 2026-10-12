// Demo interactiva del software Zensya (reemplaza el mockup estático de la Home).
// Todo funciona en el navegador con datos de ejemplo: navegación por secciones, búsqueda,
// filtros, fichas de pacientes, agenda semanal, nueva cita, médicos, departamentos, empleados y farmacia.
import { useEffect, useMemo, useRef, useState } from 'react';
import './demo.css';
import * as D from './data';

const TABS = [
  ['resumen', 'Resumen'], ['pacientes', 'Pacientes'], ['citas', 'Citas'], ['medicos', 'Médicos'],
  ['departamentos', 'Departamentos'], ['empleados', 'Empleados'], ['farmacia', 'Farmacia'],
];
const DIAS = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
const MESES = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const fmtFecha = (d) => d.toLocaleDateString('es-CL', { day: 'numeric', month: 'short', year: 'numeric' });
const hh = (h, m = 0) => `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const norm = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

// ---------- íconos ----------
const P = {
  search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></>,
  bell: <><path d="M6 8a6 6 0 1 1 12 0c0 7 3 9 3 9H3s3-2 3-9" /><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" /></>,
  down: <path d="m6 9 6 6 6-6" />, left: <path d="m15 18-6-6 6-6" />, right: <path d="m9 18 6-6-6-6" />,
  plus: <><circle cx="12" cy="12" r="9" /><path d="M12 8v8M8 12h8" /></>,
  filter: <><path d="M3 6h18M7 12h10M10 18h4" /></>,
  cal: <><rect x="3" y="4" width="18" height="18" rx="3" /><path d="M16 2v4M8 2v4M3 10h18" /></>,
  users: <><circle cx="9" cy="7" r="4" /><path d="M3 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2M16 3.13a4 4 0 0 1 0 7.75M21 21v-2a4 4 0 0 0-3-3.85" /></>,
  steth: <><path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6 6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3" /><path d="M8 15v1a6 6 0 0 0 6 6 6 6 0 0 0 6-6v-4" /><circle cx="20" cy="10" r="2" /></>,
  money: <><circle cx="12" cy="12" r="9" /><path d="M15 9.5c-.5-1-1.6-1.5-3-1.5-1.7 0-3 .8-3 2s1.3 1.7 3 2 3 .8 3 2-1.3 2-3 2c-1.4 0-2.5-.5-3-1.5M12 6v2m0 8v2" /></>,
  upload: <><path d="M12 15V3m0 0-4 4m4-4 4 4" /><path d="M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4" /></>,
  x: <path d="M18 6 6 18M6 6l12 12" />, video: <><rect x="2" y="6" width="14" height="12" rx="2" /><path d="m22 8-6 4 6 4z" /></>,
  phone: <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />,
  star: <path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8-6.2-3.2L5.8 21 7 14.2 2 9.3l6.9-1z" />,
  pill: <><path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7z" /><path d="m8.5 8.5 7 7" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>, check: <path d="M20 6 9 17l-5-5" />,
  alert: <><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z" /><path d="M12 9v4M12 17h.01" /></>,
  box: <><path d="M21 8 12 3 3 8v8l9 5 9-5z" /><path d="m3 8 9 5 9-5M12 13v8" /></>,
  sort: <path d="M7 4v16m0 0-3-3m3 3 3-3M17 20V4m0 0-3 3m3-3 3 3" />,
  hand: <path d="M18 11V6a2 2 0 0 0-4 0v5M14 10V4a2 2 0 0 0-4 0v6M10 10.5V6a2 2 0 0 0-4 0v8a8 8 0 0 0 16 0v-2a2 2 0 0 0-4 0" />,
};
const I = ({ n, s = 18, ...r }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...r}>{P[n]}</svg>
);

const Badge = ({ estado }) => <span className={`dz-badge is-${norm(estado).replace(/\s+/g, '-')}`}>{estado}</span>;
const Avatar = ({ src, s = 36 }) => <img className="dz-av" src={src} alt="" width={s} height={s} style={{ width: s, height: s }} loading="lazy" />;

function useWidth(ref) {
  const [w, setW] = useState(1200);
  useEffect(() => {
    if (!ref.current) return;
    const ro = new ResizeObserver(([e]) => setW(e.contentRect.width));
    ro.observe(ref.current); return () => ro.disconnect();
  }, [ref]);
  return w;
}

function useClickOutside(ref, cb) {
  useEffect(() => {
    const h = (e) => { if (ref.current && !ref.current.contains(e.target)) cb(); };
    document.addEventListener('pointerdown', h); return () => document.removeEventListener('pointerdown', h);
  }, [ref, cb]);
}

// =====================================================================
export default function ZensyaDemo() {
  const root = useRef(null);
  const w = useWidth(root);
  const narrow = w < 760;
  const [tab, setTab] = useState('resumen');
  const primeraVista = useRef(true); // la vista inicial se muestra sin animación de entrada
  const [citas, setCitas] = useState(D.CITAS);
  const [deps, setDeps] = useState(D.DEPARTAMENTOS);
  const [emps, setEmps] = useState(D.EMPLEADOS);
  const [meds, setMeds] = useState(D.MEDICAMENTOS);
  const [paciente, setPaciente] = useState(null); // ficha abierta
  const [medico, setMedico] = useState(null);
  const [citaSel, setCitaSel] = useState(null);
  const [nueva, setNueva] = useState(null); // preset del formulario de nueva cita
  const [toast, setToast] = useState(null);
  const [semana, setSemana] = useState(0);

  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(null), 2600); return () => clearTimeout(t); }, [toast]);
  const notify = (msg) => setToast({ msg, k: Date.now() });
  const go = (t) => { primeraVista.current = false; setTab(t); setPaciente(null); setMedico(null); setCitaSel(null); };

  const guardarCita = (c) => {
    const p = D.PACIENTES.find((x) => x.id === c.pacienteId); const m = D.MEDICOS.find((x) => x.id === c.medicoId);
    const cita = { id: `n${Date.now()}`, fecha: c.fecha, hora: +c.hora, min: 0, dur: 30, paciente: p.name, pacienteId: p.id, avatar: p.avatar, medico: m.name, esp: m.esp, tipo: c.tipo, motivo: c.motivo || 'Control', estado: 'Confirmada' };
    setCitas((cs) => [...cs, cita]); setNueva(null);
    const diff = Math.round((D.lunesDe(new Date(`${c.fecha}T00:00`)) - D.lunesDe(D.HOY)) / 6048e5);
    setSemana(diff); go('citas'); setCitaSel(cita);
    notify(`Cita agendada: ${p.name.split(' ')[0]} · ${fmtFecha(new Date(`${c.fecha}T00:00`))} ${hh(+c.hora)}`);
  };
  const cambiarEstado = (id, estado) => {
    setCitas((cs) => cs.map((c) => (c.id === id ? { ...c, estado } : c)));
    setCitaSel((c) => (c && c.id === id ? { ...c, estado } : c));
    notify(`Cita ${estado.toLowerCase()}`);
  };

  const ctx = { citas, setCitas, deps, setDeps, emps, setEmps, meds, setMeds, notify, go, narrow, w,
    setPaciente, setMedico, setCitaSel, setNueva, semana, setSemana, cambiarEstado };

  return (
    <div className="dz-wrap">
      <div className="dz-hint"><span className="dz-hint-dot" />Demo interactiva · haz clic y explora el software</div>
      <div className={`fx-demo${narrow ? ' is-narrow' : ''}`} ref={root}>
        <Topbar tab={tab} go={go} ctx={ctx} />
        <div className={`dz-view${!(tab === 'resumen' && primeraVista.current) ? ' dz-con-anim' : ''}`} key={tab}>
          {tab === 'resumen' && <Resumen ctx={ctx} />}
          {tab === 'pacientes' && <Pacientes ctx={ctx} />}
          {tab === 'citas' && <Citas ctx={ctx} />}
          {tab === 'medicos' && <Medicos ctx={ctx} />}
          {tab === 'departamentos' && <Departamentos ctx={ctx} />}
          {tab === 'empleados' && <Empleados ctx={ctx} />}
          {tab === 'farmacia' && <Farmacia ctx={ctx} />}
        </div>

        {paciente && <FichaPaciente p={paciente} ctx={ctx} onClose={() => setPaciente(null)} />}
        {medico && <FichaMedico m={medico} ctx={ctx} onClose={() => setMedico(null)} />}
        {citaSel && <FichaCita c={citaSel} ctx={ctx} onClose={() => setCitaSel(null)} />}
        {nueva && <NuevaCita preset={nueva} onSave={guardarCita} onClose={() => setNueva(null)} />}
        {toast && <div className="dz-toast" key={toast.k}><I n="check" s={16} />{toast.msg}</div>}
      </div>
    </div>
  );
}

// ---------- barra superior ----------
function Topbar({ tab, go, ctx }) {
  const [open, setOpen] = useState(null); // 'search' | 'bell' | 'me'
  const [q, setQ] = useState('');
  const [leidas, setLeidas] = useState(false);
  const box = useRef(null);
  useClickOutside(box, () => setOpen(null));
  const res = useMemo(() => {
    const n = norm(q.trim()); if (!n) return [];
    return [
      ...D.PACIENTES.filter((p) => norm(p.name).includes(n) || p.rut.includes(q)).slice(0, 4).map((p) => ({ k: 'p', o: p })),
      ...D.MEDICOS.filter((m) => norm(m.name + m.esp).includes(n)).slice(0, 3).map((m) => ({ k: 'm', o: m })),
    ];
  }, [q]);
  const tabsRef = useRef(null);
  useEffect(() => { // en móvil, la pestaña activa queda visible
    const nav = tabsRef.current; const el = nav?.querySelector('.is-on'); if (!nav || !el) return;
    if (nav.scrollWidth > nav.clientWidth) nav.scrollTo({ left: el.offsetLeft - (nav.clientWidth - el.offsetWidth) / 2, behavior: 'smooth' });
  }, [tab]);

  return (
    <div className="dz-top" ref={box}>
      <img className="dz-logo" src="/framer-assets/zensya-mark.png" alt="Zensya" />
      <nav className="dz-tabs" ref={tabsRef} role="tablist">
        {TABS.map(([id, label]) => (
          <button key={id} type="button" role="tab" aria-selected={tab === id} className={`dz-tab${tab === id ? ' is-on' : ''}`} onClick={() => go(id)}>{label}</button>
        ))}
      </nav>
      <div className="dz-actions">
        <button type="button" className="dz-ico" aria-label="Buscar" onClick={() => setOpen(open === 'search' ? null : 'search')}><I n="search" s={20} /></button>
        <button type="button" className="dz-ico" aria-label="Notificaciones" onClick={() => { setOpen(open === 'bell' ? null : 'bell'); setLeidas(true); }}>
          <I n="bell" s={20} />{!leidas && <span className="dz-dot">3</span>}
        </button>
        <button type="button" className="dz-me" onClick={() => setOpen(open === 'me' ? null : 'me')}>
          <Avatar src={D.ME.avatar} s={34} />
          <span className="dz-me-txt"><b>{D.ME.name}</b><small>{D.ME.role}</small></span>
          <I n="down" s={16} />
        </button>
      </div>

      {open === 'search' && (
        <div className="dz-pop dz-pop-search">
          <label className="dz-input"><I n="search" s={16} /><input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar paciente, RUT o médico" /></label>
          {q && !res.length && <p className="dz-empty">Sin resultados para “{q}”.</p>}
          {res.map(({ k, o }) => (
            <button key={o.id} type="button" className="dz-res" onClick={() => { setOpen(null); setQ(''); if (k === 'p') { go('pacientes'); ctx.setPaciente(o); } else { go('medicos'); ctx.setMedico(o); } }}>
              <Avatar src={o.avatar} s={32} /><span><b>{o.name}</b><small>{k === 'p' ? `Paciente · ${o.rut}` : `Médico · ${o.esp}`}</small></span>
            </button>
          ))}
          {!q && <p className="dz-empty">Prueba con “Sofía” o “Cardiología”.</p>}
        </div>
      )}
      {open === 'bell' && (
        <div className="dz-pop dz-pop-bell">
          <p className="dz-pop-title">Notificaciones</p>
          {D.NOTIFICACIONES.map((n, i) => (
            <div key={i} className="dz-noti"><span className="dz-noti-dot" /><div><b>{n.t}</b><small>{n.s}</small></div><em>{n.hace}</em></div>
          ))}
        </div>
      )}
      {open === 'me' && (
        <div className="dz-pop dz-pop-me">
          {['Mi perfil', 'Configuración de la clínica', 'Usuarios y permisos', 'Cerrar sesión'].map((t) => (
            <button key={t} type="button" className="dz-menu-item" onClick={() => { setOpen(null); ctx.notify(`${t} · disponible en la versión completa`); }}>{t}</button>
          ))}
        </div>
      )}
    </div>
  );
}

// ---------- RESUMEN ----------
function Resumen({ ctx }) {
  const [per, setPer] = useState('mes');
  const K = D.KPIS[per];
  const hora = new Date().getHours();
  const saludo = hora < 12 ? 'Buenos días' : hora < 20 ? 'Buenas tardes' : 'Buenas noches';
  const cards = [
    ['steth', 'Total de médicos', K.medicos, K.d[0]], ['users', 'Total de pacientes', K.pacientes.toLocaleString('es-CL'), K.d[1]],
    ['cal', 'Total de citas', K.citas.toLocaleString('es-CL'), K.d[2]], ['money', 'Ingresos totales', D.clp(K.ingresos), K.d[3]],
  ];
  const lbl = { semana: 'esta semana', mes: 'este mes', anio: 'este año' }[per];
  const hoyIso = iso(D.HOY);
  const deHoy = ctx.citas.filter((c) => c.fecha === hoyIso && c.estado !== 'Cancelada').sort((a, b) => a.hora - b.hora);

  return (
    <div className="dz-resumen">
      <div className="dz-hero">
        <div>
          <h2 className="dz-hello">Hola {D.ME.name.split(' ')[0]} <span className="dz-wave">👋</span></h2>
          <p className="dz-hello-sub">{saludo} · {cap(D.HOY.toLocaleDateString('es-CL', { weekday: 'long', day: 'numeric', month: 'long' }))}</p>
        </div>
        <div className="dz-hero-actions">
          <div className="dz-seg" role="tablist">
            {[['semana', 'Semana'], ['mes', 'Mes'], ['anio', 'Año']].map(([k, l]) => (
              <button key={k} type="button" className={per === k ? 'is-on' : ''} onClick={() => setPer(k)}>{l}</button>
            ))}
          </div>
          <button type="button" className="dz-btn dz-btn-white" onClick={() => ctx.notify('Reporte exportado a Excel (demo)')}><I n="upload" s={16} />Exportar</button>
        </div>
      </div>

      <div className="dz-kpis">
        {cards.map(([ic, t, v, d]) => (
          <div className="dz-card dz-kpi" key={t}>
            <div className="dz-kpi-head"><span className="dz-kpi-ico"><I n={ic} s={18} /></span>{t}</div>
            <div className="dz-kpi-row"><b className="dz-kpi-val">{v}</b><span className="dz-up">▲ {d}%</span></div>
            <p className="dz-kpi-sub">Datos de {lbl}</p>
            <div className="dz-bar"><span style={{ width: `${Math.min(100, d * 2.4)}%` }} /></div>
          </div>
        ))}
      </div>

      <div className="dz-grid-2">
        <div className="dz-card dz-chart-card">
          <div className="dz-card-head">
            <h3>Estadísticas de pacientes</h3>
            <div className="dz-legend"><span><i className="is-a" />Atendidos</span><span><i className="is-b" />Hospitalizados</span></div>
          </div>
          <Chart data={D.SERIES[per]} />
        </div>
        <MiniCalendario ctx={ctx} />
      </div>

      <div className="dz-grid-2 is-rev">
        <div className="dz-card">
          <div className="dz-card-head"><h3>Todos los pacientes</h3><button type="button" className="dz-link" onClick={() => ctx.go('pacientes')}>Ver todos <I n="right" s={14} /></button></div>
          <div className="dz-table-wrap">
            <table className="dz-table">
              <thead><tr><th>Paciente</th><th>Previsión</th><th>Última visita</th><th>Estado</th></tr></thead>
              <tbody>
                {D.PACIENTES.slice(0, 5).map((p) => (
                  <tr key={p.id} onClick={() => { ctx.go('pacientes'); ctx.setPaciente(p); }}>
                    <td><span className="dz-who"><Avatar src={p.avatar} s={30} />{p.name}</span></td><td>{p.prevision}</td><td>{fmtFecha(p.ultima)}</td><td><Badge estado={p.estado} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="dz-card">
          <div className="dz-card-head"><h3>Citas de hoy</h3><span className="dz-count">{deHoy.length}</span></div>
          <div className="dz-list">
            {deHoy.slice(0, 5).map((c) => (
              <button key={c.id} type="button" className="dz-li" onClick={() => { ctx.go('citas'); ctx.setSemana(0); ctx.setCitaSel(c); }}>
                <span className="dz-li-time">{hh(c.hora, c.min)}</span><Avatar src={c.avatar} s={30} />
                <span className="dz-li-txt"><b>{c.paciente}</b><small>{c.medico} · {c.tipo}</small></span><Badge estado={c.estado} />
              </button>
            ))}
            {!deHoy.length && <p className="dz-empty">Hoy no hay citas agendadas. ¡Día libre!</p>}
          </div>
        </div>
      </div>
    </div>
  );
}

function Chart({ data }) {
  const W = 640, H = 250, pl = 36, pr = 10, pt = 12, pb = 28;
  const [hi, setHi] = useState(null);
  const max = Math.ceil(Math.max(...data.a) / 100) * 100 || 100;
  const x = (i) => pl + (i * (W - pl - pr)) / (data.labels.length - 1);
  const y = (v) => pt + (1 - v / max) * (H - pt - pb);
  const path = (arr) => arr.map((v, i) => {
    if (!i) return `M${x(0)},${y(v)}`;
    const x0 = x(i - 1), x1 = x(i), cx = (x0 + x1) / 2;
    return `C${cx},${y(arr[i - 1])} ${cx},${y(v)} ${x1},${y(v)}`;
  }).join(' ');
  const svg = useRef(null);
  const move = (e) => {
    const r = svg.current.getBoundingClientRect(); const px = ((e.clientX - r.left) / r.width) * W;
    const i = Math.round(((px - pl) / (W - pl - pr)) * (data.labels.length - 1));
    setHi(Math.max(0, Math.min(data.labels.length - 1, i)));
  };
  return (
    <div className="dz-chart">
      <svg ref={svg} viewBox={`0 0 ${W} ${H}`} onPointerMove={move} onPointerLeave={() => setHi(null)} role="img" aria-label="Gráfico de pacientes">
        <defs>
          <linearGradient id="dzA" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#00bfb3" stopOpacity=".28" /><stop offset="1" stopColor="#00bfb3" stopOpacity="0" /></linearGradient>
        </defs>
        {[0, 0.25, 0.5, 0.75, 1].map((t) => (
          <g key={t}><line className="dz-grid-line" x1={pl} x2={W - pr} y1={y(max * t)} y2={y(max * t)} /><text className="dz-axis" x={pl - 8} y={y(max * t) + 4} textAnchor="end">{Math.round(max * t)}</text></g>
        ))}
        {data.labels.map((l, i) => <text key={l} className="dz-axis" x={x(i)} y={H - 8} textAnchor="middle">{l}</text>)}
        <path d={`${path(data.a)} L${x(data.a.length - 1)},${y(0)} L${x(0)},${y(0)} Z`} fill="url(#dzA)" />
        <path d={path(data.a)} fill="none" stroke="#00bfb3" strokeWidth="2.5" />
        <path d={path(data.b)} fill="none" stroke="#2f4ebe" strokeWidth="2" strokeDasharray="5 5" />
        {hi !== null && (
          <g>
            <line className="dz-guide" x1={x(hi)} x2={x(hi)} y1={pt} y2={H - pb} />
            <circle cx={x(hi)} cy={y(data.a[hi])} r="5" fill="#00bfb3" stroke="#fff" strokeWidth="2" />
            <circle cx={x(hi)} cy={y(data.b[hi])} r="4" fill="#2f4ebe" stroke="#fff" strokeWidth="2" />
          </g>
        )}
      </svg>
      {hi !== null && (
        <div className="dz-tip" style={{ left: `${(x(hi) / W) * 100}%`, top: `${(y(data.a[hi]) / H) * 100}%` }}>
          <b>{data.labels[hi]}</b><span><i className="is-a" />{data.a[hi]} atendidos</span><span><i className="is-b" />{data.b[hi]} hospitalizados</span>
        </div>
      )}
    </div>
  );
}

function MiniCalendario({ ctx }) {
  const [mes, setMes] = useState(new Date(D.HOY.getFullYear(), D.HOY.getMonth(), 1));
  const [sel, setSel] = useState(iso(D.HOY));
  const porDia = useMemo(() => { const m = {}; ctx.citas.forEach((c) => { if (c.estado !== 'Cancelada') m[c.fecha] = (m[c.fecha] || 0) + 1; }); return m; }, [ctx.citas]);
  const first = (mes.getDay() + 6) % 7; const dias = new Date(mes.getFullYear(), mes.getMonth() + 1, 0).getDate();
  const celdas = [...Array(first).fill(null), ...Array.from({ length: dias }, (_, i) => i + 1)];
  const lista = ctx.citas.filter((c) => c.fecha === sel && c.estado !== 'Cancelada').sort((a, b) => a.hora - b.hora);
  return (
    <div className="dz-card dz-cal">
      <div className="dz-card-head"><h3>Citas</h3><button type="button" className="dz-ico-soft" onClick={() => { ctx.setNueva({ fecha: sel }); }} aria-label="Nueva cita"><I n="plus" s={18} /></button></div>
      <div className="dz-cal-nav">
        <button type="button" className="dz-sq" onClick={() => setMes(new Date(mes.getFullYear(), mes.getMonth() - 1, 1))} aria-label="Mes anterior"><I n="left" s={16} /></button>
        <b>{MESES[mes.getMonth()]}, {mes.getFullYear()}</b>
        <button type="button" className="dz-sq" onClick={() => setMes(new Date(mes.getFullYear(), mes.getMonth() + 1, 1))} aria-label="Mes siguiente"><I n="right" s={16} /></button>
      </div>
      <div className="dz-cal-grid">
        {['L', 'M', 'X', 'J', 'V', 'S', 'D'].map((d) => <span key={d} className="dz-cal-h">{d}</span>)}
        {celdas.map((d, i) => {
          if (!d) return <span key={`e${i}`} />;
          const f = iso(new Date(mes.getFullYear(), mes.getMonth(), d)); const n = porDia[f] || 0;
          return (
            <button key={f} type="button" className={`dz-cal-d${f === sel ? ' is-sel' : ''}${f === iso(D.HOY) ? ' is-today' : ''}`} onClick={() => setSel(f)}>
              {d}{n > 0 && <span className="dz-cal-dots">{Array.from({ length: Math.min(3, Math.ceil(n / 3)) }, (_, k) => <i key={k} />)}</span>}
            </button>
          );
        })}
      </div>
      <div className="dz-cal-list">
        <p className="dz-cal-day">{cap(new Date(`${sel}T00:00`).toLocaleDateString('es-CL', { weekday: 'long', day: 'numeric', month: 'long' }))} · {lista.length} citas</p>
        {lista.slice(0, 3).map((c) => (
          <button key={c.id} type="button" className="dz-mini-cita" onClick={() => { ctx.go('citas'); const diff = Math.round((D.lunesDe(new Date(`${c.fecha}T00:00`)) - D.lunesDe(D.HOY)) / 6048e5); ctx.setSemana(diff); ctx.setCitaSel(c); }}>
            <span>{hh(c.hora, c.min)}</span><b>{c.paciente}</b><small>{c.esp}</small>
          </button>
        ))}
        {lista.length > 3 && <button type="button" className="dz-link" onClick={() => ctx.go('citas')}>+{lista.length - 3} más en la agenda</button>}
      </div>
    </div>
  );
}

// ---------- PACIENTES ----------
function Pacientes({ ctx }) {
  const [q, setQ] = useState(''); const [est, setEst] = useState('Todos'); const [page, setPage] = useState(0); const [orden, setOrden] = useState('reciente');
  const lista = useMemo(() => {
    const n = norm(q.trim());
    let l = D.PACIENTES.filter((p) => (est === 'Todos' || p.estado === est) && (!n || norm(`${p.name} ${p.rut} ${p.prevision} ${p.medico}`).includes(n)));
    l = [...l].sort(orden === 'nombre' ? (a, b) => a.name.localeCompare(b.name) : (a, b) => b.ultima - a.ultima);
    return l;
  }, [q, est, orden]);
  const per = 8; const pages = Math.max(1, Math.ceil(lista.length / per)); const pg = Math.min(page, pages - 1);
  return (
    <div className="dz-pane">
      <Header title="Pacientes" sub={`${D.PACIENTES.length} pacientes registrados`}>
        <button type="button" className="dz-btn dz-btn-teal" onClick={() => ctx.notify('Formulario de nuevo paciente · versión completa')}><I n="plus" s={16} />Nuevo paciente</button>
      </Header>
      <div className="dz-tools">
        <label className="dz-input"><I n="search" s={16} /><input value={q} onChange={(e) => { setQ(e.target.value); setPage(0); }} placeholder="Buscar por nombre, RUT o previsión" /></label>
        <div className="dz-chips">{['Todos', ...D.ESTADOS_PACIENTE].map((e) => <button key={e} type="button" className={`dz-chip${est === e ? ' is-on' : ''}`} onClick={() => { setEst(e); setPage(0); }}>{e}</button>)}</div>
        <button type="button" className="dz-btn dz-btn-ghost" onClick={() => setOrden(orden === 'nombre' ? 'reciente' : 'nombre')}><I n="sort" s={16} />{orden === 'nombre' ? 'A–Z' : 'Más recientes'}</button>
      </div>
      <div className="dz-card dz-flush">
        <div className="dz-table-wrap">
          <table className="dz-table">
            <thead><tr><th>Paciente</th><th>RUT</th><th>Edad</th><th>Previsión</th><th>Médico tratante</th><th>Última visita</th><th>Estado</th></tr></thead>
            <tbody>
              {lista.slice(pg * per, pg * per + per).map((p) => (
                <tr key={p.id} onClick={() => ctx.setPaciente(p)}>
                  <td><span className="dz-who"><Avatar src={p.avatar} s={32} /><span><b>{p.name}</b><small>{p.phone}</small></span></span></td>
                  <td>{p.rut}</td><td>{p.edad}</td><td>{p.prevision}</td><td>{p.medico}</td><td>{fmtFecha(p.ultima)}</td><td><Badge estado={p.estado} /></td>
                </tr>
              ))}
              {!lista.length && <tr><td colSpan={7} className="dz-empty">No hay pacientes que coincidan.</td></tr>}
            </tbody>
          </table>
        </div>
        <div className="dz-pager">
          <span>Mostrando {lista.length ? pg * per + 1 : 0}–{Math.min(lista.length, pg * per + per)} de {lista.length}</span>
          <div>
            <button type="button" className="dz-sq-ghost" disabled={pg === 0} onClick={() => setPage(pg - 1)} aria-label="Anterior"><I n="left" s={16} /></button>
            {Array.from({ length: pages }, (_, i) => <button key={i} type="button" className={`dz-pg${i === pg ? ' is-on' : ''}`} onClick={() => setPage(i)}>{i + 1}</button>)}
            <button type="button" className="dz-sq-ghost" disabled={pg >= pages - 1} onClick={() => setPage(pg + 1)} aria-label="Siguiente"><I n="right" s={16} /></button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Header({ title, sub, children }) {
  return <div className="dz-head"><div><h2>{title}</h2>{sub && <p>{sub}</p>}</div><div className="dz-head-actions">{children}</div></div>;
}

const useReveal = () => {
  const ref = useRef(null);
  useEffect(() => { const t = setTimeout(() => ref.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }), 60); return () => clearTimeout(t); }, []);
  return ref;
};

function Drawer({ title, onClose, children, footer }) {
  const ref = useReveal();
  useEffect(() => { const k = (e) => e.key === 'Escape' && onClose(); window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k); }, [onClose]);
  return (
    <div className="dz-overlay" onPointerDown={(e) => e.target === e.currentTarget && onClose()}>
      <aside className="dz-drawer" role="dialog" aria-label={title} ref={ref}>
        <div className="dz-drawer-head"><b>{title}</b><button type="button" className="dz-ico-soft" onClick={onClose} aria-label="Cerrar"><I n="x" s={18} /></button></div>
        <div className="dz-drawer-body">{children}</div>
        {footer && <div className="dz-drawer-foot">{footer}</div>}
      </aside>
    </div>
  );
}

function FichaPaciente({ p, ctx, onClose }) {
  const prox = ctx.citas.filter((c) => c.pacienteId === p.id && c.fecha >= iso(D.HOY) && c.estado !== 'Cancelada').sort((a, b) => a.fecha.localeCompare(b.fecha) || a.hora - b.hora);
  const hist = ctx.citas.filter((c) => c.pacienteId === p.id && c.fecha < iso(D.HOY)).slice(-3).reverse();
  return (
    <Drawer title="Ficha del paciente" onClose={onClose} footer={<>
      <button type="button" className="dz-btn dz-btn-ghost" onClick={() => ctx.notify(`Receta enviada a ${p.name.split(' ')[0]} por WhatsApp (demo)`)}><I n="pill" s={16} />Emitir receta</button>
      <button type="button" className="dz-btn dz-btn-teal" onClick={() => ctx.setNueva({ pacienteId: p.id })}><I n="cal" s={16} />Agendar cita</button>
    </>}>
      <div className="dz-profile"><Avatar src={p.avatar} s={64} /><div><h3>{p.name}</h3><p>{p.edad} años · {p.sexo === 'F' ? 'Femenino' : 'Masculino'}</p><Badge estado={p.estado} /></div></div>
      <dl className="dz-dl">
        <dt>RUT</dt><dd>{p.rut}</dd><dt>Teléfono</dt><dd>{p.phone}</dd><dt>Previsión</dt><dd>{p.prevision}</dd>
        <dt>Médico tratante</dt><dd>{p.medico}</dd><dt>Última visita</dt><dd>{fmtFecha(p.ultima)}</dd>
      </dl>
      <div className="dz-note"><b>Nota clínica</b><p>{p.nota}</p></div>
      <p className="dz-sec">Próximas citas</p>
      {prox.length ? prox.slice(0, 3).map((c) => <div key={c.id} className="dz-row-mini"><I n="cal" s={16} /><span>{fmtFecha(new Date(`${c.fecha}T00:00`))} · {hh(c.hora, c.min)}</span><small>{c.medico}</small></div>)
        : <p className="dz-empty">Sin citas futuras.</p>}
      {!!hist.length && <><p className="dz-sec">Historial reciente</p>{hist.map((c) => <div key={c.id} className="dz-row-mini"><I n="check" s={16} /><span>{c.motivo}</span><small>{fmtFecha(new Date(`${c.fecha}T00:00`))}</small></div>)}</>}
    </Drawer>
  );
}

// ---------- CITAS ----------
function Citas({ ctx }) {
  const lunes = D.addDays(D.lunesDe(D.HOY), ctx.semana * 7);
  const dias = DIAS.map((_, i) => D.addDays(lunes, i));
  const [diaMovil, setDiaMovil] = useState(() => { const k = (D.HOY.getDay() + 6) % 7; return k > 5 ? 0 : k; });
  const semanaCitas = ctx.citas.filter((c) => dias.some((d) => iso(d) === c.fecha));
  const ROW = 52; const H0 = 8, H1 = 18;
  const counts = ['Confirmada', 'Pendiente', 'Cancelada'].map((e) => [e, semanaCitas.filter((c) => c.estado === e).length]);
  return (
    <div className="dz-pane">
      <Header title="Agenda" sub={`${fmtFecha(dias[0])} – ${fmtFecha(dias[5])}`}>
        <div className="dz-weeknav">
          <button type="button" className="dz-sq" onClick={() => ctx.setSemana(ctx.semana - 1)} aria-label="Semana anterior"><I n="left" s={16} /></button>
          <button type="button" className="dz-btn dz-btn-ghost" onClick={() => ctx.setSemana(0)}>Hoy</button>
          <button type="button" className="dz-sq" onClick={() => ctx.setSemana(ctx.semana + 1)} aria-label="Semana siguiente"><I n="right" s={16} /></button>
        </div>
        <button type="button" className="dz-btn dz-btn-teal" onClick={() => ctx.setNueva({})}><I n="plus" s={16} />Nueva cita</button>
      </Header>
      <div className="dz-stats">
        <span><b>{semanaCitas.length}</b> citas esta semana</span>
        {counts.map(([e, n]) => <span key={e}><Badge estado={e} /> {n}</span>)}
        <span><I n="video" s={16} /> {semanaCitas.filter((c) => c.tipo === 'Teleconsulta').length} teleconsultas</span>
      </div>

      {ctx.narrow ? (
        <>
          <div className="dz-chips dz-days">
            {dias.map((d, i) => (
              <button key={i} type="button" className={`dz-chip${diaMovil === i ? ' is-on' : ''}`} onClick={() => setDiaMovil(i)}>{DIAS[i]} {d.getDate()}</button>
            ))}
          </div>
          <div className="dz-list">
            {ctx.citas.filter((c) => c.fecha === iso(dias[diaMovil])).sort((a, b) => a.hora - b.hora || a.min - b.min).map((c) => (
              <button key={c.id} type="button" className={`dz-li is-${norm(c.estado)}`} onClick={() => ctx.setCitaSel(c)}>
                <span className="dz-li-time">{hh(c.hora, c.min)}</span><Avatar src={c.avatar} s={30} />
                <span className="dz-li-txt"><b>{c.paciente}</b><small>{c.medico} · {c.tipo}</small></span><Badge estado={c.estado} />
              </button>
            ))}
            {!ctx.citas.some((c) => c.fecha === iso(dias[diaMovil])) && <p className="dz-empty">Sin citas este día.</p>}
          </div>
        </>
      ) : (
        <div className="dz-card dz-flush dz-week">
          <div className="dz-week-head">
            <span />
            {dias.map((d, i) => <span key={i} className={iso(d) === iso(D.HOY) ? 'is-today' : ''}>{DIAS[i]} <b>{d.getDate()}</b></span>)}
          </div>
          <div className="dz-week-body" style={{ height: (H1 - H0) * ROW }}>
            <div className="dz-hours">{Array.from({ length: H1 - H0 }, (_, i) => <span key={i} style={{ height: ROW }}>{hh(H0 + i)}</span>)}</div>
            {dias.map((d, i) => (
              <div key={i} className="dz-col" style={{ backgroundSize: `100% ${ROW}px` }} onDoubleClick={() => ctx.setNueva({ fecha: iso(d) })}>
                {ctx.citas.filter((c) => c.fecha === iso(d)).map((c) => (
                  <button key={c.id} type="button" className={`dz-ev is-${norm(c.estado)}`}
                    style={{ top: (c.hora - H0 + c.min / 60) * ROW + 2, height: Math.max(26, (c.dur / 60) * ROW - 4) }} onClick={() => ctx.setCitaSel(c)}>
                    <b>{hh(c.hora, c.min)} {c.paciente.split(' ')[0]}</b>
                    {c.dur >= 60 && <small>{c.esp}</small>}
                    {c.tipo === 'Teleconsulta' && <I n="video" s={12} className="dz-ev-ico" />}
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}
      <p className="dz-tipline">Tip: haz clic en una cita para confirmarla o cancelarla{ctx.narrow ? '' : ', o doble clic en un día para agendar'}.</p>
    </div>
  );
}

function FichaCita({ c, ctx, onClose }) {
  const f = new Date(`${c.fecha}T00:00`);
  const futura = c.fecha >= iso(D.HOY);
  return (
    <Drawer title="Detalle de la cita" onClose={onClose} footer={futura && c.estado !== 'Cancelada' ? <>
      <button type="button" className="dz-btn dz-btn-danger" onClick={() => ctx.cambiarEstado(c.id, 'Cancelada')}>Cancelar cita</button>
      {c.estado === 'Pendiente'
        ? <button type="button" className="dz-btn dz-btn-teal" onClick={() => ctx.cambiarEstado(c.id, 'Confirmada')}><I n="check" s={16} />Confirmar</button>
        : <button type="button" className="dz-btn dz-btn-teal" onClick={() => ctx.notify(`Recordatorio enviado a ${c.paciente.split(' ')[0]} por WhatsApp`)}>Enviar recordatorio</button>}
    </> : null}>
      <div className="dz-profile"><Avatar src={c.avatar} s={56} /><div><h3>{c.paciente}</h3><p>{c.motivo}</p><Badge estado={c.estado} /></div></div>
      <dl className="dz-dl">
        <dt>Fecha</dt><dd>{f.toLocaleDateString('es-CL', { weekday: 'long', day: 'numeric', month: 'long' })}</dd>
        <dt>Hora</dt><dd>{hh(c.hora, c.min)} · {c.dur} min</dd><dt>Profesional</dt><dd>{c.medico}</dd><dt>Especialidad</dt><dd>{c.esp}</dd>
        <dt>Modalidad</dt><dd>{c.tipo === 'Teleconsulta' ? 'Teleconsulta (enlace Zoom enviado)' : 'Presencial'}</dd>
      </dl>
      <button type="button" className="dz-link" onClick={() => { const p = D.PACIENTES.find((x) => x.id === c.pacienteId); onClose(); ctx.go('pacientes'); ctx.setPaciente(p); }}>Ver ficha del paciente <I n="right" s={14} /></button>
    </Drawer>
  );
}

function NuevaCita({ preset, onSave, onClose }) {
  const ref = useReveal();
  const [f, setF] = useState({ pacienteId: preset.pacienteId || D.PACIENTES[0].id, medicoId: preset.medicoId || D.MEDICOS[0].id, fecha: preset.fecha && preset.fecha >= iso(D.HOY) ? preset.fecha : iso(D.addDays(D.HOY, D.HOY.getDay() === 6 ? 2 : 1)), hora: 10, tipo: 'Presencial', motivo: 'Control' });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const domingo = new Date(`${f.fecha}T00:00`).getDay() === 0;
  useEffect(() => { const k = (e) => e.key === 'Escape' && onClose(); window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k); }, [onClose]);
  return (
    <div className="dz-overlay is-center" onPointerDown={(e) => e.target === e.currentTarget && onClose()}>
      <form className="dz-modal" ref={ref} onSubmit={(e) => { e.preventDefault(); if (!domingo) onSave(f); }}>
        <div className="dz-drawer-head"><b>Nueva cita</b><button type="button" className="dz-ico-soft" onClick={onClose} aria-label="Cerrar"><I n="x" s={18} /></button></div>
        <div className="dz-form">
          <label>Paciente<select value={f.pacienteId} onChange={set('pacienteId')}>{D.PACIENTES.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</select></label>
          <label>Profesional<select value={f.medicoId} onChange={set('medicoId')}>{D.MEDICOS.map((m) => <option key={m.id} value={m.id}>{m.name} · {m.esp}</option>)}</select></label>
          <div className="dz-form-row">
            <label>Fecha<input type="date" value={f.fecha} min={iso(D.HOY)} onChange={set('fecha')} /></label>
            <label>Hora<select value={f.hora} onChange={set('hora')}>{Array.from({ length: 10 }, (_, i) => 8 + i).map((h) => <option key={h} value={h}>{hh(h)}</option>)}</select></label>
          </div>
          <label>Motivo<select value={f.motivo} onChange={set('motivo')}>{['Control', 'Primera consulta', 'Resultados de exámenes', 'Chequeo preventivo', 'Receta'].map((m) => <option key={m}>{m}</option>)}</select></label>
          <div className="dz-radio">
            {['Presencial', 'Teleconsulta'].map((t) => <button key={t} type="button" className={f.tipo === t ? 'is-on' : ''} onClick={() => setF({ ...f, tipo: t })}><I n={t === 'Presencial' ? 'steth' : 'video'} s={16} />{t}</button>)}
          </div>
          {domingo && <p className="dz-warn">La clínica no atiende los domingos. Elige otro día.</p>}
        </div>
        <div className="dz-drawer-foot">
          <button type="button" className="dz-btn dz-btn-ghost" onClick={onClose}>Cancelar</button>
          <button type="submit" className="dz-btn dz-btn-teal" disabled={domingo}><I n="check" s={16} />Agendar cita</button>
        </div>
      </form>
    </div>
  );
}

// ---------- MÉDICOS ----------
function Medicos({ ctx }) {
  const [esp, setEsp] = useState('Todas'); const [disp, setDisp] = useState(false);
  const lista = D.MEDICOS.filter((m) => (esp === 'Todas' || m.esp === esp) && (!disp || m.disponible));
  return (
    <div className="dz-pane">
      <Header title="Médicos" sub={`${D.MEDICOS.filter((m) => m.disponible).length} de ${D.MEDICOS.length} disponibles hoy`}>
        <label className="dz-switch"><input type="checkbox" checked={disp} onChange={(e) => setDisp(e.target.checked)} /><span />Solo disponibles</label>
      </Header>
      <div className="dz-chips dz-scroll">{['Todas', ...D.ESPECIALIDADES].map((e) => <button key={e} type="button" className={`dz-chip${esp === e ? ' is-on' : ''}`} onClick={() => setEsp(e)}>{e}</button>)}</div>
      <div className="dz-cards">
        {lista.map((m) => (
          <button key={m.id} type="button" className="dz-card dz-doc" onClick={() => ctx.setMedico(m)}>
            <div className="dz-doc-top"><Avatar src={m.avatar} s={56} /><span className={`dz-status${m.disponible ? ' is-on' : ''}`}>{m.disponible ? 'Disponible' : 'En consulta'}</span></div>
            <b>{m.name}</b><small>{m.esp} · {m.box}</small>
            <div className="dz-doc-meta"><span><I n="star" s={14} className="dz-star" />{m.rating}</span><span><I n="users" s={14} />{m.pacientes} pacientes</span></div>
          </button>
        ))}
        {!lista.length && <p className="dz-empty">No hay médicos con ese filtro.</p>}
      </div>
    </div>
  );
}

function FichaMedico({ m, ctx, onClose }) {
  const proximas = ctx.citas.filter((c) => c.medico === m.name && c.fecha >= iso(D.HOY) && c.estado !== 'Cancelada').sort((a, b) => a.fecha.localeCompare(b.fecha) || a.hora - b.hora);
  return (
    <Drawer title="Perfil del profesional" onClose={onClose} footer={<button type="button" className="dz-btn dz-btn-teal" onClick={() => ctx.setNueva({ medicoId: m.id })}><I n="cal" s={16} />Agendar con {m.name.split(' ')[0]} {m.name.split(' ')[1]}</button>}>
      <div className="dz-profile"><Avatar src={m.avatar} s={64} /><div><h3>{m.name}</h3><p>{m.esp} · {m.box}</p><span className={`dz-status${m.disponible ? ' is-on' : ''}`}>{m.disponible ? 'Disponible' : 'En consulta'}</span></div></div>
      <p className="dz-sec">Ocupación de la agenda esta semana</p>
      <div className="dz-occ">
        {m.agenda.map((v, i) => <div key={i}><span style={{ height: `${v}%` }} className={v > 85 ? 'is-full' : ''} /><small>{DIAS[i]}</small></div>)}
      </div>
      <dl className="dz-dl"><dt>Teléfono</dt><dd>{m.phone}</dd><dt>Valoración</dt><dd>★ {m.rating} / 5</dd><dt>Pacientes</dt><dd>{m.pacientes}</dd></dl>
      <p className="dz-sec">Próximas citas</p>
      {proximas.slice(0, 4).map((c) => <div key={c.id} className="dz-row-mini"><I n="clock" s={16} /><span>{fmtFecha(new Date(`${c.fecha}T00:00`))} · {hh(c.hora, c.min)}</span><small>{c.paciente}</small></div>)}
      {!proximas.length && <p className="dz-empty">Agenda libre.</p>}
    </Drawer>
  );
}

// ---------- DEPARTAMENTOS ----------
function Departamentos({ ctx }) {
  const [q, setQ] = useState(''); const [abiertos, setAbiertos] = useState({}); const [orden, setOrden] = useState(false); const [nuevo, setNuevo] = useState(null);
  const n = norm(q.trim());
  let lista = ctx.deps.filter((d) => !n || norm(d.name).includes(n) || d.miembros.some((m) => norm(m.name).includes(n)));
  if (orden) lista = [...lista].sort((a, b) => b.total - a.total);
  return (
    <div className="dz-pane">
      <Header title="Departamentos" sub={`${ctx.deps.length} departamentos · ${ctx.deps.reduce((s, d) => s + d.total, 0)} miembros`}>
        <button type="button" className="dz-btn dz-btn-teal" onClick={() => setNuevo('')}><I n="plus" s={16} />Agregar departamento</button>
        <button type="button" className={`dz-btn dz-btn-ghost${orden ? ' is-on' : ''}`} onClick={() => setOrden(!orden)}><I n="filter" s={16} />{orden ? 'Por tamaño' : 'Filtrar'}</button>
      </Header>
      <div className="dz-tools"><label className="dz-input"><I n="search" s={16} /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar departamento o integrante" /></label></div>
      <div className="dz-deps">
        {lista.map((d) => {
          const open = abiertos[d.id]; const ms = d.miembros.filter((m) => !n || norm(d.name).includes(n) || norm(m.name).includes(n));
          return (
            <div key={d.id} className="dz-card dz-dep">
              <div className="dz-dep-head">
                <div><b>{d.name}</b><small>{d.total} miembros · Jefe: {d.jefe.replace(/^Dra?\. /, '')}</small></div>
                <button type="button" className="dz-link" onClick={() => setAbiertos({ ...abiertos, [d.id]: !open })}>{open ? 'Ver menos' : 'Ver todo'}</button>
              </div>
              {(open ? ms : ms.slice(0, 4)).map((m, i) => (
                <button key={i} type="button" className="dz-member" onClick={() => {
                  const doc = D.MEDICOS.find((x) => x.name === m.name);
                  if (doc) { ctx.go('medicos'); ctx.setMedico(doc); } else ctx.notify(`${m.name} · ${m.cargo} · ${m.phone}`);
                }}>
                  <Avatar src={m.avatar} s={34} /><span><b>{m.name}</b><small>{m.cargo} · {m.phone}</small></span><I n="right" s={16} />
                </button>
              ))}
              {!d.miembros.length && <p className="dz-empty">Aún no hay integrantes.</p>}
            </div>
          );
        })}
      </div>
      {nuevo !== null && (
        <div className="dz-overlay is-center" onPointerDown={(e) => e.target === e.currentTarget && setNuevo(null)}>
          <form className="dz-modal is-sm" onSubmit={(e) => {
            e.preventDefault(); if (!nuevo.trim()) return;
            ctx.setDeps([{ id: `d${Date.now()}`, name: nuevo.trim(), total: 0, jefe: 'Por asignar', miembros: [] }, ...ctx.deps]);
            setNuevo(null); ctx.notify(`Departamento “${nuevo.trim()}” creado`);
          }}>
            <div className="dz-drawer-head"><b>Nuevo departamento</b><button type="button" className="dz-ico-soft" onClick={() => setNuevo(null)} aria-label="Cerrar"><I n="x" s={18} /></button></div>
            <div className="dz-form"><label>Nombre<input autoFocus value={nuevo} onChange={(e) => setNuevo(e.target.value)} placeholder="Ej: Kinesiología" /></label></div>
            <div className="dz-drawer-foot"><button type="button" className="dz-btn dz-btn-ghost" onClick={() => setNuevo(null)}>Cancelar</button><button type="submit" className="dz-btn dz-btn-teal" disabled={!nuevo.trim()}>Crear</button></div>
          </form>
        </div>
      )}
    </div>
  );
}

// ---------- EMPLEADOS ----------
function Empleados({ ctx }) {
  const [q, setQ] = useState(''); const [rol, setRol] = useState('Todos');
  const n = norm(q.trim());
  const lista = ctx.emps.filter((e) => (rol === 'Todos' || e.rol === rol) && (!n || norm(`${e.name} ${e.area}`).includes(n)));
  const activos = ctx.emps.filter((e) => e.activo).length;
  const toggle = (id) => {
    const e = ctx.emps.find((x) => x.id === id);
    ctx.setEmps(ctx.emps.map((x) => (x.id === id ? { ...x, activo: !x.activo } : x)));
    ctx.notify(`${e.name.split(' ')[0]} ahora está ${e.activo ? 'inactivo' : 'activo'}`);
  };
  return (
    <div className="dz-pane">
      <Header title="Empleados" sub="Equipo administrativo y de apoyo clínico">
        <button type="button" className="dz-btn dz-btn-teal" onClick={() => ctx.notify('Invitación enviada por correo (demo)')}><I n="plus" s={16} />Invitar empleado</button>
      </Header>
      <div className="dz-minis">
        <div className="dz-card dz-mini"><small>Total</small><b>{ctx.emps.length}</b></div>
        <div className="dz-card dz-mini"><small>Activos</small><b className="is-ok">{activos}</b></div>
        <div className="dz-card dz-mini"><small>Inactivos</small><b className="is-bad">{ctx.emps.length - activos}</b></div>
        <div className="dz-card dz-mini"><small>Turno mañana</small><b>{ctx.emps.filter((e) => e.turno !== 'Tarde' && e.activo).length}</b></div>
      </div>
      <div className="dz-tools">
        <label className="dz-input"><I n="search" s={16} /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar por nombre o área" /></label>
        <div className="dz-chips dz-scroll">{['Todos', ...D.ROLES].map((r) => <button key={r} type="button" className={`dz-chip${rol === r ? ' is-on' : ''}`} onClick={() => setRol(r)}>{r}</button>)}</div>
      </div>
      <div className="dz-card dz-flush"><div className="dz-table-wrap dz-scrolly">
        <table className="dz-table">
          <thead><tr><th>Empleado</th><th>Rol</th><th>Área</th><th>Turno</th><th>Ingreso</th><th>Estado</th></tr></thead>
          <tbody>
            {lista.map((e) => (
              <tr key={e.id} className="is-static">
                <td><span className="dz-who"><Avatar src={e.avatar} s={32} /><span><b>{e.name}</b><small>{e.phone}</small></span></span></td>
                <td>{e.rol}</td><td>{e.area}</td><td>{e.turno}</td><td>{e.ingreso}</td>
                <td><label className="dz-switch is-sm"><input type="checkbox" checked={e.activo} onChange={() => toggle(e.id)} /><span />{e.activo ? 'Activo' : 'Inactivo'}</label></td>
              </tr>
            ))}
            {!lista.length && <tr><td colSpan={6} className="dz-empty">Sin resultados.</td></tr>}
          </tbody>
        </table>
      </div></div>
    </div>
  );
}

// ---------- FARMACIA ----------
function Farmacia({ ctx }) {
  const [q, setQ] = useState(''); const [soloBajo, setSoloBajo] = useState(false);
  const n = norm(q.trim());
  const dias = (d) => Math.round((d - D.HOY) / 864e5);
  const lista = ctx.meds.filter((m) => (!n || norm(`${m.name} ${m.cat}`).includes(n)) && (!soloBajo || m.stock < m.min));
  const bajos = ctx.meds.filter((m) => m.stock < m.min).length;
  const vencer = ctx.meds.filter((m) => dias(m.vence) < 90).length;
  const valor = ctx.meds.reduce((s, m) => s + m.stock * m.precio, 0);
  const reponer = (id) => {
    const m = ctx.meds.find((x) => x.id === id); const add = Math.max(50, Math.ceil((m.min * 2 - m.stock) / 10) * 10);
    ctx.setMeds(ctx.meds.map((x) => (x.id === id ? { ...x, stock: x.stock + add } : x)));
    ctx.notify(`Pedido enviado: +${add} ${m.name}`);
  };
  return (
    <div className="dz-pane">
      <Header title="Farmacia" sub="Inventario de medicamentos e insumos">
        <label className="dz-switch"><input type="checkbox" checked={soloBajo} onChange={(e) => setSoloBajo(e.target.checked)} /><span />Solo stock bajo</label>
      </Header>
      <div className="dz-minis">
        <div className="dz-card dz-mini"><small><I n="box" s={14} /> Productos</small><b>{ctx.meds.length}</b></div>
        <div className="dz-card dz-mini"><small><I n="alert" s={14} /> Stock bajo</small><b className={bajos ? 'is-bad' : 'is-ok'}>{bajos}</b></div>
        <div className="dz-card dz-mini"><small><I n="clock" s={14} /> Vencen en 90 días</small><b className={vencer ? 'is-warn' : ''}>{vencer}</b></div>
        <div className="dz-card dz-mini"><small><I n="money" s={14} /> Valor inventario</small><b>{D.clp(valor)}</b></div>
      </div>
      <div className="dz-tools"><label className="dz-input"><I n="search" s={16} /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar medicamento o categoría" /></label></div>
      <div className="dz-card dz-flush"><div className="dz-table-wrap">
        <table className="dz-table">
          <thead><tr><th>Producto</th><th>Categoría</th><th>Stock</th><th>Precio</th><th>Vencimiento</th><th /></tr></thead>
          <tbody>
            {lista.map((m) => {
              const bajo = m.stock < m.min; const pct = Math.min(100, (m.stock / (m.min * 2)) * 100); const dv = dias(m.vence);
              return (
                <tr key={m.id} className={`is-static${bajo ? ' is-low' : ''}`}>
                  <td><span className="dz-who"><span className="dz-pill-ico"><I n="pill" s={16} /></span><span><b>{m.name}</b><small>Lote {m.lote}</small></span></span></td>
                  <td>{m.cat}</td>
                  <td><div className="dz-stock"><span className="dz-bar is-sm"><span style={{ width: `${pct}%` }} className={bajo ? 'is-bad' : ''} /></span><small>{m.stock} / mín {m.min}</small></div></td>
                  <td>{D.clp(m.precio)}</td>
                  <td>{fmtFecha(m.vence)}{dv < 90 && <span className="dz-badge is-pendiente">{dv} días</span>}</td>
                  <td>{bajo ? <button type="button" className="dz-btn dz-btn-teal is-xs" onClick={() => reponer(m.id)}>Reponer</button> : <span className="dz-ok"><I n="check" s={14} />OK</span>}</td>
                </tr>
              );
            })}
            {!lista.length && <tr><td colSpan={6} className="dz-empty">Sin productos con ese filtro.</td></tr>}
          </tbody>
        </table>
      </div></div>
    </div>
  );
}
