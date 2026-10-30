// Página "Partnership" (/partnership): programa de partners con 3 modalidades, respaldo + proceso y formulario.
// Misma navbar y footer de la Home. El contenido está en src/framer/partnership-data.js.
// El formulario no guarda nada: abre WhatsApp (o un correo si no hay número) con la postulación ya redactada.
// Animaciones: data-fx-inview (resortes de fx.js) + CSS (gráfico de red, línea de pasos) que se apagan con "reducir movimiento".
import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ArrowDown, ArrowRight, ArrowUpRight, Building2, Check, Handshake, LifeBuoy, Layers, Mail, MapPin, MessageCircle, Plug, Store, Users } from 'lucide-react';
import FramerPage from '../../FramerPage';
import '../PHome/page.css';
import './partnership.css';
import SvgSprite from '../PHome/sections/SvgSprite';
import NavbarDesktop1 from '../PHome/sections/NavbarDesktop1';
import NavbarDesktop from '../PHome/sections/NavbarDesktop';
import Desktop from '../PHome/sections/Desktop';
import Phone from '../PHome/sections/Phone';
import Tablet from '../PHome/sections/Tablet';
import { partnerTypes, partnershipReasons, partnershipSteps, getPartnerType } from '../../partnership-data';
import { contactLink, openContact, site } from '../../../lib/site';

const TEXT_FX = '{"text":true,"trigger":"appear","initial":{"opacity":0,"y":10,"blur":5},"transition":{"type":"spring","stiffness":80,"damping":30,"mass":1,"delay":0.2},"stagger":0.08}';
const BLOQUE = (delay = 0) => JSON.stringify({ initial: { opacity: 0, y: 120 }, transition: { type: 'spring', stiffness: 70, damping: 25, mass: 2, delay } });
const TARJETA = (delay = 0) => JSON.stringify({ initial: { opacity: 0, y: 90 }, transition: { type: 'spring', stiffness: 80, damping: 30, mass: 2, delay } });
const ESCALA = (delay = 0) => JSON.stringify({ initial: { opacity: 0, scale: 0.85 }, transition: { type: 'spring', stiffness: 70, damping: 22, mass: 1.5, delay } });
const OCULTA = { display: 'inline-block', opacity: 0.001, filter: 'blur(5px)', transform: 'translateY(10px)' };
const words = (t) => t.split(' ').flatMap((w, i) => [i ? ' ' : null, <span key={i} style={OCULTA}>{w}</span>]);

const ICONOS = { referidor: Users, revendedor: Store, integrador: Plug };
const ICONOS_RAZON = [MapPin, Layers, Building2, LifeBuoy];
const reducido = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Agrega "is-in" cuando el elemento entra en pantalla (una sola vez)
function useEntra(umbral = 0.3) {
  const ref = useRef(null);
  const [dentro, setDentro] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || dentro) return;
    if (reducido() || !('IntersectionObserver' in window)) { setDentro(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setDentro(true); io.disconnect(); } }, { threshold: umbral });
    io.observe(el);
    return () => io.disconnect();
  }, [dentro, umbral]);
  return [ref, dentro];
}

// Número que sube de 0 al valor cuando aparece
function Contador({ valor, sufijo = '', prefijo = '' }) {
  const [ref, dentro] = useEntra(0.6);
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!dentro) return;
    if (reducido()) { setN(valor); return; }
    let raf; const t0 = performance.now(), dur = 1200;
    const paso = (t) => { const k = Math.min(1, (t - t0) / dur); setN(Math.round(valor * (1 - Math.pow(1 - k, 3)))); if (k < 1) raf = requestAnimationFrame(paso); };
    raf = requestAnimationFrame(paso);
    return () => cancelAnimationFrame(raf);
  }, [dentro, valor]);
  return <b ref={ref}>{prefijo}{n}{sufijo}</b>;
}

const Chispa = ({ className }) => <svg className={`pt-spark ${className}`} viewBox="0 0 55 55" aria-hidden="true"><use href="#svg1407888219_1426" /></svg>;

