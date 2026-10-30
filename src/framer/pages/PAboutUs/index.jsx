// Página "Soluciones" (/soluciones; /about-us redirige aquí). Misma estética, navbar y footer que la Home.
// Secciones: hero · explorador de funcionalidades (app con mini-demos animadas) · un día con Zensya · mosaico de todas las funcionalidades.
// Los módulos y funcionalidades viven en funcionalidades-data.js; las mini-demos en ./Demos.jsx.
import { useCallback, useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import * as Icons from 'lucide-react';
import FramerPage from '../../FramerPage';
import '../PHome/page.css';
import '../../demo/demo.css';
import './nosotros.css';
import './explorador.css';
import './problemas.css';
import SvgSprite from '../PHome/sections/SvgSprite';
import NavbarDesktop1 from '../PHome/sections/NavbarDesktop1';
import NavbarDesktop from '../PHome/sections/NavbarDesktop';
import Desktop from '../PHome/sections/Desktop';
import Phone from '../PHome/sections/Phone';
import Tablet from '../PHome/sections/Tablet';
import Demo from './Demos';
import { MODULOS, TODAS, PROBLEMAS, ESTADISTICAS } from '../../funcionalidades-data';

const TEXT_FX = '{"text":true,"trigger":"appear","initial":{"opacity":0,"y":10,"blur":5},"transition":{"type":"spring","stiffness":80,"damping":30,"mass":1,"delay":0.2},"stagger":0.1}';
const TEXT_FX_VIEW = TEXT_FX.replace('"appear"', '"inview"');
// Animaciones con el mismo motor y los mismos resortes que la Home (fx.js, valores medidos en el sitio de Framer):
// BLOQUE = textos, botones e imágenes (suben 150px) · TARJETA = tarjetas y grupos (suben 100px).
const BLOQUE = (delay = 0) => JSON.stringify({ initial: { opacity: 0, y: 150 }, transition: { type: 'spring', stiffness: 70, damping: 25, mass: 2, delay } });
const TARJETA = (delay = 0) => JSON.stringify({ initial: { opacity: 0, y: 100 }, transition: { type: 'spring', stiffness: 80, damping: 30, mass: 2, delay } });
const words = (t) => t.split(' ').flatMap((w, i) => [i ? ' ' : null, <span key={i} style={{ display: 'inline-block' }}>{w}</span>]);
// Igual que los títulos de la Home: cada palabra parte oculta desde el HTML (transparente, desenfocada y 10px abajo),
// así al cargar no se ve el texto completo antes de que fx.js lo anime palabra por palabra.
const PALABRA_OCULTA = { display: 'inline-block', opacity: 0.001, filter: 'blur(5px)', transform: 'translateY(10px)' };
const wordsOcultas = (t) => sinMovimiento() ? words(t) : t.split(' ').flatMap((w, i) => [i ? ' ' : null, <span key={i} style={PALABRA_OCULTA}>{w}</span>]);
const AUTO_MS = 7000;

const Icono = ({ name, size = 22, sw = 1.8 }) => {
  const C = Icons[name] || Icons.Sparkles;
  return <C size={size} strokeWidth={sw} aria-hidden="true" />;
};


const Spark = ({ size = 120, className = '' }) => (
  <svg className={`nx-spark ${className}`} width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
    <path d="M22.54 3.84a1.5 1.5 0 0 1 2.82 0l1.43 3.9a20.3 20.3 0 0 0 12.36 12.37l3.9 1.43a1.5 1.5 0 0 1 0 2.82l-3.9 1.43a20.3 20.3 0 0 0-12.36 12.36l-1.43 3.9a1.5 1.5 0 0 1-2.82 0l-1.43-3.9A20.3 20.3 0 0 0 8.75 25.79l-3.91-1.43a1.5 1.5 0 0 1 0-2.82l3.91-1.43A20.3 20.3 0 0 0 21.1 7.75l1.43-3.91Z" fill="var(--fx-accent)" />
  </svg>
);

function useInView(ref, threshold = 0.25) {
  const [v, setV] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return undefined;
    const io = new IntersectionObserver(([e]) => setV(e.isIntersecting), { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, threshold]);
  return v;
}

function Contador({ to }) {
  const ref = useRef(null); const on = useInView(ref, 0.6);
  const [v, setV] = useState(typeof to === 'number' ? 0 : to);
  useEffect(() => {
    if (typeof to !== 'number' || !on) return undefined;
    let raf; const t0 = performance.now();
    const tick = (t) => { const k = Math.min(1, (t - t0) / 1200); setV(Math.round(to * (1 - (1 - k) ** 3))); if (k < 1) raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [to, on]);
  return <strong ref={ref}>{v}</strong>;
}

// Texto que entra palabra por palabra (fade + 10px + desenfoque), como los títulos de la Home
function Palabras({ texto, base = 0.2, paso = 0.1 }) {
  return texto.split(" ").flatMap((w, i) => [i ? " " : null, <span key={i} className="tw" style={{ "--tw-d": `${base + i * paso}s` }}>{w}</span>]);
}

function SectionHead({ tag, title, sub, center }) {
  return (
    <div className={`nx-head${center ? ' is-center' : ''}`}>
      <div className="fx-int-tag nx-tag" data-fx-inview={TEXT_FX_VIEW}><p className="framer-text">{words(tag)}</p></div>
      <h2 className="nx-h2" data-fx-inview={TEXT_FX_VIEW}>{typeof title === 'string' ? words(title) : title}</h2>
      {sub && <p className="nx-sub" data-fx-inview={BLOQUE(0.2)}>{sub}</p>}
    </div>
  );
}

// Aparición al hacer scroll: la sección recibe .is-in una sola vez cuando su borde superior pasa el 80% de la pantalla
// (equivale a ~20% de pantalla ocupada; un umbral por proporción falla en secciones más altas que la pantalla)
// y sus elementos .rv entran con fade + 20px, con el desfase que indique --d.
function useUnaVez(ref) {
  const [visto, setVisto] = useState(() => sinMovimiento());
  useEffect(() => {
    if (visto || !ref.current) return undefined;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisto(true); io.disconnect(); } }, { rootMargin: '0px 0px -20% 0px' });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [ref, visto]);
  return visto;
}

// ---------------- Hero ----------------
const FLOTANTES = [
  ['BadgeCheck', 'Cita confirmada', 'Carla · mañana 10:30'],
  ['Mic', 'Nota clínica lista', 'Generada con IA'],
  ['ReceiptText', 'Boleta emitida', '$47.000 · enviada'],
  ['Calculator', 'Honorarios listos', 'Cierre de mes · sin planillas'],
];

function Hero({ irA }) {
  return (
    <header className="nx-hero">
      <div className="nx-hero-text">
        <div className="fx-int-tag nx-tag" data-fx-inview={TEXT_FX}><p className="framer-text">{wordsOcultas('Soluciones')}</p></div>
        <h1 className="nx-h1" data-fx-inview={TEXT_FX}>{wordsOcultas('Lo que tu equipo hoy recuerda,')}{' '}<br />{wordsOcultas('Zensya lo hace solo')}</h1>
        <p className="nx-sub" data-fx-inview={BLOQUE(0.2)}>Agenda, ficha clínica, caja, honorarios, mensajes e inteligencia artificial trabajando juntos. Confirmar horas, responder mensajes, cuadrar la caja y calcular honorarios deja de depender de la memoria de alguien.</p>
        <div className="nx-hero-actions" data-fx-inview={BLOQUE(0.35)}>
          <a className="nx-btn" href="#explorar" onClick={(e) => { e.preventDefault(); irA(null); }}>Explorar funcionalidades <Icons.ArrowDown size={18} aria-hidden="true" /></a>
          <a className="nx-btn is-ghost" href="/contact-us">Solicitar demo</a>
        </div>
        <div className="nx-stats">
          {ESTADISTICAS.map((s, i) => <div key={s.etiqueta} className="nx-stat" data-fx-inview={TARJETA(0.5 + i * 0.15)}><Contador to={s.valor} /><span>{s.etiqueta}</span></div>)}
        </div>
      </div>
      <div className="nx-orbit" data-fx-inview={BLOQUE(0.3)} aria-hidden="true">
        <span className="nx-ring" /><span className="nx-ring is-2" />
        <Spark size={170} className="is-hero" />
        {FLOTANTES.map(([ic, t, s], i) => (
          <div key={t} className={`nx-float is-${i}`}>
            <span className="nx-float-ico"><Icono name={ic} size={18} sw={2} /></span>
            <span><b>{t}</b><small>{s}</small></span>
          </div>
        ))}
      </div>
    </header>
  );
}

// ---------------- ¿Qué te quita más tiempo hoy? ----------------
// sel.prob = id de un problema, o '_f' cuando se abre una funcionalidad suelta desde el mosaico.
const porId = Object.fromEntries(TODAS.map((f) => [f.id, f]));
const problemaDe = (sel) => (sel.prob === '_f'
  ? { id: '_f', titulo: porId[sel.item].mod.label, resultado: porId[sel.item].logro, items: [sel.item] }
  : PROBLEMAS.find((p) => p.id === sel.prob));

const sinMovimiento = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

// Reparte los pasos en filas ordenadas: hasta 4 en una fila; si son más, dos filas (la primera con la mitad redondeada hacia arriba)
const enFilas = (ids) => {
  if (ids.length <= 4) return [ids];
  const corte = Math.ceil(ids.length / 2);
  return [ids.slice(0, corte), ids.slice(corte)];
};

function Problemas({ sel, setSel, auto, setAuto, boxRef }) {
  const prob = problemaDe(sel);
  const idx = Math.max(0, prob.items.indexOf(sel.item));
  const visible = useInView(boxRef, 0.3);
  const corriendo = auto && visible && prob.items.length > 1;

  // Lo que se ve en pantalla: al cambiar de problema, lo anterior sale (300ms) y luego entra lo nuevo
  const [vista, setVista] = useState({ prob, idx });
  const [saliendo, setSaliendo] = useState(false);
  const [cambiando, setCambiando] = useState(false); // cambio de paso dentro del mismo problema
  const claveVista = `${prob.id}:${prob.id === '_f' ? sel.item : ''}`;
  const claveActual = `${vista.prob.id}:${vista.prob.id === '_f' ? vista.prob.items[0] : ''}`;
  useEffect(() => {
    if (claveVista === claveActual) {
      // mismo problema: si cambió el paso, el contenido actual se desvanece antes de mostrar el nuevo
      if (idx === vista.idx || sinMovimiento()) { setVista({ prob, idx }); return undefined; }
      setCambiando(true);
      const t = setTimeout(() => { setVista({ prob, idx }); setCambiando(false); }, 280);
      return () => clearTimeout(t);
    }
    if (sinMovimiento()) { setVista({ prob, idx }); return undefined; }
    setSaliendo(true);
    const t = setTimeout(() => { setVista({ prob, idx }); setSaliendo(false); }, 300);
    return () => clearTimeout(t);
  }, [claveVista, idx]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!corriendo) return undefined;
    const t = setTimeout(() => setSel({ prob: prob.id, item: prob.items[(idx + 1) % prob.items.length] }), AUTO_MS);
    return () => clearTimeout(t);
  }, [corriendo, prob, idx, setSel]);

  const elegirProblema = (p) => { setAuto(true); setSel({ prob: p.id, item: p.items[0] }); };
  const elegirSolucion = (id) => { setAuto(false); setSel({ prob: prob.id, item: id }); };

  const vp = vista.prob;
  const item = porId[vp.items[vista.idx]] || porId[vp.items[0]];
  let n = 0; // índice global del paso, para el desfase de la animación

  return (
    <div className="np" ref={boxRef}>
      <div className="np-problems" role="tablist" aria-label="Problemas frecuentes">
        {PROBLEMAS.map((p, i) => (
          <button key={p.id} type="button" role="tab" aria-selected={p.id === prob.id} data-fx-inview={TARJETA((i % 4) * 0.15 + Math.floor(i / 4) * 0.15)}
            className={`np-problem${p.id === prob.id ? ' is-on' : ''}`} onClick={() => elegirProblema(p)}>
            <span className="np-problem-ico"><Icono name={p.icon} size={20} sw={1.8} /></span>
            <span>{p.titulo}</span>
          </button>
        ))}
      </div>

      <div data-fx-inview={BLOQUE(0.2)}><div className={`np-answer${saliendo ? ' is-leaving' : ''}`}>
        <div className="np-answer-head" key={`h-${claveActual}`}>
          <p className="np-kicker"><Icons.Sparkles size={15} aria-hidden="true" />{vp.id === '_f' ? vp.titulo : 'Zensya lo resuelve con'}</p>
          <div className="np-steps" role="tablist" aria-label="Soluciones">
            {enFilas(vp.items).map((fila, r) => (
              <div className="np-row" key={r}>
                {fila.map((id, j) => {
                  const k = n++;
                  const i = vp.items.indexOf(id);
                  return [
                    j > 0 && <span key={`l-${id}`} className={`np-link${i <= vista.idx ? ' is-done' : ''}`} style={{ '--d': `${k * 0.1}s` }} aria-hidden="true" />,
                    <button key={id} type="button" role="tab" aria-selected={i === vista.idx} style={{ '--d': `${k * 0.1}s` }}
                      className={`np-step${i === vista.idx ? ' is-on' : ''}${i < vista.idx ? ' is-done' : ''}`} onClick={() => elegirSolucion(id)}>
                      <span className="np-step-n">{i + 1}</span><span className="np-step-t">{porId[id].name}</span>
                      {i === vista.idx && corriendo && !saliendo && <span className="np-step-bar" key={sel.item} style={{ animationDuration: `${AUTO_MS}ms` }} />}
                    </button>,
                  ];
                })}
              </div>
            ))}
          </div>
        </div>

        <div className={`ne-view${cambiando ? ' is-leaving' : ''}`} key={`${claveActual}-${item.id}`}>
          <div className="ne-copy">
            <span className="ne-ico"><Icono name={item.icon} size={22} sw={1.8} /></span>
            <h3 className="ne-name"><Palabras texto={item.name} /></h3>
            {item.roles?.length > 0 && <p className="ne-roles"><Icons.Users size={14} aria-hidden="true" />Le sirve a: {item.roles.join(' · ')}</p>}
            <p className="ne-long">{item.long}</p>
            <ul className="ne-points">
              {item.puntos.map((p) => <li key={p}><Icons.Check size={16} strokeWidth={2.4} aria-hidden="true" />{p}</li>)}
            </ul>
            <p className="np-result"><Icons.TrendingUp size={16} aria-hidden="true" />{vp.resultado}</p>
          </div>
          <div className="ne-stage"><Demo d={item.demo} /></div>
        </div>
      </div></div>
    </div>
  );
}

