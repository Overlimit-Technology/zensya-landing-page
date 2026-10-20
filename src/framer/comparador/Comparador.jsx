// Comparador de planes: 3 formas de elegir sin leer una tabla.
//   1) Encuentra tu plan → responde tamaño + qué quieres resolver y te dice cuál conviene, cuánto pagarías y por qué.
//   2) ¿Tiene lo que busco? → buscador directo ("WhatsApp", "boletas"...) y exploración por módulo.
//   3) Compara dos planes → solo lo que cambia entre uno y otro.
// Se usa en /planes ("Ver planes en detalle" desde la Home). Recibe el ciclo (mensual/anual) de la página.
import { useEffect, useId, useMemo, useRef, useState } from 'react';
import * as Icons from 'lucide-react';
import { ArrowDown, ArrowLeftRight, ArrowRight, ArrowUpRight, Check, Minus, Plus, RotateCcw, Search, Sparkles, X } from 'lucide-react';
import './comparador.css';
import { PLANES, PROBLEMAS, IMPRESCINDIBLES, GRUPOS, SUGERENCIAS, buscar, comparar, delGrupo, norm, recomendar, resumen, usd, fmtNum } from './comparador-data';
import { contactLink, site } from '../../lib/site';
import { planMessage } from '../../lib/plans';

const Ico = ({ n, s = 18, ...p }) => { const C = Icons[n] || Icons.Circle; return <C size={s} strokeWidth={1.9} aria-hidden="true" {...p} />; };
const reducido = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const BLOQUE = JSON.stringify({ initial: { opacity: 0, y: 80 }, transition: { type: 'spring', stiffness: 70, damping: 25, mass: 2, delay: 0.1 } });

// Número que se desliza suavemente hasta el nuevo valor
function Tween({ valor }) {
  const [v, setV] = useState(valor);
  const desde = useRef(valor);
  useEffect(() => {
    if (reducido()) { setV(valor); desde.current = valor; return; }
    const ini = desde.current, t0 = performance.now(), dur = 550;
    let raf;
    const paso = (t) => { const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3); setV(ini + (valor - ini) * e); if (k < 1) raf = requestAnimationFrame(paso); else desde.current = valor; };
    raf = requestAnimationFrame(paso);
    return () => { cancelAnimationFrame(raf); desde.current = valor; };
  }, [valor]);
  return <>{fmtNum(Math.round(v * 10) / 10)}</>;
}

// Enlace de WhatsApp (o correo) que abre en otra pestaña solo si es WhatsApp
const enlace = (msg, asunto) => {
  const { href, channel } = contactLink(site.whatsapp.sales, msg, { subject: asunto });
  return { href, ...(channel === 'whatsapp' ? { target: '_blank', rel: 'noopener noreferrer' } : {}) };
};

// Tres pastillas Basic / Pro / Enterprise con lo que incluye cada uno
function Disponibilidad({ valores }) {
  return (
    <ul className="cmp-av" aria-label="Disponibilidad por plan">
      {PLANES.map((p, i) => {
        const v = valores[i], on = v !== false && v != null;
        return (
          <li key={p.id} className={`cmp-av-item is-${p.id}${on ? ' is-on' : ''}`}>
            <small>{p.name}</small>
            <b>{v === true ? <Check size={14} strokeWidth={3} aria-label="Incluido" /> : on ? v : <X size={13} strokeWidth={2.6} aria-label="No incluido" />}</b>
          </li>
        );
      })}
    </ul>
  );
}

// Resalta lo buscado dentro del nombre (sin importar tildes)
function Marca({ texto, q }) {
  const palabras = norm(q).split(/\s+/).filter((w) => w.length >= 2);
  const n = norm(texto);
  const w = palabras.find((x) => n.includes(x));
  if (!w) return texto;
  const i = n.indexOf(w);
  return <>{texto.slice(0, i)}<mark>{texto.slice(i, i + w.length)}</mark>{texto.slice(i + w.length)}</>;
}

function Item({ e, q, i, conModulo }) {
  const r = resumen(e);
  return (
    <li className="cmp-item" style={{ '--i': i }}>
      <span className="cmp-item-ico"><Ico n={e.icon} s={20} /></span>
      <div className="cmp-item-body">
        <h4><Marca texto={e.nombre} q={q} /></h4>
        <p>{e.desc}</p>
        {conModulo && <span className="cmp-item-mod">{e.modulo.corto || e.modulo.label}</span>}
      </div>
      <div className="cmp-item-side">
        <span className={`cmp-badge is-${r.nivel}`}>{r.texto}</span>
        <Disponibilidad valores={e.valores} />
      </div>
    </li>
  );
}

