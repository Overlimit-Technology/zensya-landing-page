import { useState } from 'react';
import CTABanner from '../components/CTABanner';
import '../careers.css';
import '../contact.css';

function ContactIcon({ name }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {name === 'location' && <><path d="M19 9c0 5-7 12-7 12S5 14 5 9a7 7 0 1 1 14 0Z" /><circle cx="12" cy="9" r="2.5" /></>}
    {name === 'phone' && <path d="m8 3 3 5-3 3a15 15 0 0 0 5 5l3-3 5 3v3a2 2 0 0 1-2 2C10 21 3 14 3 5a2 2 0 0 1 2-2h3Z" />}
    {name === 'email' && <><rect x="3" y="5" width="18" height="14" rx="3" /><path d="m4 7 8 6 8-6" /></>}
  </svg>;
}

export default function ContactUs() {
  const [prepared, setPrepared] = useState(false);
  function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    for (const field of [form.elements.name, form.elements.message]) {
      if (!field.value.trim()) {
        field.setCustomValidity('Completa este campo.');
        field.reportValidity();
        return;
      }
    }
    const data = new FormData(form);
    const body = `Nombre: ${data.get('name').trim()}\nCorreo: ${data.get('email').trim()}\nTeléfono: ${data.get('phone').trim() || 'No indicado'}\n\n${data.get('message').trim()}`;
    window.location.href = `mailto:hola@zensya.com?subject=${encodeURIComponent('Contacto desde Zensya')}&body=${encodeURIComponent(body)}`;
    setPrepared(true);
  }

  return <div className="contact-page">
    <section className="contact-container contact-hero">
      <div><span className="contact-eyebrow">Contacto</span><h1>Nos encantaría<br />saber de ti</h1><p>Conversemos sobre cómo simplificar el día a día de tu clínica.</p><a className="careers-button" href="#contact-form" onClick={() => document.getElementById('contact-name')?.focus({ preventScroll: true })}>Hablar con un experto</a></div>
      <svg className="contact-flower" viewBox="0 0 120 120" fill="currentColor" aria-hidden="true"><path d="M60 58C46 48 35 34 41 20C48 3 72 3 79 20C85 34 74 48 60 58ZM62 60C72 46 86 35 100 41C117 48 117 72 100 79C86 85 72 74 62 60ZM60 62C74 72 85 86 79 100C72 117 48 117 41 100C35 86 46 72 60 62ZM58 60C48 74 34 85 20 79C3 72 3 48 20 41C34 35 48 46 58 60Z" /></svg>
    </section>
    <section className="contact-container contact-grid" aria-label="Información y formulario de contacto">
      <div className="contact-info"><h2>Hablemos</h2><p>Cuéntanos qué necesitas. Nuestro equipo te ayudará a encontrar la mejor forma de avanzar.</p>
        <dl className="contact-channels">
          <div><span className="contact-icon"><ContactIcon name="location" /></span><div><dt>Ubicación</dt><dd>Santiago, Chile</dd></div></div>
          <div><span className="contact-icon"><ContactIcon name="phone" /></span><div><dt>Teléfono</dt><dd><a href="tel:+56900000000">+56 9 0000 0000</a></dd></div></div>
          <div><span className="contact-icon"><ContactIcon name="email" /></span><div><dt>Correo electrónico</dt><dd><a href="mailto:hola@zensya.com">hola@zensya.com</a></dd></div></div>
        </dl>
      </div>
      <form id="contact-form" className="contact-form" onSubmit={handleSubmit} onInput={(event) => { event.target.setCustomValidity?.(''); setPrepared(false); }} aria-label="Escríbenos">
        <div><label htmlFor="contact-name">Nombre</label><input id="contact-name" name="name" autoComplete="name" placeholder="Tu nombre" required maxLength={100} /></div>
        <div><label htmlFor="contact-email">Correo electrónico</label><input id="contact-email" name="email" type="email" autoComplete="email" placeholder="nombre@ejemplo.com" required maxLength={254} /></div>
        <div><label htmlFor="contact-phone">Teléfono <span>(opcional)</span></label><input id="contact-phone" name="phone" type="tel" autoComplete="tel" placeholder="+56 9 1234 5678" maxLength={30} /></div>
        <div><label className="sr-only" htmlFor="contact-message">Mensaje</label><textarea id="contact-message" name="message" placeholder="Escribe tu mensaje" rows={5} required maxLength={3000} /></div>
        <button className="careers-button" type="submit" aria-describedby="contact-delivery-note">Preparar mensaje</button>
        <p className="contact-form-note" id="contact-delivery-note">Se abrirá tu aplicación de correo para revisar y enviar el mensaje.</p>
        <p className="contact-form-status" role="status">{prepared ? 'Mensaje preparado. Completa el envío en tu aplicación de correo. Si no se abrió, escríbenos a hola@zensya.com.' : ''}</p>
      </form>
    </section>
    <div className="careers-cta contact-cta"><CTABanner /></div>
  </div>;
}
