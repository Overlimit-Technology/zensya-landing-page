// Datos del footer (un solo lugar para todo el sitio).
// href '#' = la página todavía no existe.

export const CONTACTO = {
  telefono: '+56 9 4050 1284',
  correo: 'contacto@zensya.cl',
  direccion: 'Av. Providencia 1234, Providencia, Santiago',
};

export const COLUMNAS = [
  { titulo: 'Producto', links: [
    { label: 'Soluciones', href: '/soluciones' },
    { label: 'Planes', href: '/planes' },
    { label: 'App móvil', href: '#' },
    { label: 'Configuración de API', href: '#' },
  ] },
  { titulo: 'Recursos', links: [
    { label: 'Centro de ayuda', href: '#' },
    { label: 'Seguridad', href: '#' },
    { label: 'Partnership', href: '/partnership' },
  ] },
  { titulo: 'Legal', links: [
    { label: 'Política de privacidad', href: '/legal/privacidad' },
    { label: 'Términos y condiciones', href: '/legal/terminos' },
    { label: 'Política de cookies', href: '/legal/cookies' },
  ] },
];

// Redes sociales: completa la URL de cada una. Las que queden vacías no se muestran.
export const REDES = [
  { id: 'instagram', label: 'Instagram', url: '' },
  { id: 'x', label: 'X / Twitter', url: '' },
  { id: 'linkedin', label: 'LinkedIn', url: '' },
  { id: 'tiktok', label: 'TikTok', url: '' },
  { id: 'youtube', label: 'YouTube', url: '' },
];
