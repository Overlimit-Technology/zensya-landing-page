// Página "Planes" (/planes, el "Ver planes en detalle" de la Home): tarjetas, comparador de planes, IA y ampliaciones.
// Misma navbar y footer de la Home. Los planes y precios vienen de src/lib/plans.js y src/framer/planes-data.js.
import { useState } from 'react';
import { Check, X, ArrowUpRight, Sparkles } from 'lucide-react';
import * as Icons from 'lucide-react';
import FramerPage from '../../FramerPage';
import '../PHome/page.css';
import './planes.css';
import SvgSprite from '../PHome/sections/SvgSprite';
import NavbarDesktop1 from '../PHome/sections/NavbarDesktop1';
import NavbarDesktop from '../PHome/sections/NavbarDesktop';
import Desktop from '../PHome/sections/Desktop';
import Phone from '../PHome/sections/Phone';
import Tablet from '../PHome/sections/Tablet';
import { plans, getPlanPrice, getMaxAnnualDiscountPercent, planMessage } from '../../../lib/plans';
import { contactLink, site } from '../../../lib/site';
import { TODAS } from '../../funcionalidades-data';
import { SEGMENTACION, IA_MODULOS, AMPLIACIONES } from '../../planes-data';
import Comparador from '../../comparador/Comparador';

const TEXT_FX = '{"text":true,"trigger":"appear","initial":{"opacity":0,"y":10,"blur":5},"transition":{"type":"spring","stiffness":80,"damping":30,"mass":1,"delay":0.2},"stagger":0.1}';
const TEXT_FX_VIEW = TEXT_FX.replace('"appear"', '"inview"');
const BLOQUE = (delay = 0) => JSON.stringify({ initial: { opacity: 0, y: 150 }, transition: { type: 'spring', stiffness: 70, damping: 25, mass: 2, delay } });
const TARJETA = (delay = 0) => JSON.stringify({ initial: { opacity: 0, y: 100 }, transition: { type: 'spring', stiffness: 80, damping: 30, mass: 2, delay } });
const OCULTA = { display: 'inline-block', opacity: 0.001, filter: 'blur(5px)', transform: 'translateY(10px)' };
const words = (t, oculta) => t.split(' ').flatMap((w, i) => [i ? ' ' : null, <span key={i} style={oculta ? OCULTA : { display: 'inline-block' }}>{w}</span>]);

const NOMBRE = Object.fromEntries(TODAS.map((f) => [f.id, f]));
// Cuántas funcionalidades (sin IA) incluye cada plan
const TOTAL = Object.keys(SEGMENTACION).length;
const INCLUIDAS = [0, 1, 2].map((i) => Object.values(SEGMENTACION).filter((v) => v[i] !== false).length);
const Ico = ({ n, s = 20 }) => { const C = Icons[n] || Icons.Sparkles; return <C size={s} strokeWidth={1.8} aria-hidden="true" />; };

const CTA_PLAN = { basic: 'Comenzar ahora', pro: 'Elegir Pro', enterprise: 'Contactar ventas' };

// Abre WhatsApp (o un correo si no hay número configurado) con el plan y el ciclo ya escritos
function PlanCta({ plan, ciclo }) {
  const { href, channel } = contactLink(site.whatsapp.sales, planMessage(plan, ciclo), {
    subject: `Plan ${plan.name} — facturación ${ciclo === 'yearly' ? 'anual' : 'mensual'}`,
  });
  const nueva = channel === 'whatsapp' ? { target: '_blank', rel: 'noopener noreferrer' } : {};
  return <a className="pl-card-btn" href={href} {...nueva}>{CTA_PLAN[plan.id]} <ArrowUpRight size={16} aria-hidden="true" /></a>;
}