// ── Gráfico animado del hero: Zensya al centro conectado con las 3 modalidades ──
const NODOS = [
  { id: 'referidor', x: 250, y: 78, cls: 'is-top' },
  { id: 'revendedor', x: 82, y: 392, cls: 'is-left' },
  { id: 'integrador', x: 418, y: 392, cls: 'is-right' },
];
const curva = (n) => `M250 250 Q ${(250 + n.x) / 2 + (n.y < 250 ? 60 : n.x < 250 ? -40 : 40)} ${(250 + n.y) / 2 + (n.y < 250 ? 0 : 30)} ${n.x} ${n.y}`;

function Red() {
  const anima = !reducido();
  return (
    <div className="pt-net" data-fx-inview={ESCALA(0.35)} aria-hidden="true">
      <div className="pt-net-glow" />
      <svg className="pt-net-svg" viewBox="0 0 500 500">
        <defs>
          <linearGradient id="pt-line" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#50c9d5" stopOpacity=".15" />
            <stop offset="1" stopColor="#50c9d5" stopOpacity=".9" />
          </linearGradient>
        </defs>
        <circle className="pt-net-orbit" cx="250" cy="250" r="205" />
        <circle className="pt-net-orbit is-inner" cx="250" cy="250" r="135" />
        {NODOS.map((n, i) => (
          <g key={n.id}>
            <path id={`pt-path-${n.id}`} className="pt-net-line" d={curva(n)} />
            <path className="pt-net-flow" d={curva(n)} style={{ animationDelay: `${i * -0.6}s` }} />
            {anima && (
              <circle r="5" className="pt-net-dot">
                <animateMotion dur={`${2.6 + i * 0.4}s`} repeatCount="indefinite" keyPoints="1;0" keyTimes="0;1" calcMode="linear">
                  <mpath href={`#pt-path-${n.id}`} />
                </animateMotion>
              </circle>
            )}
          </g>
        ))}
      </svg>
      <div className="pt-net-core">
        <span className="pt-net-ring" /><span className="pt-net-ring is-2" />
        <img src="/framer-assets/zensya-mark.png" alt="" />
      </div>
      {NODOS.map((n, i) => {
        const t = getPartnerType(n.id); const Icono = ICONOS[n.id];
        return (
          <div key={n.id} className={`pt-net-node ${n.cls}`} style={{ left: `${(n.x / 500) * 100}%`, top: `${(n.y / 500) * 100}%`, animationDelay: `${i * -1.3}s` }}>
            <span className="pt-net-ico"><Icono size={22} strokeWidth={1.8} /></span>
            <b>{t.label}</b>
          </div>
        );
      })}
      <Chispa className="is-a" /><Chispa className="is-b" /><Chispa className="is-c" />
    </div>
  );
}

function Hero() {
  return (
    <header className="pt-hero">
      <div className="pt-hero-text">
        <div className="fx-int-tag pt-tag" data-fx-inview={TEXT_FX}><p className="framer-text"><Handshake size={16} aria-hidden="true" /> {words('Programa de Partnership')}</p></div>
        <h1 className="pt-title" data-fx-inview={TEXT_FX}>{words('Crece con nosotros,')} <span className="pt-accent">{words('no para nosotros')}</span></h1>
        <p className="pt-sub" data-fx-inview={BLOQUE(0.25)}>
          Si trabajas con clínicas y centros de salud en Chile, hay una forma de sumar Zensya a lo que ya haces:
          referir otra clínica, revender la plataforma (o solo su CRM) o integrar tu software. Tres caminos, un mismo equipo detrás.
        </p>
        <div className="pt-actions" data-fx-inview={BLOQUE(0.35)}>
          <a className="pt-btn" href="#postular">Postular al programa <ArrowDown size={18} aria-hidden="true" /></a>
          <a className="pt-btn is-ghost" href="#modalidades">Ver las modalidades</a>
        </div>
        <ul className="pt-stats" data-fx-inview={BLOQUE(0.45)}>
          <li><Contador valor={10} sufijo="%" /><span>de cada venta que refieres</span></li>
          <li><Contador valor={4} /><span>meses de descuento para tu clínica al referir</span></li>
          <li><Contador valor={20} sufijo="%" /><span>de comisión para socios comerciales</span></li>
        </ul>
      </div>
      <Red />
    </header>
  );
}

function Cabecera({ tag, titulo, acento, sub, centro = true }) {
  return (
    <div className={`pt-sec-head${centro ? '' : ' is-left'}`} data-fx-inview={BLOQUE(0.05)}>
      <span className="pt-eyebrow">{tag}</span>
      <h2 className="pt-sec-title">{titulo} <span className="pt-accent">{acento}</span></h2>
      {sub && <p className="pt-sec-sub">{sub}</p>}
    </div>
  );
}

