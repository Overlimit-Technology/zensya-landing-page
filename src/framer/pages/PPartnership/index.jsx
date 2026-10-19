// Página "Partnership" (/partnership): programa de partners con 4 modalidades, razones, proceso y formulario.
// Misma navbar y footer de la Home. El contenido está en src/framer/partnership-data.js.
// El formulario no guarda nada: abre WhatsApp (o un correo si no hay número) con la postulación ya redactada.
import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ArrowDown, ArrowRight, ArrowUpRight, Building, Check, Handshake, Mail, MessageCircle, Plug, Store, Users } from 'lucide-react';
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

const TEXT_FX = '{"text":true,"trigger":"appear","initial":{"opacity":0,"y":10,"blur":5},"transition":{"type":"spring","stiffness":80,"damping":30,"mass":1,"delay":0.2},"stagger":0.1}';
const BLOQUE = (delay = 0) => JSON.stringify({ initial: { opacity: 0, y: 150 }, transition: { type: 'spring', stiffness: 70, damping: 25, mass: 2, delay } });
const TARJETA = (delay = 0) => JSON.stringify({ initial: { opacity: 0, y: 100 }, transition: { type: 'spring', stiffness: 80, damping: 30, mass: 2, delay } });
const OCULTA = { display: 'inline-block', opacity: 0.001, filter: 'blur(5px)', transform: 'translateY(10px)' };
const words = (t) => t.split(' ').flatMap((w, i) => [i ? ' ' : null, <span key={i} style={OCULTA}>{w}</span>]);

const ICONOS = { referidor: Users, revendedor: Store, integrador: Plug, gremio: Building };

function Cabecera({ tag, titulo, acento, sub }) {
  return (
    <div className="pt-sec-head" data-fx-inview={BLOQUE(0.1)}>
      <span className="pt-eyebrow">{tag}</span>
      <h2 className="pt-sec-title">{titulo} <span className="pt-accent">{acento}</span></h2>
      {sub && <p className="pt-sec-sub">{sub}</p>}
    </div>
  );
}

function Hero() {
  return (
    <header className="pt-hero">
      <div className="fx-int-tag pt-tag" data-fx-inview={TEXT_FX}><p className="framer-text"><Handshake size={16} aria-hidden="true" /> {words('Programa de Partnership')}</p></div>
      <h1 className="pt-title" data-fx-inview={TEXT_FX}>{words('Crece con nosotros,')} <span className="pt-accent">{words('no para nosotros')}</span></h1>
      <p className="pt-sub" data-fx-inview={BLOQUE(0.2)}>
        Si trabajas con clínicas y centros de salud en Chile, hay una forma de sumar Zensya a lo que ya haces.
        Referir, revender, integrar tu software o firmar un convenio gremial: cuatro caminos, un mismo equipo detrás.
      </p>
      <div className="pt-actions" data-fx-inview={BLOQUE(0.3)}>
        <a className="pt-btn" href="#postular">Postular al programa <ArrowDown size={18} aria-hidden="true" /></a>
        <a className="pt-btn is-ghost" href="#modalidades">Ver las modalidades</a>
      </div>
      <ul className="pt-chips" aria-label="Modalidades" data-fx-inview={BLOQUE(0.4)}>
        {partnerTypes.map((t) => <li key={t.id}>{t.label}</li>)}
      </ul>
    </header>
  );
}

