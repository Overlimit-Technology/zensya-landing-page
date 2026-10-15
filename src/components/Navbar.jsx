import { useState } from 'react';
import ThemeToggle from './ThemeToggle';
import './Navbar.css';

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
    <nav aria-label="Navegación principal" className={`navbar-bar${open ? ' navbar-bar-open' : ''}`}>
      <a href="/" aria-label="Zensya - Inicio"><img className="navbar-logo" src="/assets/zensya/zensya-isologo.png" alt="Zensya" /></a>
      <button
        type="button"
        className="navbar-menu-btn"
        aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
        aria-expanded={open}
        aria-controls="site-navigation"
        onClick={() => setOpen((v) => !v)}
      >
        {open ? (
          <span className="navbar-menu-close">×</span>
        ) : (
          <img src="/assets/figma/icon-menu.svg" alt="" width={24} height={24} />
        )}
      </button>
      <div id="site-navigation" className="navbar-links" onClick={() => setOpen(false)}>
        <a className="navbar-link" href="/">Inicio</a>
        <a className="navbar-link" href="/soluciones">Módulos</a>
        <a className="navbar-link" href="/pricing">Plataforma</a>
        <a className="navbar-link" href="/blog">Recursos</a>
        <a className="navbar-link" href="/contact-us">Contacto</a>
      </div>
      <div className="navbar-actions">
        <ThemeToggle />
        <button type="button" className="navbar-login">Login</button>
        <a className="navbar-cta" href="/contact-us">Let’s Talk</a>
      </div>
    </nav>
    </header>
  );
}
