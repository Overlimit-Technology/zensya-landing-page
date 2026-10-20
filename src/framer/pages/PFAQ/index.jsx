// Página "Preguntas frecuentes" (/preguntas-frecuentes). Usa la misma navbar y footer de la Home.
// Las preguntas se agrupan por categoría en acordeón; un ancla (#id) abre esa pregunta y hace scroll hasta ella.
import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import FramerPage from '../../FramerPage';
import '../PHome/page.css';
import SvgSprite from '../PHome/sections/SvgSprite';
import NavbarDesktop1 from '../PHome/sections/NavbarDesktop1';
import NavbarDesktop from '../PHome/sections/NavbarDesktop';
import Desktop from '../PHome/sections/Desktop';
import Phone from '../PHome/sections/Phone';
import Tablet from '../PHome/sections/Tablet';
import { FAQ_CATEGORIAS } from '../../faq-data';
import FaqItem, { textoPlano } from '../../FaqItem';
import { schemaFaq } from '../../../lib/seo';
import { site } from '../../../lib/site';

const TEXT_FX = '{"text":true,"trigger":"appear","initial":{"opacity":0,"y":10,"blur":5},"transition":{"type":"spring","stiffness":80,"damping":30,"mass":1,"delay":0.2},"stagger":0.1}';
const words = (t) => t.split(' ').flatMap((w, i) => [i ? ' ' : null, <span key={i} style={{ display: 'inline-block' }}>{w}</span>]);
const TODAS = FAQ_CATEGORIAS.flatMap((c) => c.preguntas.map((p) => p.id));
// Datos estructurados FAQPage: Google puede mostrar las preguntas directo en los resultados
const SCHEMA = [schemaFaq(FAQ_CATEGORIAS.flatMap((c) => c.preguntas.map((p) => ({ q: p.q, texto: textoPlano(p.a) }))))];

function scrollToId(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY - (window.innerWidth < 810 ? 90 : 120);
  window.scrollTo({ top, behavior: 'smooth' });
}

function Contenido() {
  const { hash } = useLocation();
  const [abiertas, setAbiertas] = useState(() => new Set());
  const toggle = (id) => setAbiertas((s) => { const n = new Set(s); n.has(id) ? n.delete(id) : n.add(id); return n; });

  // Ancla: abrir la pregunta indicada y llevar la vista hasta ella (después del scroll al inicio que hace FramerPage).
  useEffect(() => {
    const id = decodeURIComponent((hash || '').replace('#', ''));
    if (!id) return;
    if (TODAS.includes(id)) setAbiertas((s) => new Set(s).add(id));
    const t = setTimeout(() => scrollToId(id), 120);
    return () => clearTimeout(t);
  }, [hash]);

  return (
    <section className="fx-faq" data-framer-name="Preguntas frecuentes">
      <div className="fx-int-head fx-faq-head">
        <div className="fx-int-head-text">
          <div className="fx-int-tag" data-fx-inview={TEXT_FX}><p className="framer-text">{words('Preguntas frecuentes')}</p></div>
          <h1 className="fx-int-title">Resolvemos tus dudas{' '}<br />sobre Zensya</h1>
          <p className="fx-int-sub">Agenda, pagos, seguridad, integraciones, soporte y planes: todo lo que necesitas saber antes de empezar.</p>
        </div>
      </div>

      <nav className="fx-faq-cats" aria-label="Categorías">
        {FAQ_CATEGORIAS.map((c) => (
          <a key={c.id} className="fx-faq-cat" href={`#${c.id}`} onClick={(e) => { e.preventDefault(); history.replaceState(null, '', `#${c.id}`); scrollToId(c.id); }}>{c.titulo}</a>
        ))}
      </nav>

      <div className="fx-faq-groups">
        {FAQ_CATEGORIAS.map((c) => (
          <div key={c.id} className="fx-faq-group" id={c.id}>
            <h2 className="fx-faq-group-title">{c.titulo}</h2>
            {c.enlace && <a className="fx-faq-link" href={c.enlace.href}>{c.enlace.label} <span aria-hidden="true">→</span></a>}
            <div className="fx-faq-list">
              {c.preguntas.map((p) => <FaqItem key={p.id} p={p} open={abiertas.has(p.id)} onToggle={() => toggle(p.id)} />)}
            </div>
          </div>
        ))}
      </div>

      <div className="fx-ip-cta fx-faq-cta">
        <div>
          <h2 className="fx-ip-cta-title">¿No encontraste tu respuesta?</h2>
          <p className="fx-int-sub">Escríbenos y te respondemos en horario hábil: {site.soporte.horario}.</p>
        </div>
        <a className="fx-ip-cta-btn" href={site.rutas.ayuda}>Ir al Centro de ayuda <span aria-hidden="true">→</span></a>
      </div>
    </section>
  );
}

export default function PFAQ() {
  return (
    <FramerPage slug="home" breakpoints={{ tablet: 'y1d3ms', mobile: '1lq1kow' }} jsonLd={SCHEMA}>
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
