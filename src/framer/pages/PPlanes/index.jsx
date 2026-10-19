// Página "Planes" (/planes): comparativa de funcionalidades por plan. Misma navbar y footer de la Home.
// Los planes y precios vienen de src/lib/plans.js; la tabla usa solo los beneficios que ya existen en esos planes.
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
import { MODULOS, TODAS } from '../../funcionalidades-data';
import { LIMITES, SEGMENTACION, SOPORTE, IA_MODULOS, IA_DESCUENTO_ENTERPRISE, AMPLIACIONES } from '../../planes-data';

const TEXT_FX = '{"text":true,"trigger":"appear","initial":{"opacity":0,"y":10,"blur":5},"transition":{"type":"spring","stiffness":80,"damping":30,"mass":1,"delay":0.2},"stagger":0.1}';
const TEXT_FX_VIEW = TEXT_FX.replace('"appear"', '"inview"');
const BLOQUE = (delay = 0) => JSON.stringify({ initial: { opacity: 0, y: 150 }, transition: { type: 'spring', stiffness: 70, damping: 25, mass: 2, delay } });
const TARJETA = (delay = 0) => JSON.stringify({ initial: { opacity: 0, y: 100 }, transition: { type: 'spring', stiffness: 80, damping: 30, mass: 2, delay } });
const OCULTA = { display: 'inline-block', opacity: 0.001, filter: 'blur(5px)', transform: 'translateY(10px)' };
const words = (t, oculta) => t.split(' ').flatMap((w, i) => [i ? ' ' : null, <span key={i} style={oculta ? OCULTA : { display: 'inline-block' }}>{w}</span>]);

// Tabla armada desde planes-data.js: límites, luego cada módulo (sin IA) y al final soporte.
const NOMBRE = Object.fromEntries(TODAS.map((f) => [f.id, f]));
const SECCIONES = [
  { titulo: 'Límites y capacidad', filas: LIMITES },
  ...MODULOS.filter((m) => !m.nuevo).map((m) => ({
    titulo: m.label,
    filas: m.items.filter((it) => SEGMENTACION[it.id]).map((it) => [it.name, ...SEGMENTACION[it.id]]),
  })),
  { titulo: 'Soporte y servicio', filas: SOPORTE },
];
// Cuántas funcionalidades (sin IA) incluye cada plan
const TOTAL = Object.keys(SEGMENTACION).length;
const INCLUIDAS = [0, 1, 2].map((i) => Object.values(SEGMENTACION).filter((v) => v[i] !== false).length);
const precioIA = (m, plan) => (plan === 2 ? Math.round(m.precio * (1 - IA_DESCUENTO_ENTERPRISE) * 10) / 10 : m.precio);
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

function Celda({ v }) {
  if (v === true) return <span className="pl-yes"><Check size={16} strokeWidth={3} aria-hidden="true" /><span className="pl-sr">Incluido</span></span>;
  if (v === false) return <span className="pl-no"><X size={15} strokeWidth={2.5} aria-hidden="true" /><span className="pl-sr">No incluido</span></span>;
  return <span className="pl-limit">{v}</span>;
}