function Contenido() {
  const [anual, setAnual] = useState(false);
  const ciclo = anual ? 'yearly' : 'monthly';

  return (
    <section className="pl" data-framer-name="Planes">
      <header className="pl-head">
        <div className="fx-int-tag pl-tag" data-fx-inview={TEXT_FX}><p className="framer-text">{words('Planes', true)}</p></div>
        <h1 className="pl-title" data-fx-inview={TEXT_FX}>{words('Elige cuánto quieres dejar en manos de Zensya', true)}</h1>
        <p className="pl-sub" data-fx-inview={BLOQUE(0.2)}>Empieza con lo esencial y sube cuando tu centro crezca. Cada plan suma más trabajo operativo que tu equipo deja de hacer a mano.</p>
        <div className="pl-toggle" role="group" aria-label="Ciclo de facturación" data-fx-inview={BLOQUE(0.3)}>
          <button type="button" aria-pressed={!anual} className={!anual ? 'is-on' : ''} onClick={() => setAnual(false)}>Mensual</button>
          <button type="button" aria-pressed={anual} className={anual ? 'is-on' : ''} onClick={() => setAnual(true)}>Anual <span className="pl-save">-{getMaxAnnualDiscountPercent()}%</span></button>
        </div>
      </header>

      {/* Tarjetas de planes */}
      <div className="pl-cards">
        {plans.map((p, i) => (
          <article key={p.id} className={`pl-card is-${p.id}${p.popular ? ' is-pop' : ''}`} data-fx-inview={TARJETA(i * 0.3)}>
            {p.popular && <span className="pl-badge"><Sparkles size={13} aria-hidden="true" />Recomendado</span>}
            <h2 className="pl-card-name">{p.name}</h2>
            <p className="pl-card-desc">{p.description}</p>
            <p className="pl-count"><b>{INCLUIDAS[i]}</b> de {TOTAL} funcionalidades</p>
            <p className="pl-price">{p.desde && <span>Desde</span>}<b>${getPlanPrice(p, ciclo)}</b><span>/ mes{anual ? ', facturado anual' : ''}</span></p>
            {p.incluye && <p className="pl-card-inc">Todo lo de {p.incluye}, más:</p>}
            <ul className="pl-card-list">
              {p.features.map((f) => <li key={f}><Check size={15} strokeWidth={2.6} aria-hidden="true" />{f}</li>)}
            </ul>
            <PlanCta plan={p} ciclo={ciclo} />
          </article>
        ))}
      </div>

      {/* Comparador: encuentra tu plan, busca una funcionalidad o compara dos planes (reemplaza la tabla larga) */}
      <Comparador ciclo={ciclo} id="comparar" />

      {/* Módulos de IA: se contratan aparte */}
      <section className="pl-ia" aria-labelledby="pl-ia-title">
        <div className="pl-sec-head" data-fx-inview={BLOQUE(0.1)}>
          <span className="pl-ia-tag"><Sparkles size={14} aria-hidden="true" />Módulos de IA</span>
          <h2 id="pl-ia-title" className="pl-sec-title">Que la IA tome notas, responda y revise por ti</h2>
          <p className="pl-sec-sub">Se contratan aparte, solo cuando tu centro los necesite. En Basic puedes probar las notas y los resúmenes gratis cada mes.</p>
        </div>
        <div className="pl-ia-grid">
          {IA_MODULOS.map((m, i) => {
            const f = NOMBRE[m.id];
            return (
              <article key={m.id} className="pl-ia-card" data-fx-inview={TARJETA(i * 0.15)}>
                <span className="pl-ia-ico"><Ico n={f.icon} /></span>
                <h3>{f.name}</h3>
                <p className="pl-ia-desc">{f.desc}{m.incluye && ` Incluye ${m.incluye.map((id) => NOMBRE[id]?.name.toLowerCase()).join(' y ')}.`}</p>
                <p className="pl-ia-price"><b>${m.precio}</b><span>/ mes {m.unidad}</span></p>
                {m.prueba && <p className="pl-ia-try"><Sparkles size={12} aria-hidden="true" />{m.prueba}</p>}
                <ul className="pl-ia-avail" aria-label="Disponible en">
                  {plans.map((p, k) => (
                    <li key={p.id} className={`is-${p.id}${m.disponible[k] ? ' is-on' : ''}`}>
                      {m.disponible[k] ? <Check size={12} strokeWidth={3} aria-hidden="true" /> : <X size={12} strokeWidth={3} aria-hidden="true" />}
                      {p.name}
                      <span className="pl-sr">{m.disponible[k] ? ' disponible' : ' no disponible'}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </section>

      {/* Ampliaciones: crecer sin cambiar de plan */}
      <section className="pl-add" aria-labelledby="pl-add-title">
        <div className="pl-sec-head" data-fx-inview={BLOQUE(0.1)}>
          <h2 id="pl-add-title" className="pl-sec-title">Amplía tu plan a medida que creces</h2>
          <p className="pl-sec-sub">Suma profesionales, sedes o el CRM completo cuando los necesites, sin cambiar de plan.</p>
        </div>
        <div className="pl-add-grid">
          {AMPLIACIONES.map((a, i) => (
            <article key={a.titulo} className="pl-add-card" data-fx-inview={TARJETA(i * 0.12)}>
              <span className="pl-add-ico"><Ico n={a.icon} s={22} /></span>
              <h3>{a.titulo}</h3>
              <p className="pl-add-price"><b>{a.precio}</b> {a.unidad}</p>
              <p className="pl-add-det">{a.detalle}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Llamado a la acción */}
      <div className="pl-cta" data-fx-inview={BLOQUE(0.1)}>
        <h2 className="pl-cta-title" data-fx-inview={TEXT_FX_VIEW}>{words('¿Listo para dejar lo operativo en otras manos?')}</h2>
        <p>Prueba Zensya {site.prueba.nuevos} días gratis, sin tarjeta de crédito. Si ya eres cliente, prueba un plan superior durante {site.prueba.cambioPlan} días. Si tienes dudas, te ayudamos a elegir.</p>
        <div className="pl-cta-actions">
          <a className="pl-btn" href="/contact-us">Solicitar demo <ArrowUpRight size={18} aria-hidden="true" /></a>
          <a className="pl-btn is-ghost" href="/ayuda">Centro de ayuda</a>
        </div>
      </div>
    </section>
  );
}

export default function PPlanes() {
  return (
    <FramerPage slug="home" title="Planes · Zensya" breakpoints={{ tablet: 'y1d3ms', mobile: '1lq1kow' }}>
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
