// Parte inferior del footer (logo, contacto, columnas de links, copyright y redes), común a todas las páginas.
// Reemplaza el bloque "Footer Details" del export de Framer; la franja turquesa de arriba sigue siendo la original.
// Contacto y redes salen de src/lib/site.js; las columnas, de footer-data.js.
import './site-footer.css';
import { COLUMNAS } from './footer-data';
import { site, redesActivas, telHref } from '../lib/site';
import { abrirPreferencias } from '../lib/consentimiento';
import { modo } from '../lib/backend';

const ICONOS_REDES = {
  instagram: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></>,
  linkedin: <><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7" /></>,
  facebook: <path d="M14.5 8H17V4.5h-2.5a4 4 0 0 0-4 4V11H8v3.5h2.5V21H14v-6.5h2.6l.4-3.5h-3V8.9c0-.5.4-.9.9-.9z" />,
  tiktok: <path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5M14 3c.5 2.6 2.2 4.2 5 4.5" />,
};

const Icono = ({ children }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>
);

export default function SiteFooter() {
  const redes = redesActivas();
  const { telefono, direccion } = site.contacto;
  return (
    <div className="sf" data-framer-name="Footer Details">
      <div className="sf-top">
        <div className="sf-brand">
          <a href="/" aria-label="Zensya, inicio"><img className="sf-logo" src="/framer-assets/zensya-mark.png" alt="Zensya" /></a>
          <ul className="sf-contact">
            <li><Icono><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.9 2z" /></Icono><a href={telHref(telefono)}>{telefono}</a></li>
            <li><Icono><rect x="2" y="4" width="20" height="16" rx="3" /><path d="m2 7 10 7 10-7" /></Icono><a href={`mailto:${site.email.general}`}>{site.email.general}</a></li>
            <li><Icono><path d="M12 22s7-6.3 7-12a7 7 0 1 0-14 0c0 5.7 7 12 7 12z" /><circle cx="12" cy="10" r="2.5" /></Icono><span>{direccion}</span></li>
          </ul>
        </div>
        <nav className="sf-cols" aria-label="Links del sitio">
          {COLUMNAS.map((c) => (
            <div key={c.titulo} className="sf-col">
              <p className="sf-col-title">{c.titulo}</p>
              <ul>
                {c.links.map((l) => <li key={l.label}><a href={l.href}>{l.label}</a></li>)}
              </ul>
            </div>
          ))}
        </nav>
      </div>
      <div className="sf-bottom">
        <p>©{new Date().getFullYear()} Zensya. Todos los derechos reservados.{modo() !== 'apagado' && <> · <button type="button" className="sf-cookies" onClick={abrirPreferencias}>Preferencias de cookies</button></>}</p>
        {redes.length > 0 && (
          <ul className="sf-social" aria-label="Redes sociales">
            {redes.map((r) => (
              <li key={r.id}>
                <a href={r.url} target="_blank" rel="noopener noreferrer" aria-label={`${r.label} de Zensya (se abre en otra pestaña)`}><Icono>{ICONOS_REDES[r.id]}</Icono></a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
