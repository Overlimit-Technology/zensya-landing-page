// Pregunta en acordeón (la usan /preguntas-frecuentes y /ayuda). Accesible: botón con aria-expanded y región asociada.
// Las preguntas viven en faq-data.jsx; textoPlano() saca el texto de una respuesta para el buscador del Centro de ayuda.
import { Children, isValidElement } from 'react';

export function textoPlano(nodo) {
  if (nodo == null || typeof nodo === 'boolean') return '';
  if (typeof nodo === 'string' || typeof nodo === 'number') return String(nodo);
  if (Array.isArray(nodo)) return nodo.map(textoPlano).join('');
  if (isValidElement(nodo)) return Children.toArray(nodo.props.children).map(textoPlano).join('');
  return '';
}

export default function FaqItem({ p, open, onToggle, idPrefix = '' }) {
  const id = `${idPrefix}${p.id}`;
  return (
    <div className={`fx-faq-item${open ? ' is-open' : ''}`} id={id}>
      <h3 className="fx-faq-q">
        <button type="button" aria-expanded={open} aria-controls={`${id}-r`} onClick={onToggle}>
          <span>{p.q}</span>
          <span className="fx-faq-icon" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M5 12h14" /></svg>
          </span>
        </button>
      </h3>
      <div className="fx-faq-a" id={`${id}-r`} role="region" aria-label={p.q} inert={!open}>
        <div><p>{p.a}</p></div>
      </div>
    </div>
  );
}
