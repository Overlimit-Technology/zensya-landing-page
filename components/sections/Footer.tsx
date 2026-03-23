'use client';

import Image from 'next/image';
import { Twitter, Linkedin, Instagram, Mail } from 'lucide-react';

export default function Footer() {
  const footerLinks = {
    producto: ['Caracteristicas', 'Precios', 'Seguridad', 'Integraciones'],
    empresa: ['Sobre nosotros', 'Blog', 'Carreras', 'Contacto'],
    recursos: ['Documentacion', 'Guias', 'API', 'Soporte'],
    legal: ['Privacidad', 'Terminos', 'Cookies', 'Licencias'],
  };

  return (
    <footer className="border-t border-sky-100/80 py-12">
      <div className="container mx-auto px-6">
        <div className="mb-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-1">
            <div className="mb-4">
              <Image
                src="/images/Mesa%20de%20trabajo%204.png"
                alt="Zensya"
                width={180}
                height={58}
                className="h-14 w-auto"
              />
            </div>
            <p className="mb-4 text-sm text-slate-500">
              Software medico disenado por medicos para medicos.
            </p>
            <div className="flex gap-3">
              {[Twitter, Linkedin, Instagram, Mail].map((Icon, index) => (
                <a
                  key={index}
                  href="#"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/80 bg-white/90 text-slate-500 transition-colors hover:bg-slate-50 hover:text-sky-600"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-4 font-semibold text-slate-900">Producto</h3>
            <ul className="space-y-2">
              {footerLinks.producto.map((link) => (
                <li key={link}>
                  <a href="#" className="text-sm text-slate-500 transition-colors hover:text-sky-600">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-semibold text-slate-900">Empresa</h3>
            <ul className="space-y-2">
              {footerLinks.empresa.map((link) => (
                <li key={link}>
                  <a href="#" className="text-sm text-slate-500 transition-colors hover:text-sky-600">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-semibold text-slate-900">Recursos</h3>
            <ul className="space-y-2">
              {footerLinks.recursos.map((link) => (
                <li key={link}>
                  <a href="#" className="text-sm text-slate-500 transition-colors hover:text-sky-600">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-semibold text-slate-900">Legal</h3>
            <ul className="space-y-2">
              {footerLinks.legal.map((link) => (
                <li key={link}>
                  <a href="#" className="text-sm text-slate-500 transition-colors hover:text-sky-600">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-sky-100/80 pt-8 text-center text-sm text-slate-500">
          <p>(c) 2026 Zensya. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