function Contenido() {
  const [anual, setAnual] = useState(false);
  const ciclo = anual ? 'yearly' : 'monthly';

  return (
    <section className="pl" data-framer-name="Planes">
      <header className="pl-head">
        <div className="fx-int-tag pl-tag" data-fx-inview={TEXT_FX}><p className="framer-text">{words('Planes', true)}</p></div>
        <h1 className="pl-title" data-fx-inview={TEXT_FX}>{words('Compara los planes de Zensya', true)}</h1>
        <p className="pl-sub" data-fx-inview={BLOQUE(0.2)}>Todas las funcionalidades lado a lado, para que elijas el plan que mejor se adapta a tu centro.</p>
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
            <p className="pl-price"><b>${getPlanPrice(p, ciclo)}</b><span>/ mes{anual ? ', facturado anual' : ''}</span></p>
            <PlanCta plan={p} ciclo={ciclo} />
          </article>
        ))}
      </div>

      {/* Tabla comparativa: en móvil se desliza horizontalmente con la primera columna fija */}
      <div className="pl-table-wrap" data-fx-inview={BLOQUE(0.1)}>
        <p className="pl-hint">Desliza para ver todos los planes →</p>
        <div className="pl-scroll" tabIndex={0} role="region" aria-label="Tabla comparativa de planes">
          <table className="pl-table">
            <thead>
              <tr>
                <th scope="col" className="pl-feat">Funcionalidad</th>
                {plans.map((p) => (
                  <th key={p.id} scope="col" className={`pl-col is-${p.id}${p.popular ? ' is-pop' : ''}`}>
                    <span className="pl-col-name">{p.name}</span>
                    {p.popular && <span className="pl-col-badge">Recomendado</span>}
                    <span className="pl-col-price">${getPlanPrice(p, ciclo)}/mes</span>
                  </th>
                ))}
              </tr>
            </thead>
            {SECCIONES.map((s) => (
              <tbody key={s.titulo}>
                <tr className="pl-group"><th scope="rowgroup" colSpan={plans.length + 1}>{s.titulo}</th></tr>
                {s.filas.map(([nombre, ...valores]) => (
                  <tr key={nombre}>
                    <th scope="row" className="pl-feat">{nombre}</th>
                    {valores.map((v, i) => <td key={plans[i].id} className={`pl-col is-${plans[i].id}${plans[i].popular ? ' is-pop' : ''}`}><Celda v={v} /></td>)}
                  </tr>
                ))}
              </tbody>
            ))}
          </table>
        </div>
      </div>

      {/* Módulos de IA: se contratan aparte */}
      <section className="pl-ia" aria-labelledby="pl-ia-title">
        <div className="pl-sec-head" data-fx-inview={BLOQUE(0.1)}>
          <span className="pl-ia-tag"><Sparkles size={14} aria-hidden="true" />Módulos de IA</span>
          <h2 id="pl-ia-title" className="pl-sec-title">Súmale inteligencia artificial a cualquier plan</h2>
          <p className="pl-sec-sub">Se contratan aparte, cuando tu centro los necesite. En Enterprise tienen {IA_DESCUENTO_ENTERPRISE * 100}% de descuento.</p>
        </div>
        <div className="pl-ia-grid">
          {IA_MODULOS.map((m, i) => {
            const f = NOMBRE[m.id];
            return (
              <article key={m.id} className="pl-ia-card" data-fx-inview={TARJETA(i * 0.15)}>
                <span className="pl-ia-ico"><Ico n={f.icon} /></span>
                <h3>{f.name}</h3>
                <p className="pl-ia-desc">{f.desc}</p>
                <p className="pl-ia-price"><b>${m.precio}</b><span>/ mes {m.unidad}</span></p>
                <ul className="pl-ia-avail" aria-label="Disponible en">
                  {plans.map((p, k) => (
                    <li key={p.id} className={`is-${p.id}${m.disponible[k] ? ' is-on' : ''}`}>
                      {m.disponible[k] ? <Check size={12} strokeWidth={3} aria-hidden="true" /> : <X size={12} strokeWidth={3} aria-hidden="true" />}
                      {p.name}{m.disponible[k] && k === 2 ? ` · $${precioIA(m, 2).toLocaleString('es-CL')}` : ''}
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
          <p className="pl-sec-sub">Suma usuarios, sedes o mensajes cuando los necesites, sin cambiar de plan.</p>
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
        <h2 className="pl-cta-title" data-fx-inview={TEXT_FX_VIEW}>{words('¿Listo para empezar?')}</h2>
        <p>Prueba Zensya 14 días gratis, sin tarjeta de crédito. Te ayudamos a elegir el plan ideal para tu centro.</p>
        <div className="pl-cta-actions">
          <a className="pl-btn" href="/contact-us">Solicitar demo <ArrowUpRight size={18} aria-hidden="true" /></a>
          <a className="pl-btn is-ghost" href="/#precios">Volver a precios</a>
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
