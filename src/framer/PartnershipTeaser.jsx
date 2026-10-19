// Bloque del programa de Partnership en la Home (entre Precios y Preguntas frecuentes).
// Es solo la invitación: el detalle completo vive en /partnership.
import { Link } from 'react-router-dom';
import { ArrowUpRight, Building, Handshake, Plug, Store, Users } from 'lucide-react';
import './partnership-teaser.css';

const BLOQUE = JSON.stringify({ initial: { opacity: 0, y: 150 }, transition: { type: 'spring', stiffness: 70, damping: 25, mass: 2, delay: 0.1 } });

const MODALIDADES = [
  { icon: Users, label: 'Referidor', desc: 'Presentas, nosotros cerramos' },
  { icon: Store, label: 'Revendedor', desc: 'Zensya en tu catálogo' },
  { icon: Plug, label: 'Integrador', desc: 'Conectas tu software vía FHIR' },
  { icon: Building, label: 'Gremio', desc: 'Convenio para tus socios' },
];

export default function PartnershipTeaser() {
  return (
    <section className="ptz" id="partnership" data-framer-name="Partnership">
      <div className="ptz-card" data-fx-inview={BLOQUE}>
        <div className="ptz-text">
          <span className="ptz-tag"><Handshake size={15} aria-hidden="true" />Programa de Partnership</span>
          <h2 className="ptz-title">¿Trabajas con clínicas? <span>Trabajemos juntos</span></h2>
          <p className="ptz-sub">
            Abrimos el programa a quienes ya están en el sector salud: consultoras de TI, proveedores, colegios
            profesionales y software que necesita conversar con una ficha clínica. Cuatro modalidades, condiciones
            a conversar y soporte técnico real detrás.
          </p>
          <div className="ptz-actions">
            <Link className="ptz-btn" to="/partnership">Conocer el programa <ArrowUpRight size={18} aria-hidden="true" /></Link>
            <Link className="ptz-btn is-ghost" to="/partnership#postular">Postular ahora</Link>
          </div>
        </div>
        <ul className="ptz-grid" aria-label="Modalidades del programa">
          {MODALIDADES.map(({ icon: Icono, label, desc }) => (
            <li key={label} className="ptz-item">
              <span className="ptz-ico"><Icono size={20} strokeWidth={1.9} aria-hidden="true" /></span>
              <b>{label}</b>
              <small>{desc}</small>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