// ── 1) Encuentra tu plan ──────────────────────────────────────────────────────
const INICIAL = { usuarios: 3, sedes: 1, pacientesAltos: false, problemas: [], imprescindibles: [] };

function Contador({ id, label, ayuda, valor, min, max, onChange, unidad }) {
  const fijar = (n) => onChange(Math.max(min, Math.min(max, Number.isFinite(n) ? n : min)));
  return (
    <div className="cmp-step">
      <label htmlFor={id}>{label}</label>
      {ayuda && <p className="cmp-help">{ayuda}</p>}
      <div className="cmp-step-ctrl">
        <button type="button" onClick={() => fijar(valor - 1)} disabled={valor <= min} aria-label={`Restar ${unidad}`}><Minus size={16} /></button>
        <input id={id} type="number" inputMode="numeric" min={min} max={max} value={valor} onChange={(e) => fijar(parseInt(e.target.value, 10))} />
        <button type="button" onClick={() => fijar(valor + 1)} disabled={valor >= max} aria-label={`Sumar ${unidad}`}><Plus size={16} /></button>
      </div>
    </div>
  );
}

function Chip({ on, onClick, icon, children }) {
  return (
    <button type="button" className={`cmp-chip${on ? ' is-on' : ''}`} aria-pressed={on} onClick={onClick}>
      <span className="cmp-chip-ico">{on ? <Check size={14} strokeWidth={3} /> : <Ico n={icon} s={15} />}</span>
      <span>{children}</span>
    </button>
  );
}