function Modalidades() {
  return (
    <section className="pt-sec" id="modalidades">
      <Cabecera tag="Modalidades" titulo="Tres formas de" acento="trabajar juntos"
        sub="Cada modalidad pide algo distinto y entrega algo distinto. Mira cuál se parece a lo que ya haces." />
      <div className="pt-types">
        {partnerTypes.map((t, i) => {
          const Icono = ICONOS[t.id];
          return (
            <article key={t.id} className="pt-card pt-type" data-fx-inview={TARJETA(i * 0.15)}>
              <span className="pt-type-n" aria-hidden="true">0{i + 1}</span>
              <div className="pt-type-head">
                <span className="pt-ico"><Icono size={24} strokeWidth={1.8} aria-hidden="true" /></span>
                <div>
                  <h3>{t.title}</h3>
                  <p className="pt-audience">{t.audience}</p>
                </div>
              </div>
              <p className="pt-desc">{t.description}</p>
              <div className="pt-bring">
                <div>
                  <p className="pt-label">Lo que aportas</p>
                  <ul>{t.youBring.map((x) => <li key={x}><ArrowRight size={15} strokeWidth={2.2} aria-hidden="true" /><span>{x}</span></li>)}</ul>
                </div>
                <div>
                  <p className="pt-label">Lo que entrega Zensya</p>
                  <ul>{t.weBring.map((x) => <li key={x}><span className="pt-check"><Check size={11} strokeWidth={3} aria-hidden="true" /></span><span>{x}</span></li>)}</ul>
                </div>
              </div>
              {/* Condiciones económicas: solo si están definidas en partnership-data.js */}
              {t.terms
                ? <p className="pt-terms">{t.terms}</p>
                : <p className="pt-terms-note">Las condiciones económicas se definen caso a caso en la primera conversación, según el volumen y el alcance.</p>}
            </article>
          );
        })}
      </div>
    </section>
  );
}

