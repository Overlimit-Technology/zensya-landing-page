import { useState } from 'react';
import ThemeToggle from './ThemeToggle';

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <div className={`navbar-bar${open ? ' navbar-bar-open' : ''}`}>
      <img className="navbar-logo" src="/assets/zensya/zensya-isologo.png" alt="Zensya" />
      <button
        type="button"
        className="navbar-menu-btn"
        aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
        onClick={() => setOpen((v) => !v)}
      >
        {open ? (
          <span className="navbar-menu-close">×</span>
        ) : (
          <img src="/assets/figma/icon-menu.svg" alt="" width={24} height={24} />
        )}
      </button>
      <div className="navbar-links">
        <div className="navbar-link">Inicio</div>
        <div className="navbar-link">Módulos</div>
        <div className="navbar-link">Plataforma</div>
        <div className="navbar-link">Recursos</div>
        <div className="navbar-link">Contacto</div>
      </div>
      <div className="navbar-actions">
        <ThemeToggle />
        <div className="navbar-login">Ingresar</div>
        <div className="navbar-cta">Hablemos</div>
      </div>
    </div>
  );
}