function Recomendador({ ciclo, onComparar }) {
  const [r, setR] = useState(INICIAL);
  const set = (k) => (v) => setR((x) => ({ ...x, [k]: v }));
  const alternar = (k, id) => setR((x) => ({ ...x, [k]: x[k].includes(id) ? x[k].filter((y) => y !== id) : [...x[k], id] }));
  const res = useMemo(() => recomendar(r, ciclo), [r, ciclo]);
  const { rec, alt, porPlan, razones, reqs, ia } = res;
  const anual = ciclo === 'yearly';
  const cambiado = JSON.stringify(r) !== JSON.stringify(INICIAL);

  const mensaje = [
    `Hola, usé el comparador de planes de Zensya y me recomendó el *plan ${rec.plan.name}* (facturación ${anual ? 'anual' : 'mensual'}).`,
    `· Usuarios: ${r.usuarios}`, `· Sedes: ${r.sedes}`, `· Pacientes activos: ${r.pacientesAltos ? 'más de 1.000' : 'hasta 1.000'}`,
    ...(r.problemas.length ? [`· Quiero resolver: ${r.problemas.map((id) => PROBLEMAS.find((p) => p.id === id)?.titulo).join(', ')}`] : []),
    ...(r.imprescindibles.length ? [`· Imprescindible: ${r.imprescindibles.map((id) => IMPRESCINDIBLES.find((p) => p.id === id)?.label).join(', ')}`] : []),
    `Precio estimado: USD ${usd(rec.total)}/mes.`,
  ].join('\n');
  const maxTotal = Math.max(...porPlan.map((p) => p.total));
  const resRef = useRef(null);
  const verResultado = () => { const el = resRef.current; if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 90, behavior: reducido() ? 'auto' : 'smooth' }); };

  return (
    <div className="cmp-rec">
      <div className="cmp-rec-form">
        <fieldset className="cmp-fs">
          <legend><span className="cmp-n">1</span>Tu centro</legend>
          <div className="cmp-steps">
            <Contador id="cmp-u" label="¿Cuántas personas usarán Zensya?" ayuda="Profesionales, recepción y administración." valor={r.usuarios} min={1} max={300} onChange={set('usuarios')} unidad="una persona" />
            <Contador id="cmp-s" label="¿Cuántas sedes tienes?" ayuda="Cada local o sucursal cuenta como sede." valor={r.sedes} min={1} max={50} onChange={set('sedes')} unidad="una sede" />
          </div>
          <div className="cmp-seg" role="group" aria-label="Pacientes activos">
            <span className="cmp-seg-label">Pacientes activos</span>
            <button type="button" aria-pressed={!r.pacientesAltos} className={!r.pacientesAltos ? 'is-on' : ''} onClick={() => set('pacientesAltos')(false)}>Hasta 1.000</button>
            <button type="button" aria-pressed={r.pacientesAltos} className={r.pacientesAltos ? 'is-on' : ''} onClick={() => set('pacientesAltos')(true)}>Más de 1.000</button>
          </div>
        </fieldset>

        <fieldset className="cmp-fs">
          <legend><span className="cmp-n">2</span>¿Qué quieres resolver?</legend>
          <p className="cmp-help">Elige todo lo que te pase hoy. Puedes dejarlo en blanco.</p>
          <div className="cmp-chips">
            {PROBLEMAS.map((p) => <Chip key={p.id} icon={p.icon} on={r.problemas.includes(p.id)} onClick={() => alternar('problemas', p.id)}>{p.titulo}</Chip>)}
          </div>
        </fieldset>

        <fieldset className="cmp-fs">
          <legend><span className="cmp-n">3</span>¿Algo imprescindible?</legend>
          <div className="cmp-chips">
            {IMPRESCINDIBLES.map((p) => <Chip key={p.id} icon={p.icon} on={r.imprescindibles.includes(p.id)} onClick={() => alternar('imprescindibles', p.id)}>{p.label}</Chip>)}
          </div>
        </fieldset>
        {cambiado && <button type="button" className="cmp-reset" onClick={() => setR(INICIAL)}><RotateCcw size={15} />Empezar de nuevo</button>}

        {/* Celular y tablet: el resultado queda abajo, así que esta barra muestra la recomendación mientras respondes */}
        <div className={`cmp-mini is-${rec.plan.id}`} aria-hidden="true">
          <span className="cmp-mini-dot" />
          <span className="cmp-mini-txt"><small>Te conviene</small><span><b key={rec.plan.id}>{rec.plan.name}</b> · {usd(rec.total)}/mes</span></span>
          <button type="button" tabIndex={-1} onClick={verResultado}>Ver por qué <ArrowDown size={14} /></button>
        </div>
      </div>

      <aside ref={resRef} className={`cmp-card cmp-res is-${rec.plan.id}`} aria-live="polite">
        <div className="cmp-res-glow" aria-hidden="true" />
        <p className="cmp-kicker"><Sparkles size={14} aria-hidden="true" />Te conviene</p>
        <h3 key={rec.plan.id} className="cmp-res-plan">{rec.plan.name}</h3>
        <p className="cmp-res-price"><b>$<Tween valor={rec.total} /></b><span>USD / mes{anual ? ', facturado anual' : ''}</span></p>
        {(rec.costoU > 0 || rec.costoS > 0) && (
          <p className="cmp-res-break">
            Plan {usd(rec.base)}{rec.costoU > 0 && <> + {fmtNum(rec.uExtra)} usuarios {usd(rec.costoU)}</>}{rec.costoS > 0 && <> + {fmtNum(rec.sExtra)} sedes {usd(rec.costoS)}</>}
          </p>
        )}
        {reqs.length > 0 && (
          <div className="cmp-cover">
            <span>Cubre <b>{rec.cubiertos.length} de {reqs.length}</b> herramientas que necesitas</span>
            <span className="cmp-bar"><i style={{ width: `${rec.cobertura * 100}%` }} /></span>
          </div>
        )}
        <ul className="cmp-why">
          {razones.map((x) => (
            <li key={x.texto} className={`is-${x.tipo}`}>
              <span aria-hidden="true">{x.tipo === 'no' ? <X size={12} strokeWidth={3} /> : x.tipo === 'mas' ? <Plus size={12} strokeWidth={3} /> : <Check size={12} strokeWidth={3} />}</span>
              {x.texto}
            </li>
          ))}
        </ul>
        {!reqs.length && <p className="cmp-tip">Marca qué quieres resolver (paso 2) y afinamos la recomendación.</p>}
        {alt && (
          <p className="cmp-alt">
            <b>¿Prefieres partir más simple?</b> {alt.plan.name} cubre {alt.cubiertos.length} de {reqs.length} por {usd(alt.total)}/mes. Le faltaría: {alt.faltan.slice(0, 3).map((f) => f.nombre).join(', ')}{alt.faltan.length > 3 ? '…' : '.'}
          </p>
        )}
        {ia.length > 0 && (
          <p className="cmp-ia">
            <Sparkles size={14} aria-hidden="true" /> Opcional con IA: {ia.map((m) => (m.precio != null ? `${m.nombre} (+${usd(m.precio)}/mes ${m.unidad})` : `${m.nombre} (desde ${m.desde})`)).join(' · ')}
          </p>
        )}
        <div className="cmp-res-actions">
          <a className="cmp-btn" {...enlace(mensaje, `Plan ${rec.plan.name} — consulta desde el comparador`)}>Quiero el plan {rec.plan.name} <ArrowUpRight size={17} aria-hidden="true" /></a>
          {rec.i > 0 && <button type="button" className="cmp-btn is-ghost" onClick={() => onComparar(rec.i - 1, rec.i)}>Ver qué suma vs {PLANES[rec.i - 1].name}</button>}
        </div>

        <div className="cmp-all">
          <p className="cmp-label">Así quedan los 3 planes para tu centro</p>
          <ul>
            {porPlan.map((p) => (
              <li key={p.plan.id} className={`cmp-all-row is-${p.plan.id}${p.i === rec.i ? ' is-rec' : ''}${p.valido ? '' : ' is-off'}`}>
                <span className="cmp-all-name">{p.plan.name}</span>
                <span className="cmp-all-bar"><i style={{ width: `${Math.max(8, (p.total / maxTotal) * 100)}%` }} /></span>
                <span className="cmp-all-val">
                  {p.bloqueos.length ? <em>No alcanza</em> : p.faltan.length ? <em>{p.faltan.length === 1 ? 'Le falta 1' : `Le faltan ${p.faltan.length}`}</em> : <>{usd(p.total)}<small>/mes</small></>}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </div>
  );
}

// ── 2) ¿Tiene lo que busco? ───────────────────────────────────────────────────
function Buscador() {
  const [q, setQ] = useState('');
  const [grupo, setGrupo] = useState(GRUPOS[0].id);
  const [todos, setTodos] = useState(false);
  const resultados = useMemo(() => buscar(q), [q]);
  const activa = q.trim().length >= 2;
  const lista = activa ? resultados : delGrupo(grupo);
  const visibles = activa && !todos ? lista.slice(0, 6) : lista;
  const inputId = useId();

  return (
    <div className="cmp-search">
      <div className="cmp-search-top">
        <label className="cmp-search-box" htmlFor={inputId}>
          <Search size={20} aria-hidden="true" />
          <span className="cmp-sr">Buscar una funcionalidad</span>
          <input id={inputId} type="search" value={q} autoComplete="off" placeholder="Escribe lo que necesitas: WhatsApp, recetas, boletas…"
            onChange={(e) => { setQ(e.target.value); setTodos(false); }} />
          {q && <button type="button" className="cmp-search-clear" onClick={() => setQ('')} aria-label="Borrar búsqueda"><X size={16} /></button>}
        </label>
        <div className="cmp-sugs">
          <span>Prueba con</span>
          {SUGERENCIAS.map((s) => <button key={s} type="button" className={norm(q) === norm(s) ? 'is-on' : ''} onClick={() => { setQ(s); setTodos(false); }}>{s}</button>)}
        </div>
      </div>

      {activa ? (
        <p className="cmp-count" role="status">{resultados.length ? <><b>{resultados.length}</b> {resultados.length === 1 ? 'resultado' : 'resultados'} para «{q.trim()}»</> : <>No encontramos «{q.trim()}».</>}</p>
      ) : (
        <div className="cmp-groups" role="group" aria-label="Explorar por módulo">
          {GRUPOS.map((g) => <button key={g.id} type="button" aria-pressed={grupo === g.id} className={grupo === g.id ? 'is-on' : ''} onClick={() => setGrupo(g.id)}><Ico n={g.icon} s={15} />{g.label}</button>)}
        </div>
      )}

      {activa && !resultados.length ? (
        <div className="cmp-empty">
          <p>Prueba con otra palabra o escríbenos: te contamos si Zensya lo tiene.</p>
          <a className="cmp-btn is-ghost" {...enlace(`Hola, quería saber si Zensya tiene: ${q.trim()}`, 'Consulta de funcionalidad')}>Preguntar por «{q.trim()}»<ArrowUpRight size={16} aria-hidden="true" /></a>
        </div>
      ) : (
        <ul className="cmp-list" key={activa ? `q-${q}` : `g-${grupo}`}>
          {visibles.map((e, i) => <Item key={e.id} e={e} q={activa ? q : ''} i={i} conModulo={activa} />)}
        </ul>
      )}
      {activa && lista.length > visibles.length && (
        <button type="button" className="cmp-more" onClick={() => setTodos(true)}>Ver los {lista.length} resultados</button>
      )}
    </div>
  );
}

// ── 3) Compara dos planes ─────────────────────────────────────────────────────
const DUELOS = [[0, 1], [1, 2], [0, 2]];

function Duelo({ ciclo, par, setPar }) {
  const [a, b] = par;
  const c = useMemo(() => comparar(a, b, ciclo), [a, b, ciclo]);
  const lo = PLANES[c.lo], hi = PLANES[c.hi];
  const precio = (p) => (ciclo === 'yearly' ? p.yearlyPrice : p.monthlyPrice);
  const [verComunes, setVerComunes] = useState(false);
  useEffect(() => setVerComunes(false), [a, b]);

  return (
    <div className="cmp-vs">
      <div className="cmp-vs-pick" role="radiogroup" aria-label="Planes a comparar">
        {DUELOS.map(([x, y]) => {
          const on = (x === c.lo && y === c.hi);
          return (
            <button key={`${x}-${y}`} type="button" role="radio" aria-checked={on} className={on ? 'is-on' : ''} onClick={() => setPar([x, y])}>
              {PLANES[x].name} <ArrowLeftRight size={14} aria-hidden="true" /> {PLANES[y].name}
            </button>
          );
        })}
      </div>

      <div className="cmp-vs-head" key={`${c.lo}-${c.hi}`}>
        {[lo, null, hi].map((p, k) => (p ? (
          <div key={p.id} className={`cmp-card cmp-vs-plan is-${p.id}`}>
            <span className="cmp-vs-tag">{k ? 'Sube a' : 'Partes con'}</span>
            <h3>{p.name}</h3>
            <p className="cmp-vs-price"><b>{usd(precio(p))}</b><span>/mes</span></p>
            <p className="cmp-vs-desc">{p.description}</p>
          </div>
        ) : (
          <div key="delta" className="cmp-vs-delta" aria-label={`${hi.name} cuesta ${usd(c.dif)} más al mes`}>
            <span>+{usd(c.dif)}</span><small>al mes</small>
          </div>
        )))}
      </div>

      <div className="cmp-vs-body" key={`b-${c.lo}-${c.hi}`}>
        <section className="cmp-card cmp-vs-sec" style={{ '--i': 0 }}>
          <h4><Ico n="TrendingUp" s={18} />Más capacidad</h4>
          <ul className="cmp-vs-rows">
            {c.capacidad.map((x) => (
              <li key={x.nombre}>
                <span className="cmp-vs-rname"><Ico n={x.icon} s={16} />{x.nombre}</span>
                <span className="cmp-vs-change"><s>{x.de}</s><ArrowRight size={14} aria-label="pasa a" /><b>{x.a}</b></span>
              </li>
            ))}
          </ul>
        </section>

        <section className="cmp-card cmp-vs-sec is-wide" style={{ '--i': 1 }}>
          <h4><Ico n="PlusCircle" s={18} />{c.nuevas} funcionalidades nuevas en {hi.name}</h4>
          <div className="cmp-vs-mods">
            {c.suma.map((g) => (
              <div key={g.modulo.id} className="cmp-vs-mod">
                <p className="cmp-label">{g.modulo.label}</p>
                <ul className="cmp-tags">
                  {g.items.map((it) => <li key={it.id} title={it.desc}><Ico n={it.icon} s={14} />{it.name}{it.valor && <small>{it.valor}</small>}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {(c.mejoras.length > 0 || c.soporte.length > 0) && (
          <section className="cmp-card cmp-vs-sec" style={{ '--i': 2 }}>
            <h4><Ico n="Rocket" s={18} />Lo que mejora</h4>
            <ul className="cmp-vs-rows">
              {[...c.mejoras, ...c.soporte].map((x) => (
                <li key={x.nombre}>
                  <span className="cmp-vs-rname">{x.icon && <Ico n={x.icon} s={16} />}{x.nombre}</span>
                  <span className="cmp-vs-change"><s>{x.de}</s><ArrowRight size={14} aria-label="pasa a" /><b>{x.a}</b></span>
                </li>
              ))}
            </ul>
            {(c.ia.length > 0 || c.descuentoIA > 0) && (
              <p className="cmp-vs-ia"><Sparkles size={14} aria-hidden="true" />{c.ia.length > 0 && <>Puedes sumar {c.ia.join(', ')}. </>}{c.descuentoIA > 0 && <>Módulos de IA con {c.descuentoIA * 100}% de descuento.</>}</p>
            )}
          </section>
        )}

        <section className="cmp-vs-common" style={{ '--i': 3 }}>
          <button type="button" aria-expanded={verComunes} onClick={() => setVerComunes((v) => !v)}>
            <Check size={15} strokeWidth={3} aria-hidden="true" />{c.comunes.length} funcionalidades ya vienen en los dos
            <span className={`cmp-caret${verComunes ? ' is-open' : ''}`} aria-hidden="true">▾</span>
          </button>
          {verComunes && <ul className="cmp-tags is-muted">{c.comunes.map((it) => <li key={it.nombre}><Ico n={it.icon} s={14} />{it.nombre}</li>)}</ul>}
        </section>
      </div>

      <div className="cmp-vs-actions">
        <a className="cmp-btn" {...enlace(planMessage(hi, ciclo), `Plan ${hi.name}`)}>Elegir {hi.name}<ArrowUpRight size={17} aria-hidden="true" /></a>
        <a className="cmp-btn is-ghost" {...enlace(planMessage(lo, ciclo), `Plan ${lo.name}`)}>Me quedo con {lo.name}</a>
      </div>
    </div>
  );
}

// ── Contenedor con pestañas ───────────────────────────────────────────────────
const TABS = [
  { id: 'encuentra', label: 'Encuentra tu plan', corto: 'Tu plan', icon: 'Compass' },
  { id: 'busca', label: '¿Tiene lo que busco?', corto: 'Buscar', icon: 'Search' },
  { id: 'compara', label: 'Compara dos planes', corto: 'Comparar', icon: 'ArrowLeftRight' },
];

export default function Comparador({ ciclo = 'monthly', id = 'comparador', titulo = 'h2' }) {
  const [tab, setTab] = useState('encuentra');
  const [par, setPar] = useState([0, 1]);
  const raiz = useRef(null);
  const T = titulo;
  const irAComparar = (a, b) => {
    setPar([a, b]); setTab('compara');
    const el = raiz.current;
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - (window.innerWidth < 810 ? 80 : 110), behavior: reducido() ? 'auto' : 'smooth' });
  };
  const teclas = (e) => {
    const i = TABS.findIndex((t) => t.id === tab);
    const n = e.key === 'ArrowRight' ? (i + 1) % TABS.length : e.key === 'ArrowLeft' ? (i - 1 + TABS.length) % TABS.length : null;
    if (n == null) return;
    e.preventDefault(); setTab(TABS[n].id);
    document.getElementById(`${id}-tab-${TABS[n].id}`)?.focus();
  };

  return (
    <section className="cmp" id={id} ref={raiz} data-fx-inview={BLOQUE} aria-labelledby={`${id}-t`}>
      <header className="cmp-head">
        <span className="cmp-eyebrow"><ArrowLeftRight size={14} aria-hidden="true" />Compara sin enredos</span>
        <T className="cmp-title" id={`${id}-t`}>¿Qué plan es <span>para ti?</span></T>
        <p className="cmp-sub">Responde 3 preguntas, busca lo que necesitas o compara dos planes. Sin tablas eternas.</p>
      </header>

      <div className="cmp-tabs" role="tablist" aria-label="Formas de comparar" onKeyDown={teclas}>
        {TABS.map((t) => (
          <button key={t.id} id={`${id}-tab-${t.id}`} type="button" role="tab" aria-selected={tab === t.id} aria-controls={`${id}-panel`} tabIndex={tab === t.id ? 0 : -1}
            className={tab === t.id ? 'is-on' : ''} onClick={() => setTab(t.id)}>
            <Ico n={t.icon} s={17} /><span className="cmp-tab-l">{t.label}</span><span className="cmp-tab-s">{t.corto}</span>
          </button>
        ))}
        <span className="cmp-tabs-ink" style={{ '--t': TABS.findIndex((t) => t.id === tab) }} aria-hidden="true" />
      </div>

      <div className="cmp-panel" id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-tab-${tab}`} key={tab}>
        {tab === 'encuentra' && <Recomendador ciclo={ciclo} onComparar={irAComparar} />}
        {tab === 'busca' && <Buscador />}
        {tab === 'compara' && <Duelo ciclo={ciclo} par={par} setPar={setPar} />}
      </div>
    </section>
  );
}
