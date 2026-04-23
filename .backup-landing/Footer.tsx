'use client';

import Image from 'next/image';
import { Twitter, Linkedin, Instagram, Mail } from 'lucide-react';

export default function Footer() {
  const footerLinks = {
    producto: [
      { label: 'Caracteristicas', href: '#caracteristicas' },
      { label: 'Precios', href: '#precios' },
      { label: 'Seguridad', href: '#' },
      { label: 'Integraciones', href: '#' },
    ],
    empresa: [
      { label: 'Sobre nosotros', href: '#' },
      { label: 'Blog', href: '#' },
      { label: 'Carreras', href: '#' },
      { label: 'Contacto', href: '#contacto' },
    ],
    recursos: [
      { label: 'Documentacion', href: '#' },
      { label: 'Guias', href: '#' },
      { label: 'API', href: '#' },
      { label: 'Soporte', href: '#' },
    ],
    legal: [
      { label: 'Privacidad', href: '#' },
      { label: 'Terminos', href: '#' },
      { label: 'Cookies', href: '#' },
      { label: 'Licencias', href: '#' },
    ],
  };

  const socialLinks = [
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Mail, href: '#', label: 'Email' },
  ];

  return (
    <footer className="border-t border-[#CBD8DE]/30 py-16">
      <div className="container mx-auto px-6">
        <div className="mb-12 grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <div className="mb-5">
              <Image
                src="/images/Mesa%20de%20trabajo%204.png"
                alt="Zensya"
                width={180}
                height={58}
                className="h-14 w-auto"
              />
            </div>
            <p className="mb-5 max-w-xs text-sm leading-relaxed text-[#4A6572]">
              Software medico disenado por medicos para medicos. Optimiza tu clínica con tecnologia de punta.
            </p>
            <div className="flex gap-2">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#CBD8DE]/40 bg-white/80 text-[#4A6572] transition-all duration-300 hover:border-[#00BFB3]/30 hover:bg-[rgba(0,191,179,0.05)] hover:text-[#00BFB3]"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-[#0A1F2E]">
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-[#4A6572] transition-colors duration-300 hover:text-[#00BFB3]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-[#CBD8DE]/30 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <p className="text-sm text-[#4A6572]">
              &copy; 2026 Zensya. Todos los derechos reservados.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-sm text-[#4A6572] transition-colors duration-300 hover:text-[#00BFB3]">
                Privacidad
              </a>
              <a href="#" className="text-sm text-[#4A6572] transition-colors duration-300 hover:text-[#00BFB3]">
                Terminos
              </a>
              <a href="#" className="text-sm text-[#4A6572] transition-colors duration-300 hover:text-[#00BFB3]">
                Cookies
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