// ---------------- Mosaico ----------------
// Módulos por columna, repartidos para que las 4 columnas tengan un alto parecido
const MOSAICO_COLUMNAS = [['pacientes'], ['operaciones', 'conectividad'], ['clinica', 'crm'], ['ia', 'fidelizacion']];

function Mosaico({ irA }) {
  const ref = useRef(null); const on = useInView(ref, 0.15);
  const visto = useUnaVez(ref);
  const [brillo, setBrillo] = useState([3, 12, 26]);
  const [filtro, setFiltro] = useState('todas');
  useEffect(() => {
    if (!on || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined;
    const id = setInterval(() => setBrillo(Array.from({ length: 3 }, () => Math.floor(Math.random() * TODAS.length))), 1600);
    return () => clearInterval(id);
  }, [on]);
  return (
    <section className={`nx-section nx-reveal${visto ? ' is-in' : ''}`} ref={ref}>
      <SectionHead center tag="Todo en un lugar" title={`${TODAS.length} tareas que tu equipo deja de hacer a mano`} sub="Ordenadas por módulo. Toca cualquiera para ver cómo funciona." />
      <div className="nx-filters" data-fx-inview={BLOQUE(0.2)} role="tablist" aria-label="Filtrar por módulo">
        {[{ id: 'todas', corto: 'Todas' }, ...MODULOS].map((m) => (
          <button key={m.id} type="button" role="tab" aria-selected={filtro === m.id} className={`nx-filter${filtro === m.id ? ' is-on' : ''}`} onClick={() => setFiltro(m.id)}>
            {m.nuevo && <Icons.Sparkles size={13} aria-hidden="true" />}{m.corto}
          </button>
        ))}
      </div>
      {/* Agrupado por módulo en 4 columnas de alto parecido; cada módulo lista sus funcionalidades en filas compactas */}
      <div className={`nx-mosaic${visto ? ' is-on' : ''}`}>
        {MOSAICO_COLUMNAS.map((col, c) => (
          <div key={c} className="nx-mosaic-col">
            {col.map((id, k) => {
              const m = MODULOS.find((x) => x.id === id);
              const dim = filtro !== 'todas' && m.id !== filtro;
              const items = TODAS.filter((f) => f.mod.id === m.id);
              return (
                <div key={m.id} className={`nx-mod${dim ? ' is-dim' : ''}${m.nuevo ? ' is-ia' : ''}`} data-fx-inview={TARJETA((c + k) * 0.08)}>
                  <p className="nx-mod-head"><Icono name={m.icon} size={18} sw={1.8} /><b>{m.label}</b><span>{items.length}</span></p>
                  <ul>
                    {items.map((f) => (
                      <li key={f.id}>
                        <button type="button" className={`nx-tile${brillo.includes(TODAS.indexOf(f)) && filtro === 'todas' ? ' is-glow' : ''}`}
                          onClick={() => irA(f.id)} tabIndex={dim ? -1 : 0}>
                          <Icono name={f.icon} size={16} sw={1.8} />
                          <span>{f.name}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        ))}
      </div>
      <div className="nx-mosaic-card" data-fx-inview={TARJETA(0.3)}>
        <img src="/framer-assets/zensya-mark.png" alt="" />
        <b>Lo operativo, resuelto. Tu equipo, con los pacientes.</b>
        <a className="nx-btn" href="/contact-us">Solicitar demo</a>
      </div>
    </section>
  );
}

function Contenido() {
  const { hash } = useLocation();
  const [sel, setSel] = useState({ prob: PROBLEMAS[0].id, item: PROBLEMAS[0].items[0] });
  const [auto, setAuto] = useState(true);
  const boxRef = useRef(null);
  const explorarRef = useRef(null);
  const explorarVisto = useUnaVez(explorarRef);

  // Abre un problema (#telefono) o una funcionalidad (#notas-ia): si la resuelve algún problema se muestra dentro de él
  const irA = useCallback((id) => {
    const p = id && (PROBLEMAS.find((x) => x.id === id) || PROBLEMAS.find((x) => x.items.includes(id)));
    if (p) { setSel({ prob: p.id, item: p.items.includes(id) ? id : p.items[0] }); setAuto(false); }
    else if (id && TODAS.some((f) => f.id === id)) { setSel({ prob: '_f', item: id }); setAuto(false); }
    const el = boxRef.current; if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - (window.innerWidth < 810 ? 84 : 120);
    window.scrollTo({ top, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const id = decodeURIComponent((hash || '').replace('#', ''));
    if (!id) return undefined;
    const t = setTimeout(() => irA(id), 150);
    return () => clearTimeout(t);
  }, [hash, irA]);

  return (
    <section className="nx" data-framer-name="Soluciones">
      <Hero irA={irA} />
      <section className={`nx-section is-wide nx-reveal${explorarVisto ? ' is-in' : ''}`} id="explorar" ref={explorarRef}>
        <SectionHead center tag="Funcionalidades" title="¿Qué te quita más tiempo hoy?" sub="Elige lo que más te cuesta y te mostramos cómo Zensya se hace cargo, paso a paso." />
        <Problemas sel={sel} setSel={setSel} auto={auto} setAuto={setAuto} boxRef={boxRef} />
      </section>
      <Mosaico irA={irA} />
    </section>
  );
}

export default function PAboutUs() {
  return (
    <FramerPage slug="home" title="Soluciones · Zensya" breakpoints={{ tablet: 'y1d3ms', mobile: '1lq1kow' }}>
      <SvgSprite />
      <div id="main">
        <div data-framer-root className={'framer-C5kXV framer-jZ0Z2 framer-XlBxb framer-gfeq5 framer-evy3j framer-0hgPJ framer-Ip3pK framer-72rtr7'} style={{ minHeight: '100vh', width: 'auto' }}>
          <Contenido />
          <NavbarDesktop1 />
          <NavbarDesktop />
          <Desktop />
          <Phone />
          <Tablet />
        </div>
      </div>
    </FramerPage>
  );
}
