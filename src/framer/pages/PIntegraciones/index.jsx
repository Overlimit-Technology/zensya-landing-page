// Página "Integraciones" (Ver más). Usa la misma navbar y footer que Contacto,
// y el mismo sistema visual que la sección de Integraciones de la Home.
import { useMemo, useState } from 'react';
import FramerPage from '../../FramerPage';
import '../PContactUs/page.css';
import SvgSprite from '../PContactUs/sections/SvgSprite';
import NavbarDesktop1 from '../PContactUs/sections/NavbarDesktop1';
import NavbarDesktop from '../PContactUs/sections/NavbarDesktop';
import Desktop from '../PContactUs/sections/Desktop';
import Phone from '../PContactUs/sections/Phone';
import Tablet from '../PContactUs/sections/Tablet';
import { CATEGORIAS, INTEGRACIONES } from '../../integraciones-data';

const SPRING = '{"initial":{"opacity":0,"y":150},"transition":{"type":"spring","stiffness":70,"damping":25,"mass":2,"delay":0}}';
const SPRING_LATE = '{"initial":{"opacity":0,"y":150},"transition":{"type":"spring","stiffness":70,"damping":25,"mass":2,"delay":0.15}}';
const TEXT_FX = '{"text":true,"trigger":"inview","initial":{"opacity":0,"y":10,"blur":5},"transition":{"type":"spring","stiffness":80,"damping":30,"mass":1,"delay":0.2},"stagger":0.1}';

const words = (t) => t.split(' ').map((w, i) => <span key={i} style={{ display: 'inline-block' }}>{w}{' '}</span>);
const catLabel = Object.fromEntries(CATEGORIAS.map((c) => [c.id, c.label]));
const norm = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

function Logo({ it }) {
  const src = (f) => `/framer-assets/${f}`;
  return (
    <span className={`fx-int-icon${it.wide ? ' is-wide' : ''}`}>
      <img className={it.logoDark ? 'is-light' : undefined} src={src(it.logo)} alt="" loading="lazy" decoding="async" />
      {it.logoDark && <img className="is-dark" src={src(it.logoDark)} alt="" loading="lazy" decoding="async" />}
      {it.mono && <img className="is-mono" src={src(it.mono)} alt="" loading="lazy" decoding="async" />}
    </span>
  );
}

function Catalogo() {
  const [cat, setCat] = useState('todas');
  const [q, setQ] = useState('');
  const lista = useMemo(() => {
    const nq = norm(q.trim());
    return INTEGRACIONES.filter((it) => (cat === 'todas' || it.cat === cat)
      && (!nq || norm(`${it.name} ${it.desc} ${catLabel[it.cat]}`).includes(nq)));
  }, [cat, q]);

  return (
    <section className="framer-sfl4he fx-ip" data-framer-name="Integraciones">
      <div className="fx-int-head" data-fx-inview={SPRING}>
        <div className="fx-int-head-text">
          <div className="fx-int-tag" data-fx-inview={TEXT_FX}>
            <p className="framer-text">{words('Integraciones')}</p>
          </div>
          <h1 className="fx-int-title">Todas tus herramientas,{' '}<br />conectadas a Zensya</h1>
          <p className="fx-int-sub">Licencias, recetas, pagos, agenda y mensajería trabajando juntos, sin copiar datos a mano.</p>
        </div>
        <svg className="fx-int-spark" width="120" height="120" viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <path d="M22.54 3.84a1.5 1.5 0 0 1 2.82 0l1.43 3.9a20.3 20.3 0 0 0 12.36 12.37l3.9 1.43a1.5 1.5 0 0 1 0 2.82l-3.9 1.43a20.3 20.3 0 0 0-12.36 12.36l-1.43 3.9a1.5 1.5 0 0 1-2.82 0l-1.43-3.9A20.3 20.3 0 0 0 8.75 25.79l-3.91-1.43a1.5 1.5 0 0 1 0-2.82l3.91-1.43A20.3 20.3 0 0 0 21.1 7.75l1.43-3.91Z" fill="var(--fx-accent)" />
        </svg>
      </div>

      <div className="fx-ip-body" data-fx-inview={SPRING_LATE}>
        <div className="fx-ip-tools">
          <label className="fx-ip-search">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.8" /><path d="m20 20-3.5-3.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
            <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar integración" aria-label="Buscar integración" />
          </label>
          <div className="fx-ip-chips" role="tablist" aria-label="Categorías">
            {[{ id: 'todas', label: 'Todas' }, ...CATEGORIAS].map((c) => (
              <button key={c.id} type="button" role="tab" aria-selected={cat === c.id}
                className={`fx-ip-chip${cat === c.id ? ' is-on' : ''}`} onClick={() => setCat(c.id)}>
                {c.label}
              </button>
            ))}
          </div>
        </div>

        <p className="fx-ip-count">{lista.length} {lista.length === 1 ? 'integración' : 'integraciones'}</p>

        {lista.length ? (
          <div className="fx-ip-grid">
            {lista.map((it) => (
              <article key={it.name} className="fx-int-card is-logo fx-ip-card" tabIndex={0}>
                <Logo it={it} />
                <div className="fx-ip-text">
                  <h3 className="fx-ip-name">{it.name}</h3>
                  <p className="fx-ip-desc">{it.desc}</p>
                </div>
                <span className="fx-ip-cat">{catLabel[it.cat]}</span>
              </article>
            ))}
          </div>
        ) : (
          <p className="fx-ip-empty">No encontramos esa integración. Escríbenos y la evaluamos.</p>
        )}

        <div className="fx-ip-cta">
          <div>
            <h2 className="fx-ip-cta-title">¿No ves la que necesitas?</h2>
            <p className="fx-int-sub">Conectamos Zensya con los sistemas que ya usa tu centro médico.</p>
          </div>
          <a className="fx-ip-cta-btn" href="/contact-us">Solicitar integración <span aria-hidden="true">→</span></a>
        </div>
      </div>
    </section>
  );
}

export default function PIntegraciones() {
  return (
    <FramerPage slug="contact-us" breakpoints={{ tablet: '1ozcxfd', mobile: 'yglk6d' }}>
      <SvgSprite />
      <div id="main">
        <div data-framer-root className={'framer-VglxA framer-jZ0Z2 framer-gfeq5 framer-evy3j framer-0hgPJ framer-1935n7d'} style={{ minHeight: '100vh', width: 'auto' }}>
          <Catalogo />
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
