// Formulario de ticket de soporte (/ayuda#soporte). El envío está aislado en src/lib/tickets.js (submitTicket).
import { useId, useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, Paperclip, Send, X } from 'lucide-react';
import { site, openContact } from '../../lib/site';
import { submitTicket, TICKET_CATEGORIAS, TICKET_PRIORIDADES, ADJUNTO_MAX_MB, ADJUNTO_TIPOS } from '../../lib/tickets';

// sitio_web es un campo trampa: las personas no lo ven; si viene lleno, es un bot
const VACIO = { nombre: '', email: '', clinica: '', categoria: '', prioridad: 'media', asunto: '', descripcion: '', sitio_web: '' };

function validar(d, adjunto) {
  const e = {};
  if (!d.nombre.trim()) e.nombre = 'Escribe tu nombre';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email.trim())) e.email = 'Ingresa un email válido';
  if (!d.clinica.trim()) e.clinica = 'Escribe el nombre de tu clínica o centro';
  if (!d.categoria) e.categoria = 'Elige una categoría';
  if (!d.asunto.trim()) e.asunto = 'Resume el problema en una frase';
  if (d.descripcion.trim().length < 20) e.descripcion = 'Cuéntanos un poco más (mínimo 20 caracteres)';
  if (adjunto && adjunto.size > ADJUNTO_MAX_MB * 1024 * 1024) e.adjunto = `El archivo pesa más de ${ADJUNTO_MAX_MB} MB`;
  if (adjunto && !/\.(png|jpe?g|webp|pdf)$/i.test(adjunto.name)) e.adjunto = 'Sube una imagen (PNG, JPG, WEBP) o un PDF';
  return e;
}

const ETIQUETAS = { nombre: 'Nombre', email: 'Email', clinica: 'Clínica', categoria: 'Categoría', asunto: 'Asunto', descripcion: 'Descripción', adjunto: 'Adjunto' };

