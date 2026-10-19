// Formulario de la página de Contacto. Mantiene el diseño exportado de Framer (mismas clases),
// pero los campos son reales: al enviar abre WhatsApp (o un correo, si no hay número configurado)
// con el mensaje ya escrito. No se guarda nada en ningún servidor.
import { useState } from 'react';
import { contactLink, openContact, site } from '../../../lib/site';

const VACIO = { nombre: '', correo: '', telefono: '', mensaje: '' };

function validar(d) {
  const e = {};
  if (d.nombre.trim().length < 2) e.nombre = 'Ingresa tu nombre';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.correo.trim())) e.correo = 'Ingresa un correo válido';
  if (d.telefono.trim() && d.telefono.replace(/\D/g, '').length < 8) e.telefono = 'Revisa el teléfono';
  if (d.mensaje.trim().length < 5) e.mensaje = 'Cuéntanos en qué te podemos ayudar';
  return e;
}

function mensaje(d) {
  const l = ['*Contacto desde zensya.cl*', '', `*Nombre:* ${d.nombre.trim()}`, `*Email:* ${d.correo.trim()}`];
  if (d.telefono.trim()) l.push(`*Teléfono:* ${d.telefono.trim()}`);
  l.push('', '*Mensaje:*', d.mensaje.trim());
  return l.join('\n');
}

