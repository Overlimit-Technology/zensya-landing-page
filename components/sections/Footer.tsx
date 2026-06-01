'use client';

import Image from 'next/image';

const footerLinks = {
  Producto: [
    { label: 'Características', href: '#caracteristicas' },
    { label: 'Precios', href: '#precios' },
    { label: 'Seguridad', href: '#' },
    { label: 'Integraciones', href: '#' },
  ],
  Empresa: [
    { label: 'Sobre nosotros', href: '#' },
    { label: 'Blog', href: '#' },
    { label: 'Carreras', href: '#' },
    { label: 'Contacto', href: '#contacto' },
  ],
  Recursos: [
    { label: 'Documentación', href: '#' },
    { label: 'Guías', href: '#' },
    { label: 'API', href: '#' },
    { label: 'Soporte', href: '#' },
  ],
  Legal: [
    { label: 'Privacidad', href: '#' },
    { label: 'Términos', href: '#' },
    { label: 'Cookies', href: '#' },
    { label: 'Licencias', href: '#' },
  ],
};

export default function Footer() {
  return (
    <footer className="footer-new">
      <div className="container mx-auto px-6">
        <div className="footer-grid-new">
          {/* Brand */}
          <div className="footer-brand-new">
            <Image
              src="/images/Mesa%20de%20trabajo%204.png"
              alt="Zensya"
              width={180}
              height={58}
              className="h-14 w-auto"
            />
            <p className="footer-tag-new">
              Software médico diseñado por médicos para médicos. Optimiza tu clínica con tecnología de punta.
            </p>
            <a href="mailto:hola@zensya.cl" className="footer-mail-new">
              hola@zensya.cl
            </a>
          </div>

          {/* Link columns */}
          <div className="footer-cols-new">
            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category}>
                <div className="footer-h-new">{category}</div>
                {links.map((link) => (
                  <a key={link.label} href={link.href}>{link.label}</a>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="footer-bot-new">
          <span>© 2026 Zensya. Todos los derechos reservados.</span>
          <span className="footer-legal-new">
            <a href="#">Privacidad</a>
            <a href="#">Términos</a>
            <a href="#">Cookies</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