export default function TicketForm() {
  const uid = useId();
  const [d, setD] = useState(VACIO);
  const [adjunto, setAdjunto] = useState(null);
  const [errores, setErrores] = useState({});
  const [estado, setEstado] = useState('editando'); // editando | enviando | listo
  const [resultado, setResultado] = useState(null);
  const [falla, setFalla] = useState('');
  const resumenRef = useRef(null);
  const listoRef = useRef(null);
  const fileRef = useRef(null);

  const id = (k) => `${uid}-${k}`;
  const set = (k) => (ev) => { setD((x) => ({ ...x, [k]: ev.target.value })); if (errores[k]) setErrores((x) => ({ ...x, [k]: undefined })); };
  const campo = (k) => ({ id: id(k), name: k, value: d[k], onChange: set(k), 'aria-invalid': errores[k] ? true : undefined, 'aria-describedby': errores[k] ? `${id(k)}-e` : undefined });
  const ErrorCampo = ({ k }) => (errores[k] ? <span className="ay-err" id={`${id(k)}-e`}><AlertCircle size={14} aria-hidden="true" />{errores[k]}</span> : null);

  const elegirArchivo = (ev) => { const f = ev.target.files?.[0] || null; setAdjunto(f); setErrores((x) => ({ ...x, adjunto: undefined })); };
  const quitarArchivo = () => { setAdjunto(null); if (fileRef.current) fileRef.current.value = ''; };

  const enviar = async (ev) => {
    ev.preventDefault();
    setFalla('');
    const e = validar(d, adjunto);
    setErrores(e);
    if (Object.keys(e).length) { requestAnimationFrame(() => resumenRef.current?.focus()); return; }
    setEstado('enviando');
    try {
      const r = await submitTicket(d, adjunto);
      if (r.link) openContact(r.link, 'ticket');
      setResultado(r);
      setEstado('listo');
      requestAnimationFrame(() => listoRef.current?.focus());
    } catch (err) {
      setFalla(err.message || 'No pudimos enviar el ticket. Inténtalo de nuevo o escríbenos por correo.');
      setEstado('editando');
    }
  };

  const otro = () => { setD(VACIO); quitarArchivo(); setResultado(null); setEstado('editando'); };

  if (estado === 'listo' && resultado) {
    const porChat = resultado.canal !== 'sistema';
    return (
      <div className="ay-ok" role="status">
        <span className="ay-ok-ico"><CheckCircle2 size={30} aria-hidden="true" /></span>
        <h3 ref={listoRef} tabIndex={-1}>{porChat ? 'Tu ticket está listo para enviar' : '¡Recibimos tu ticket!'}</h3>
        <p className="ay-ok-num">Número de ticket <b>{resultado.numero}</b></p>
        <p>
          {resultado.canal === 'sistema' && <>Te responderemos a <b>{d.email}</b> en horario hábil ({site.soporte.horario}). Guarda el número para hacerle seguimiento.</>}
          {resultado.canal === 'whatsapp' && <>Abrimos WhatsApp con tu ticket ya escrito: <b>solo presiona enviar</b>.{adjunto ? ' Adjunta ahí mismo el archivo.' : ''}</>}
          {resultado.canal === 'email' && <>Abrimos tu correo con el ticket ya escrito: <b>solo presiona enviar</b>.{adjunto ? ' Adjunta ahí mismo el archivo.' : ''}</>}
        </p>
        <div className="ay-ok-actions">
          {porChat && <a className="ay-btn" href={resultado.link.href} {...(resultado.canal === 'whatsapp' ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{resultado.canal === 'whatsapp' ? 'Abrir WhatsApp de nuevo' : 'Abrir el correo de nuevo'}</a>}
          <button type="button" className="ay-btn is-ghost" onClick={otro}>Crear otro ticket</button>
        </div>
      </div>
    );
  }

  const lista = Object.keys(errores).filter((k) => errores[k]);
  return (
    <form className="ay-form" onSubmit={enviar} noValidate>
      {lista.length > 0 && (
        <div className="ay-form-alert" role="alert" tabIndex={-1} ref={resumenRef}>
          <AlertCircle size={18} aria-hidden="true" />
          <div><b>Revisa {lista.length === 1 ? 'este campo' : 'estos campos'}:</b> {lista.map((k) => <a key={k} href={`#${id(k)}`} onClick={(ev) => { ev.preventDefault(); document.getElementById(id(k))?.focus(); }}>{ETIQUETAS[k]}</a>)}</div>
        </div>
      )}
      {falla && <div className="ay-form-alert" role="alert"><AlertCircle size={18} aria-hidden="true" /><div>{falla} <a href={`mailto:${site.email.soporte}`}>{site.email.soporte}</a></div></div>}

      <div className="ay-grid2">
        <div className="ay-field"><label htmlFor={id('nombre')}>Nombre <span aria-hidden="true">*</span></label><input {...campo('nombre')} autoComplete="name" required /><ErrorCampo k="nombre" /></div>
        <div className="ay-field"><label htmlFor={id('email')}>Email <span aria-hidden="true">*</span></label><input {...campo('email')} type="email" autoComplete="email" inputMode="email" required /><ErrorCampo k="email" /></div>
      </div>
      <div className="ay-grid2">
        <div className="ay-field"><label htmlFor={id('clinica')}>Nombre de la clínica <span aria-hidden="true">*</span></label><input {...campo('clinica')} autoComplete="organization" required /><ErrorCampo k="clinica" /></div>
        <div className="ay-field">
          <label htmlFor={id('categoria')}>Categoría <span aria-hidden="true">*</span></label>
          <select {...campo('categoria')} required>
            <option value="" disabled>Elige una opción</option>
            {TICKET_CATEGORIAS.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          <ErrorCampo k="categoria" />
        </div>
      </div>

      <fieldset className="ay-field ay-prio">
        <legend>Prioridad</legend>
        <div className="ay-prio-opts">
          {TICKET_PRIORIDADES.map((p) => (
            <label key={p.id} className={`ay-prio-opt is-${p.id}${d.prioridad === p.id ? ' is-on' : ''}`}>
              <input type="radio" name="prioridad" value={p.id} checked={d.prioridad === p.id} onChange={set('prioridad')} />
              <b>{p.label}</b><small>{p.desc}</small>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="ay-field"><label htmlFor={id('asunto')}>Asunto <span aria-hidden="true">*</span></label><input {...campo('asunto')} maxLength={120} placeholder="Ej: No llegan los recordatorios por WhatsApp" required /><ErrorCampo k="asunto" /></div>
      <div className="ay-field">
        <label htmlFor={id('descripcion')}>Descripción <span aria-hidden="true">*</span></label>
        <textarea {...campo('descripcion')} rows={5} placeholder="¿Qué pasó, en qué pantalla y desde cuándo? Si puedes, cuéntanos los pasos para repetirlo." required />
        <ErrorCampo k="descripcion" />
      </div>

      <div className="ay-field">
        <span className="ay-label" id={id('adj-l')}>Adjunto <small>(opcional · imagen o PDF, hasta {ADJUNTO_MAX_MB} MB)</small></span>
        {adjunto ? (
          <div className="ay-file">
            <Paperclip size={16} aria-hidden="true" /><span>{adjunto.name}</span>
            <button type="button" onClick={quitarArchivo} aria-label={`Quitar ${adjunto.name}`}><X size={16} aria-hidden="true" /></button>
          </div>
        ) : (
          <label className="ay-file is-empty" htmlFor={id('adjunto')}><Paperclip size={16} aria-hidden="true" />Subir una captura o un archivo</label>
        )}
        <input ref={fileRef} id={id('adjunto')} className="ay-file-input" type="file" accept={ADJUNTO_TIPOS} onChange={elegirArchivo} aria-labelledby={id('adj-l')} aria-describedby={errores.adjunto ? `${id('adjunto')}-e` : undefined} />
        <ErrorCampo k="adjunto" />
      </div>

      <input className="ay-trap" type="text" name="sitio_web" value={d.sitio_web} onChange={set('sitio_web')} tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <p className="ay-privacy">Por seguridad, <b>no incluyas datos de pacientes</b> (nombres, RUT ni fichas) en el ticket ni en las capturas.</p>

      <button type="submit" className="ay-btn ay-submit" disabled={estado === 'enviando'}>
        {estado === 'enviando' ? 'Enviando…' : <>Enviar ticket <Send size={17} aria-hidden="true" /></>}
      </button>
      {!site.soporte.ticketEndpoint && <p className="ay-hint">Al enviar se abre {site.whatsapp.soporte || site.whatsapp.sales ? 'WhatsApp' : 'tu correo'} con el ticket ya escrito.</p>}
    </form>
  );
}