export default function ContactForm() {
  const [d, setD] = useState(VACIO);
  const [errores, setErrores] = useState({});
  const [enviado, setEnviado] = useState(false);
  const conWhatsApp = Boolean(site.whatsapp.sales);

  const campo = (k) => ({
    id: `cf-${k}`, name: k, value: d[k],
    onChange: (ev) => { const v = ev.target.value; setD((x) => ({ ...x, [k]: v })); if (errores[k]) setErrores((x) => ({ ...x, [k]: undefined })); },
    'aria-invalid': Boolean(errores[k]),
    'aria-describedby': errores[k] ? 'cf-estado' : undefined,
  });

  const enviar = (ev) => {
    ev.preventDefault();
    const e = validar(d);
    setErrores(e);
    const primero = Object.keys(e)[0];
    if (primero) { document.getElementById(`cf-${primero}`)?.focus(); return; }
    openContact(contactLink(site.whatsapp.sales, mensaje(d), { subject: `Contacto desde zensya.cl — ${d.nombre.trim()}` }));
    setEnviado(true);
  };
  const enviarDesdeBoton = (ev) => { ev.preventDefault(); ev.currentTarget.closest('form')?.requestSubmit(); };

  const primerError = Object.values(errores).find(Boolean);
  const nota = primerError
    || (enviado
      ? (conWhatsApp ? 'Tu mensaje quedó redactado en WhatsApp. Solo presiona enviar.' : 'Tu mensaje quedó redactado en tu correo. Solo presiona enviar.')
      : (conWhatsApp ? 'Al enviar se abre WhatsApp con tu mensaje ya escrito.' : 'Al enviar se abre tu correo con el mensaje ya escrito.'));

  return (
    <form className={"framer-2i56nd"} onSubmit={enviar} noValidate data-framer-name={"Contact Us Form"} style={{"willChange":"transform","opacity":"0","transform":"translateY(150px)"}} data-fx-inview={"{\"initial\":{\"opacity\":0,\"y\":150},\"transition\":{\"type\":\"spring\",\"stiffness\":70,\"damping\":25,\"mass\":2,\"delay\":0},\"approx\":true}"}>
      <div className={"framer-cjsyk6"}>
        <div className={"framer-s53rd6"} data-framer-name={"1"}>
          <div className={"framer-12dl8ia"} data-framer-component-type={"RichTextContainer"} style={{"transform":"none"}}>
            <label htmlFor="cf-nombre" className={"framer-text framer-styles-preset-7sw45h"} data-styles-preset={"ak2S3oiIy"} style={{"--framer-text-color":"var(--token-0c0c9bfa-a5d4-4782-a622-f7af259939fe, rgb(200, 200, 200))"}}>
              {"Nombre"}
            </label>
          </div>
          <div className={"framer-ssy5z5"} data-border={"true"}>
            <div className={"framer-1f9b5h8"} data-framer-component-type={"RichTextContainer"} style={{"transform":"none"}}>
              <input className="fx-cf-input" {...campo('nombre')} autoComplete="name" placeholder="Alejandra Mella" />
            </div>
          </div>
        </div>
        <div className={"framer-ez204x"} data-framer-name={"2"}>
          <div className={"framer-1r81rji"} data-framer-component-type={"RichTextContainer"} style={{"transform":"none"}}>
            <label htmlFor="cf-correo" className={"framer-text framer-styles-preset-7sw45h"} data-styles-preset={"ak2S3oiIy"} style={{"--framer-text-color":"var(--token-0c0c9bfa-a5d4-4782-a622-f7af259939fe, rgb(200, 200, 200))"}}>
              {"Correo electrónico"}
            </label>
          </div>
          <div className={"framer-hqo2ob"} data-border={"true"}>
            <div className={"framer-1rrq4u3"} data-framer-component-type={"RichTextContainer"} style={{"transform":"none"}}>
              <input className="fx-cf-input" {...campo('correo')} type="email" inputMode="email" autoComplete="email" placeholder="alejandra.mella@ejemplo.cl" />
            </div>
          </div>
        </div>
        <div className={"framer-6ya5p5"} data-framer-name={"2"}>
          <div className={"framer-152r8fu"} data-framer-component-type={"RichTextContainer"} style={{"transform":"none"}}>
            <label htmlFor="cf-telefono" className={"framer-text framer-styles-preset-7sw45h"} data-styles-preset={"ak2S3oiIy"} style={{"--framer-text-color":"var(--token-0c0c9bfa-a5d4-4782-a622-f7af259939fe, rgb(200, 200, 200))"}}>
              {"Teléfono"}
            </label>
          </div>
          <div className={"framer-ztdrao"} data-border={"true"}>
            <div className={"framer-1cv6seh"} data-framer-component-type={"RichTextContainer"} style={{"transform":"none"}}>
              <input className="fx-cf-input" {...campo('telefono')} type="tel" inputMode="tel" autoComplete="tel" placeholder="+56 9 3080 1213" />
            </div>
          </div>
        </div>
        <div className={"framer-1eodl0i"} data-border={"true"} data-framer-name={"5"}>
          <div className={"framer-uiz0m7"} data-framer-component-type={"RichTextContainer"} style={{"transform":"none"}}>
            <label htmlFor="cf-mensaje" className="fx-cf-sr">Mensaje</label>
            <textarea className="fx-cf-input fx-cf-textarea" {...campo('mensaje')} placeholder="Escribe tu mensaje" />
          </div>
        </div>
      </div>
      <div className={"ssr-variant"}>
        <div className={"framer-1eoo52i-container"}>
          <div className={"framer-kW5Rt framer-jZ0Z2 framer-y9919p framer-v-y9919p"} data-framer-name={"Solid_Button"} data-highlight={"true"} tabIndex={"0"} role="button" aria-label={conWhatsApp ? 'Enviar por WhatsApp' : 'Enviar por correo'} onClick={enviarDesdeBoton} onKeyDown={(ev) => { if (ev.key === 'Enter' || ev.key === ' ') enviarDesdeBoton(ev); }} style={{"--border-bottom-width":"0px","--border-color":"rgba(0, 0, 0, 0)","--border-left-width":"0px","--border-right-width":"0px","--border-style":"solid","--border-top-width":"0px","backgroundColor":"var(--token-318c3ccc-c249-43ba-8829-509ddde7fe2a, rgb(255, 99, 20))","height":"100%","borderBottomLeftRadius":"999px","borderBottomRightRadius":"999px","borderTopLeftRadius":"999px","borderTopRightRadius":"999px"}}>
            <div className={"framer-9c8jcg"}>
              <div className={"framer-6immyi"} data-framer-name={"1st Stage"}>
                <div className={"framer-1um21jk"} data-framer-component-type={"RichTextContainer"} style={{"--extracted-r6o4lv":"var(--token-a0b3f3a4-740e-4701-9ccc-a1f47f5a211b, rgb(14, 17, 5))","--framer-link-text-color":"rgb(0, 153, 255)","--framer-link-text-decoration":"underline","transform":"none"}}>
                  <p className={"framer-text framer-styles-preset-7sw45h"} data-styles-preset={"ak2S3oiIy"} style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--token-a0b3f3a4-740e-4701-9ccc-a1f47f5a211b, rgb(14, 17, 5)))"}}>
                    {"Enviar"}
                  </p>
                </div>
              </div>
              <div className={"framer-i8b4uw"} data-framer-name={"2nd Stage"}>
                <div className={"framer-1kscuo2"} data-framer-component-type={"RichTextContainer"} style={{"--extracted-r6o4lv":"var(--token-a0b3f3a4-740e-4701-9ccc-a1f47f5a211b, rgb(14, 17, 5))","--framer-link-text-color":"rgb(0, 153, 255)","--framer-link-text-decoration":"underline","transform":"none"}}>
                  <p className={"framer-text framer-styles-preset-7sw45h"} data-styles-preset={"ak2S3oiIy"} style={{"--framer-text-color":"var(--extracted-r6o4lv, var(--token-a0b3f3a4-740e-4701-9ccc-a1f47f5a211b, rgb(14, 17, 5)))"}}>
                    {"Enviar"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <p className={`fx-cf-note${primerError ? " is-error" : ""}`} id="cf-estado" role="status">{nota}</p>
    </form>
  );
}