// Respaldo (por qué Zensya) + proceso, en una sola sección
function ComoFunciona() {
  const [ref, dentro] = useEntra(0.25);
  return (
    <section className="pt-sec pt-how" id="como-funciona">
      <div className="pt-how-left">
        <Cabecera centro={false} tag="Por qué Zensya" titulo="Un respaldo real para" acento="crecer juntos"
          sub="Lo que llevas a tus clientes y cómo empezamos a trabajar." />
        <div className="pt-reasons">
          {partnershipReasons.map((r, i) => {
            const Icono = ICONOS_RAZON[i] || Layers;
            return (
              <article key={r.title} className="pt-reason" data-fx-inview={TARJETA(0.1 + i * 0.1)}>
                <span className="pt-ico is-sm"><Icono size={18} strokeWidth={1.9} aria-hidden="true" /></span>
                <div><h3>{r.title}</h3><p>{r.description}</p></div>
              </article>
            );
          })}
        </div>
      </div>
      <div className="pt-card pt-steps-card" data-fx-inview={BLOQUE(0.2)}>
        <div className="pt-steps-head">
          <p className="pt-label">Así empezamos</p>
          <span className="pt-steps-tag">4 pasos</span>
        </div>
        <ol ref={ref} className={`pt-steps${dentro ? ' is-in' : ''}`}>
          {partnershipSteps.map((s, i) => (
            <li key={s.step} className="pt-step" style={{ '--i': i }}>
              <span className="pt-step-n" aria-hidden="true">{s.step}</span>
              <div><h3>{s.title}</h3><p>{s.description}</p></div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

// ── Formulario ────────────────────────────────────────────────────────────────
const VACIO = { partnerType: 'referidor', fullName: '', organization: '', email: '', phone: '', region: '', qualifier: '', message: '' };

function validar(d) {
  const e = {};
  if (d.fullName.trim().length < 3) e.fullName = 'Ingresa tu nombre completo';
  if (d.organization.trim().length < 2) e.organization = 'Ingresa tu empresa u organización';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email.trim())) e.email = 'Ingresa un email válido';
  if (d.phone.replace(/\D/g, '').length < 8) e.phone = 'Ingresa un teléfono de contacto válido';
  if (d.region.trim().length < 2) e.region = 'Indica tu ciudad o región';
  if (d.qualifier.trim().length < 3) e.qualifier = 'Esta respuesta nos ayuda a preparar la reunión';
  if (d.message.length > 600) e.message = 'Máximo 600 caracteres';
  return e;
}

// Mensaje que se abre ya redactado en WhatsApp
function mensaje(d) {
  const t = getPartnerType(d.partnerType);
  const l = [
    '*Nueva postulación — Programa de Partnership Zensya*', '',
    `*Tipo de partner:* ${t?.label ?? d.partnerType}`,
    `*Nombre:* ${d.fullName.trim()}`,
    `*Organización:* ${d.organization.trim()}`,
    `*Email:* ${d.email.trim()}`,
    `*Teléfono:* ${d.phone.trim()}`,
    `*Ciudad / región:* ${d.region.trim()}`, '',
    `*${t?.qualifier.label ?? 'Detalle'}*`, d.qualifier.trim(),
  ];
  if (d.message.trim()) l.push('', '*Mensaje:*', d.message.trim());
  return l.join('\n');
}

function Campo({ id, label, error, opcional, children }) {
  return (
    <div className={`pt-field${error ? ' has-error' : ''}`}>
      <label htmlFor={id}>{label}{opcional && <span className="pt-opt"> (opcional)</span>}</label>
      {children}
      {error && <p className="pt-error" id={`${id}-err`} role="alert">{error}</p>}
    </div>
  );
}

function Formulario() {
  const [d, setD] = useState(VACIO);
  const [errores, setErrores] = useState({});
  const [enviado, setEnviado] = useState(false);
  const tipo = getPartnerType(d.partnerType);
  const conWhatsApp = Boolean(site.whatsapp.partnership);

  const set = (k) => (ev) => { const v = ev.target.value; setD((x) => ({ ...x, [k]: v })); if (errores[k]) setErrores((x) => ({ ...x, [k]: undefined })); };
  const props = (k) => ({ id: `pt-${k}`, value: d[k], onChange: set(k), 'aria-invalid': Boolean(errores[k]), 'aria-describedby': errores[k] ? `pt-${k}-err` : undefined });

  const enviar = (ev) => {
    ev.preventDefault();
    const e = validar(d);
    setErrores(e);
    if (Object.keys(e).length) { document.getElementById(`pt-${Object.keys(e)[0]}`)?.focus(); return; }
    openContact(contactLink(site.whatsapp.partnership, mensaje(d), {
      email: site.email.partnership,
      subject: `Partnership Zensya — ${tipo?.label ?? ''} — ${d.organization.trim()}`,
    }), 'partnership');
    setEnviado(true);
  };

  return (
    <section className="pt-sec pt-apply" id="postular">
      <div className="pt-apply-left">
        <Cabecera centro={false} tag="Postulación" titulo="Cuéntanos sobre" acento="tu red"
          sub={`Completa el formulario y se abrirá ${conWhatsApp ? 'WhatsApp' : 'tu correo'} con tu postulación ya redactada. Un solo paso: revisas y envías.`} />
        <ul className="pt-perks" data-fx-inview={BLOQUE(0.15)}>
          <li><span className="pt-check"><Check size={11} strokeWidth={3} aria-hidden="true" /></span>Revisamos el encaje en la primera conversación</li>
          <li><span className="pt-check"><Check size={11} strokeWidth={3} aria-hidden="true" /></span>Las condiciones quedan por escrito</li>
          <li><span className="pt-check"><Check size={11} strokeWidth={3} aria-hidden="true" /></span>No guardamos tus datos en ningún servidor</li>
        </ul>
        <p className="pt-alt" data-fx-inview={BLOQUE(0.25)}>¿Prefieres escribirnos directo? <a href={`mailto:${site.email.partnership}`}>{site.email.partnership}</a></p>
      </div>

      <form className="pt-card pt-form" onSubmit={enviar} noValidate data-fx-inview={BLOQUE(0.15)}>
        <fieldset className="pt-field">
          <legend>¿Qué tipo de partner eres?</legend>
          <div className="pt-radios" role="radiogroup" aria-label="Tipo de partner">
            {partnerTypes.map((t) => {
              const on = d.partnerType === t.id; const Icono = ICONOS[t.id];
              return (
                <button key={t.id} type="button" role="radio" aria-checked={on} className={`pt-radio${on ? ' is-on' : ''}`}
                  onClick={() => { setD((x) => ({ ...x, partnerType: t.id, qualifier: '' })); setErrores((x) => ({ ...x, qualifier: undefined })); }}>
                  <span className="pt-radio-ico" aria-hidden="true"><Icono size={18} strokeWidth={1.9} /></span>
                  <b>{t.label}</b>
                  <span className="pt-radio-dot" aria-hidden="true">{on && <Check size={11} strokeWidth={3} />}</span>
                </button>
              );
            })}
          </div>
          <p className="pt-hint">{tipo?.audience}</p>
        </fieldset>

        <div className="pt-grid">
          <Campo id="pt-fullName" label="Nombre completo" error={errores.fullName}><input {...props('fullName')} autoComplete="name" placeholder="Ana Pérez" /></Campo>
          <Campo id="pt-organization" label="Empresa u organización" error={errores.organization}><input {...props('organization')} autoComplete="organization" placeholder="Consultora Salud Norte" /></Campo>
          <Campo id="pt-email" label="Email" error={errores.email}><input {...props('email')} type="email" inputMode="email" autoComplete="email" placeholder="ana@consultora.cl" /></Campo>
          <Campo id="pt-phone" label="Teléfono" error={errores.phone}><input {...props('phone')} type="tel" inputMode="tel" autoComplete="tel" placeholder="+56 9 1234 5678" /></Campo>
          <div className="pt-span">
            <Campo id="pt-region" label="Ciudad o región" error={errores.region}><input {...props('region')} placeholder="Antofagasta, Región de Antofagasta" /></Campo>
          </div>
          {/* Pregunta propia del perfil elegido */}
          <div className="pt-span">
            <Campo id="pt-qualifier" label={tipo?.qualifier.label ?? 'Cuéntanos más'} error={errores.qualifier}>
              <input {...props('qualifier')} placeholder={tipo?.qualifier.placeholder} />
            </Campo>
          </div>
          <div className="pt-span">
            <Campo id="pt-message" label="Algo más que debamos saber" opcional error={errores.message}>
              <textarea {...props('message')} rows={3} maxLength={600} placeholder="Plazos, clientes concretos que tienes en mente, dudas sobre el programa." />
            </Campo>
          </div>
        </div>

        <div className="pt-submit">
          <button type="submit" className="pt-btn">
            {conWhatsApp ? <MessageCircle size={18} aria-hidden="true" /> : <Mail size={18} aria-hidden="true" />}
            {conWhatsApp ? 'Enviar por WhatsApp' : 'Enviar por correo'}
            <ArrowUpRight size={18} aria-hidden="true" />
          </button>
          <p className="pt-note" role="status">
            {enviado
              ? (conWhatsApp ? 'Tu postulación quedó redactada en WhatsApp. Solo presiona enviar.' : 'Tu postulación quedó redactada en tu correo. Solo presiona enviar.')
              : 'Solo usamos tus datos para redactar el mensaje.'}
          </p>
        </div>
      </form>
    </section>
  );
}

export default function PPartnership() {
  // Ancla (#postular, #modalidades…): llevar la vista hasta la sección después del scroll al inicio que hace FramerPage
  const { hash } = useLocation();
  useEffect(() => {
    const id = decodeURIComponent((hash || '').replace('#', ''));
    if (!id) return;
    const t = setTimeout(() => {
      const el = document.getElementById(id);
      if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - (window.innerWidth < 810 ? 90 : 110), behavior: 'smooth' });
    }, 120);
    return () => clearTimeout(t);
  }, [hash]);

  return (
    <FramerPage slug="home" title="Programa de Partnership · Zensya" breakpoints={{ tablet: 'y1d3ms', mobile: '1lq1kow' }}>
      <SvgSprite />
      <div id="main">
        <div data-framer-root className={'framer-C5kXV framer-jZ0Z2 framer-XlBxb framer-gfeq5 framer-evy3j framer-0hgPJ framer-Ip3pK framer-72rtr7'} style={{ minHeight: '100vh', width: 'auto' }}>
          <main className="pt" data-framer-name="Partnership">
            <Hero />
            <Modalidades />
            <ComoFunciona />
            <Formulario />
          </main>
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