function Modalidades() {
  return (
    <section className="pt-sec" id="modalidades" aria-labelledby="pt-mod-title">
      <Cabecera tag="Modalidades" titulo="Cuatro formas de" acento="trabajar juntos"
        sub="Cada modalidad pide algo distinto y entrega algo distinto. Mira cuál se parece a lo que ya haces." />
      <div className="pt-types">
        {partnerTypes.map((t, i) => {
          const Icono = ICONOS[t.id];
          return (
            <article key={t.id} className="pt-card pt-type" data-fx-inview={TARJETA((i % 2) * 0.15)}>
              <div className="pt-type-head">
                <span className="pt-ico"><Icono size={22} strokeWidth={1.8} aria-hidden="true" /></span>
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
                  <ul className="is-check">{t.weBring.map((x) => <li key={x}><span className="pt-check"><Check size={11} strokeWidth={3} aria-hidden="true" /></span><span>{x}</span></li>)}</ul>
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

function PorQue() {
  return (
    <section className="pt-sec" id="por-que">
      <Cabecera tag="Por qué Zensya" titulo="Qué estás llevando" acento="a tus clientes" />
      <div className="pt-reasons">
        {partnershipReasons.map((r, i) => (
          <article key={r.title} className="pt-card pt-reason" data-fx-inview={TARJETA(i * 0.1)}>
            <h3>{r.title}</h3>
            <p>{r.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Proceso() {
  return (
    <section className="pt-sec" id="como-funciona">
      <Cabecera tag="El proceso" titulo="De la conversación" acento="a la operación"
        sub="Cuatro pasos, sin letra chica. Si en el primero no hay encaje, te lo decimos ahí mismo." />
      <ol className="pt-steps">
        {partnershipSteps.map((s, i) => (
          <li key={s.step} className="pt-card pt-step" data-fx-inview={TARJETA(i * 0.12)}>
            <span className="pt-step-n" aria-hidden="true">{s.step}</span>
            <h3>{s.title}</h3>
            <p>{s.description}</p>
          </li>
        ))}
      </ol>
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
    }));
    setEnviado(true);
  };

  return (
    <section className="pt-sec" id="postular">
      <Cabecera tag="Postulación" titulo="Cuéntanos sobre" acento="tu red"
        sub={conWhatsApp
          ? 'Completa el formulario y se abrirá WhatsApp con tu postulación ya redactada. Un solo paso: revisas y envías.'
          : 'Completa el formulario y se abrirá tu correo con la postulación ya redactada. Un solo paso: revisas y envías.'} />
      <form className="pt-card pt-form" onSubmit={enviar} noValidate data-fx-inview={BLOQUE(0.1)}>
        <fieldset className="pt-field">
          <legend>¿Qué tipo de partner eres?</legend>
          <p className="pt-hint">Elige el perfil que mejor te describe. Adaptamos la conversación a eso.</p>
          <div className="pt-radios" role="radiogroup" aria-label="Tipo de partner">
            {partnerTypes.map((t) => {
              const on = d.partnerType === t.id;
              return (
                <button key={t.id} type="button" role="radio" aria-checked={on} className={`pt-radio${on ? ' is-on' : ''}`}
                  onClick={() => { setD((x) => ({ ...x, partnerType: t.id, qualifier: '' })); setErrores((x) => ({ ...x, qualifier: undefined })); }}>
                  <span className="pt-radio-dot" aria-hidden="true">{on && <Check size={12} strokeWidth={3} />}</span>
                  <span><b>{t.label}</b><small>{t.audience}</small></span>
                </button>
              );
            })}
          </div>
        </fieldset>

        <div className="pt-grid">
          <Campo id="pt-fullName" label="Nombre completo" error={errores.fullName}><input {...props('fullName')} autoComplete="name" placeholder="Ana Pérez" /></Campo>
          <Campo id="pt-organization" label="Empresa u organización" error={errores.organization}><input {...props('organization')} autoComplete="organization" placeholder="Consultora Salud Norte" /></Campo>
          <Campo id="pt-email" label="Email" error={errores.email}><input {...props('email')} type="email" inputMode="email" autoComplete="email" placeholder="ana@consultora.cl" /></Campo>
          <Campo id="pt-phone" label="Teléfono" error={errores.phone}><input {...props('phone')} type="tel" inputMode="tel" autoComplete="tel" placeholder="+56 9 1234 5678" /></Campo>
          <div className="pt-span">
            <Campo id="pt-region" label="Ciudad o región" error={errores.region}><input {...props('region')} placeholder="Antofagasta, Región de Antofagasta" /></Campo>
          </div>
        </div>

        {/* Pregunta propia del perfil elegido */}
        <Campo id="pt-qualifier" label={tipo?.qualifier.label ?? 'Cuéntanos más'} error={errores.qualifier}>
          <input {...props('qualifier')} placeholder={tipo?.qualifier.placeholder} />
        </Campo>
        <Campo id="pt-message" label="Algo más que debamos saber" opcional error={errores.message}>
          <textarea {...props('message')} rows={4} maxLength={600} placeholder="Plazos, clientes concretos que tienes en mente, dudas sobre el programa." />
        </Campo>

        <div className="pt-submit">
          <button type="submit" className="pt-btn">
            {conWhatsApp ? <MessageCircle size={18} aria-hidden="true" /> : <Mail size={18} aria-hidden="true" />}
            {conWhatsApp ? 'Enviar por WhatsApp' : 'Enviar por correo'}
            <ArrowUpRight size={18} aria-hidden="true" />
          </button>
          <p className="pt-note" role="status">
            {enviado
              ? (conWhatsApp ? 'Tu postulación quedó redactada en WhatsApp. Solo presiona enviar.' : 'Tu postulación quedó redactada en tu correo. Solo presiona enviar.')
              : 'No guardamos tus datos en ningún servidor: solo se usan para redactar el mensaje.'}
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
            <PorQue />
            <Proceso />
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
