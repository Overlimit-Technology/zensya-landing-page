// Centro de ayuda (/ayuda): la central de soporte. Cómo usar Zensya y cómo pedir ayuda.
// No copia contenido de otras páginas: las preguntas salen de faq-data.jsx, las guías de ayuda/guias-data.js
// y el contacto de src/lib/site.js. Seguridad y legales solo se enlazan.
import { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import * as Icons from 'lucide-react';
import { ArrowRight, ArrowUpRight, Clock, Mail, MessageCircle, Phone, Search, ShieldCheck, X } from 'lucide-react';
import PaginaInterna from '../../PaginaInterna';
import FaqItem from '../../FaqItem';
import TicketForm from '../../ayuda/TicketForm';
import { CATEGORIAS_AYUDA, GUIAS, categoriaPorId } from '../../ayuda/guias-data';
import { FAQS, SUGERENCIAS, buscar, faqPorId } from '../../ayuda/buscar';
import { BLOQUE, TARJETA, TEXT_FX, words } from '../../fx-presets';
import { site, telHref, waLink } from '../../../lib/site';
import './ayuda.css';

const Ico = ({ n, s = 22 }) => { const C = Icons[n] || Icons.CircleHelp; return <C size={s} strokeWidth={1.8} aria-hidden="true" />; };
const DESTACADAS = FAQS.filter((f) => f.destacada);
const guiasDe = (cat) => GUIAS.filter((g) => g.categoria === cat);
const faqsDe = (cat) => categoriaPorId(cat).faqs.map(faqPorId).filter(Boolean);

// Lista de preguntas en acordeón; cada lista recuerda cuáles están abiertas
function ListaFaq({ items, prefijo }) {
  const [abiertas, setAbiertas] = useState(() => new Set());
  const toggle = (id) => setAbiertas((s) => { const n = new Set(s); if (n.has(id)) n.delete(id); else n.add(id); return n; });
  return <div className="fx-faq-list">{items.map((p) => <FaqItem key={p.id} p={p} idPrefix={prefijo} open={abiertas.has(p.id)} onToggle={() => toggle(p.id)} />)}</div>;
}

function TarjetaGuia({ g }) {
  return (
    <a className="ay-guide" href={`/ayuda/guias/${g.slug}`}>
      <span className="ay-guide-cat">{categoriaPorId(g.categoria)?.titulo}</span>
      <h3>{g.titulo}</h3>
      <p>{g.resumen}</p>
      <span className="ay-guide-meta"><Clock size={14} aria-hidden="true" />{g.duracion} · {g.pasos.length} pasos · {g.plan}<ArrowRight className="ay-guide-go" size={16} aria-hidden="true" /></span>
    </a>
  );
}

function Buscador({ q, setQ }) {
  const res = useMemo(() => buscar(q), [q]);
  const activo = q.trim().length >= 2;
  const total = res.guias.length + res.faqs.length;
  return (
    <div className="ay-search-wrap">
      <form className="ay-search" role="search" onSubmit={(e) => e.preventDefault()}>
        <label htmlFor="ay-q" className="ay-sr">Buscar en el Centro de ayuda</label>
        <Search className="ay-search-ico" size={22} aria-hidden="true" />
        <input id="ay-q" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Busca una duda: recordatorios, boletas, Google Calendar…" autoComplete="off" aria-describedby="ay-q-res" />
        {q && <button type="button" className="ay-search-clear" onClick={() => setQ('')} aria-label="Borrar búsqueda"><X size={18} aria-hidden="true" /></button>}
      </form>
      <p id="ay-q-res" className="ay-sr" aria-live="polite">{activo ? `${total} resultado${total === 1 ? '' : 's'} para ${q}` : ''}</p>
      {!activo && (
        <div className="ay-suggest" aria-label="Búsquedas frecuentes">
          <span>Lo más buscado:</span>
          {SUGERENCIAS.map((s) => <button key={s} type="button" onClick={() => setQ(s)}>{s}</button>)}
        </div>
      )}
      {activo && (
        <div className="ay-results" key={q.trim().toLowerCase()}>
          {total === 0 ? (
            <div className="ay-empty">
              <p><b>No encontramos resultados para “{q.trim()}”.</b> Prueba con otra palabra o escríbenos: te ayudamos en horario hábil.</p>
              <a className="ay-btn" href="#soporte">Abrir un ticket <ArrowRight size={16} aria-hidden="true" /></a>
            </div>
          ) : (
            <>
              {res.guias.length > 0 && (
                <div className="ay-results-group">
                  <h2 className="ay-results-title">Guías <small>{res.guias.length}</small></h2>
                  <div className="ay-guides is-compact">{res.guias.map((g) => <TarjetaGuia key={g.slug} g={g} />)}</div>
                </div>
              )}
              {res.faqs.length > 0 && (
                <div className="ay-results-group">
                  <h2 className="ay-results-title">Preguntas frecuentes <small>{res.faqs.length}</small></h2>
                  <ListaFaq key={q} items={res.faqs.slice(0, 8)} prefijo="bq-" />
                </div>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
}

function Categorias() {
  const { hash } = useLocation();
  const [cat, setCat] = useState(null);
  const panelRef = useRef(null);
  const abrir = (id, desplazar = true) => {
    setCat((c) => (c === id ? null : id));
    if (desplazar) requestAnimationFrame(() => panelRef.current && window.scrollTo({ top: panelRef.current.getBoundingClientRect().top + window.scrollY - 130, behavior: 'smooth' }));
  };
  // /ayuda#categoria-agenda abre esa categoría
  useEffect(() => {
    const id = decodeURIComponent(hash.replace('#categoria-', ''));
    if (hash.startsWith('#categoria-') && categoriaPorId(id)) { setCat(id); setTimeout(() => panelRef.current?.scrollIntoView({ block: 'start' }), 200); }
  }, [hash]);
  const c = cat && categoriaPorId(cat);

  return (
    <section className="ay-sec" aria-labelledby="ay-cats-t">
      <div className="ay-sec-head" data-fx-inview={BLOQUE(0.1)}>
        <h2 id="ay-cats-t" className="ay-sec-title">Explora por tema</h2>
        <p className="ay-sec-sub">Elige un tema para ver sus guías y preguntas.</p>
      </div>
      <div className="ay-cats">
        {CATEGORIAS_AYUDA.map((k, i) => {
          const n = guiasDe(k.id).length, m = k.faqs.length;
          return (
            <button key={k.id} type="button" className={`ay-cat${cat === k.id ? ' is-on' : ''}`} aria-expanded={cat === k.id} aria-controls="ay-cat-panel" onClick={() => abrir(k.id)} data-fx-inview={TARJETA(i * 0.08)}>
              <span className="ay-cat-ico"><Ico n={k.icon} /></span>
              <span className="ay-cat-t">{k.titulo}</span>
              <span className="ay-cat-d">{k.desc}</span>
              <span className="ay-cat-n">{[n && `${n} ${n === 1 ? 'guía' : 'guías'}`, `${m} ${m === 1 ? 'pregunta' : 'preguntas'}`].filter(Boolean).join(' · ')}<ArrowRight size={15} aria-hidden="true" /></span>
            </button>
          );
        })}
      </div>
      <div id="ay-cat-panel" ref={panelRef} className="ay-cat-panel-wrap">
        {c && (
          <div className="ay-cat-panel" key={c.id}>
            <div className="ay-cat-panel-head">
              <span className="ay-cat-ico"><Ico n={c.icon} /></span>
              <h3>{c.titulo}</h3>
              <button type="button" className="ay-icon-btn" onClick={() => setCat(null)} aria-label={`Cerrar ${c.titulo}`}><X size={18} aria-hidden="true" /></button>
            </div>
            {guiasDe(c.id).length > 0 && <div className="ay-guides is-compact">{guiasDe(c.id).map((g) => <TarjetaGuia key={g.slug} g={g} />)}</div>}
            <ListaFaq items={faqsDe(c.id)} prefijo={`cat-${c.id}-`} />
            <p className="ay-cat-more">¿No está tu duda? <a href="#soporte">Escríbenos un ticket</a> o revisa <a href={site.rutas.faq}>todas las preguntas</a>.</p>
          </div>
        )}
      </div>
    </section>
  );
}

function Canales() {
  const wa = waLink(site.whatsapp.soporte || site.whatsapp.sales, 'Hola, necesito ayuda con Zensya.');
  return (
    <aside className="ay-channels" aria-label="Canales de contacto">
      <div className="ay-hours">
        <span className="ay-hours-ico"><Clock size={20} aria-hidden="true" /></span>
        <div><b>Horario de soporte</b><span>{site.soporte.horario}</span></div>
      </div>
      <ul className="ay-channel-list">
        {wa && <li><a href={wa} target="_blank" rel="noopener noreferrer"><MessageCircle size={18} aria-hidden="true" /><span><b>WhatsApp · el canal más rápido</b>Escríbenos directo</span></a></li>}
        <li><a href={`mailto:${site.email.soporte}`}><Mail size={18} aria-hidden="true" /><span><b>Email</b>{site.email.soporte}</span></a></li>
        <li><a href={telHref()}><Phone size={18} aria-hidden="true" /><span><b>Teléfono</b>{site.contacto.telefono}</span></a></li>
      </ul>
      <div className="ay-plans-note">
        <p><b>Todos los planes</b> · soporte por WhatsApp.</p>
        <p><b>Pro</b> · atención prioritaria dentro del horario.</p>
        <p><b>Enterprise</b> · ejecutivo dedicado para tu clínica.</p>
      </div>
      <a className="ay-sec-link" href={site.rutas.seguridad}><ShieldCheck size={18} aria-hidden="true" />¿Viste algo raro con la seguridad? Repórtalo aquí</a>
    </aside>
  );
}

const RAPIDOS = [
  { href: site.rutas.seguridad, titulo: 'Seguridad', desc: 'Cómo protegemos los datos de tu clínica', icon: 'ShieldCheck' },
  { href: site.rutas.privacidad, titulo: 'Política de privacidad', desc: 'Qué datos tratamos y tus derechos', icon: 'Lock' },
  { href: site.rutas.terminos, titulo: 'Términos y condiciones', desc: 'Las condiciones de uso del servicio', icon: 'FileText' },
  { href: site.rutas.cookies, titulo: 'Política de cookies', desc: 'Qué guardamos en tu navegador', icon: 'Cookie' },
];

function Contenido() {
  const [q, setQ] = useState('');
  return (
    <section className="ay" data-framer-name="Centro de ayuda">
      <header className="ay-hero">
        <div className="fx-int-tag ay-tag" data-fx-inview={TEXT_FX}><p className="framer-text">{words('Centro de ayuda')}</p></div>
        <h1 className="ay-title" data-fx-inview={TEXT_FX}>{words('¿En qué te podemos ayudar?')}</h1>
        <p className="ay-sub" data-fx-inview={BLOQUE(0.2)}>Guías paso a paso, respuestas rápidas y nuestro equipo de soporte, todo en un solo lugar.</p>
        <div className="ay-hero-search" data-fx-inview={BLOQUE(0.3)}><Buscador q={q} setQ={setQ} /></div>
      </header>

      <Categorias />

      <section className="ay-sec" aria-labelledby="ay-guides-t">
        <div className="ay-sec-head" data-fx-inview={BLOQUE(0.1)}>
          <h2 id="ay-guides-t" className="ay-sec-title">Guías paso a paso</h2>
          <p className="ay-sec-sub">Lo esencial para dejar tu clínica funcionando.</p>
        </div>
        <div className="ay-guides">{GUIAS.map((g, i) => <div key={g.slug} data-fx-inview={TARJETA(i * 0.1)}><TarjetaGuia g={g} /></div>)}</div>
      </section>

      <section className="ay-sec ay-faq" aria-labelledby="ay-faq-t">
        <div className="ay-faq-side" data-fx-inview={BLOQUE(0.1)}>
          <h2 id="ay-faq-t" className="ay-sec-title">Preguntas frecuentes</h2>
          <p className="ay-sec-sub">Las dudas que más nos hacen las clínicas.</p>
          <a className="ay-btn is-ghost" href={site.rutas.faq}>Ver todas las preguntas <ArrowUpRight size={16} aria-hidden="true" /></a>
        </div>
        <div data-fx-inview={BLOQUE(0.2)}><ListaFaq items={DESTACADAS} prefijo="dq-" /></div>
      </section>

      <section className="ay-sec ay-support" id="soporte" aria-labelledby="ay-sup-t">
        <div className="ay-sec-head" data-fx-inview={BLOQUE(0.1)}>
          <h2 id="ay-sup-t" className="ay-sec-title">Contactar a soporte</h2>
          <p className="ay-sec-sub">Cuéntanos qué pasa y te entregamos un número de ticket para hacerle seguimiento.</p>
        </div>
        <div className="ay-support-grid" data-fx-inview={BLOQUE(0.2)}>
          <div className="ay-card"><TicketForm /></div>
          <Canales />
        </div>
      </section>

      <nav className="ay-sec" aria-labelledby="ay-quick-t">
        <h2 id="ay-quick-t" className="ay-sec-title is-small">También te puede servir</h2>
        <div className="ay-quick">
          {RAPIDOS.map((r) => (
            <a key={r.href} className="ay-quick-item" href={r.href}>
              <span className="ay-cat-ico"><Ico n={r.icon} s={20} /></span>
              <span><b>{r.titulo}</b><small>{r.desc}</small></span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          ))}
        </div>
      </nav>
    </section>
  );
}

export default function PAyuda() {
  return (
    <PaginaInterna>
      <Contenido />
    </PaginaInterna>
  );
}
