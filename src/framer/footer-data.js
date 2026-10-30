// Columnas de links del footer (un solo lugar para todo el sitio).
// Teléfono, correo, dirección y redes sociales vienen de src/lib/site.js (siteConfig).
import { site } from '../lib/site';

const r = site.rutas;

export const COLUMNAS = [
  { titulo: 'Producto', links: [
    { label: 'Soluciones', href: '/soluciones' },
    { label: 'Planes', href: r.precios },
    { label: 'Integraciones', href: '/integraciones' },
  ] },
  { titulo: 'Recursos', links: [
    { label: 'Centro de ayuda', href: r.ayuda },
    { label: 'Seguridad', href: r.seguridad },
    { label: 'Preguntas frecuentes', href: r.faq },
    { label: 'Partnership', href: '/partnership' },
  ] },
  { titulo: 'Legal', links: [
    { label: 'Política de privacidad', href: r.privacidad },
    { label: 'Términos y condiciones', href: r.terminos },
    { label: 'Política de cookies', href: r.cookies },
    { label: 'Tratamiento de datos', href: r.tratamiento },
  ] },
];
