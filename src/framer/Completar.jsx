// Resalta los datos pendientes "[COMPLETAR: …]" dentro de un texto, para que se vean al revisar la página.
// Estilo en fx.css (.fx-completar). Se usa en las páginas legales, seguridad y donde haga falta.
import { Children, cloneElement, isValidElement } from 'react';

const PATRON = /(\[COMPLETAR[^\]]*\])/;

export const Pendiente = ({ children }) => <mark className="fx-completar" title="Dato pendiente de completar">{children}</mark>;

// Recorre los hijos y envuelve cada "[COMPLETAR…]" en <Pendiente>
export function marcarPendientes(nodo) {
  if (typeof nodo === 'string') {
    if (!nodo.includes('[COMPLETAR')) return nodo;
    return nodo.split(PATRON).map((parte, i) => (parte.startsWith('[COMPLETAR') ? <Pendiente key={i}>{parte}</Pendiente> : parte));
  }
  if (Array.isArray(nodo)) return Children.toArray(nodo).map(marcarPendientes);
  if (isValidElement(nodo) && nodo.props.children != null) {
    return cloneElement(nodo, {}, ...Children.toArray(nodo.props.children).map(marcarPendientes));
  }
  return nodo;
}

export default function Completar({ children }) {
  return <>{marcarPendientes(children)}</>;
}
