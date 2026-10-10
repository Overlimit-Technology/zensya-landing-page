'use client';

import Image from 'next/image';

const footerLinks = {
  Producto: [
    { label: 'Módulos', href: '#paginas' },
    { label: 'Precios', href: '#precios' },
    { label: 'Integraciones', href: '#integraciones' },
    { label: 'Seguridad', href: '#' },
  ],
  Empresa: [
    { label: 'Sobre Zensya', href: '#' },
    { label: 'Blog', href: '#' },
    { label: 'Trabaja con nosotros', href: '#' },
    { label: 'Contacto', href: '#contacto' },
  ],
  Recursos: [
    { label: 'Centro de ayuda', href: '#' },
    { label: 'Guías de inicio', href: '#' },
    { label: 'Estado del sistema', href: '#' },
    { label: 'Soporte técnico', href: '#contacto' },
  ],
  Legal: [
    { label: 'Política de privacidad', href: '#' },
    { label: 'Términos de uso', href: '#' },
    { label: 'Política de cookies', href: '#' },
    { label: 'Cumplimiento normativo', href: '#' },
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
              Plataforma de gestión clínica integral para equipos médicos modernos. Tecnología que simplifica tu operación.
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
