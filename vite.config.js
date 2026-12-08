import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { GUIAS } from './src/framer/ayuda/guias-data.js';
import seoEstatico from './seo-estatico.js';

// Páginas que se publican en el sitemap (las guías del Centro de ayuda se suman solas)
const RUTAS = [
  ['/', '1.0'], ['/soluciones', '0.9'], ['/planes', '0.9'], ['/integraciones', '0.8'], ['/preguntas-frecuentes', '0.8'],
  ['/ayuda', '0.8'], ['/seguridad', '0.7'], ['/partnership', '0.6'], ['/contact-us', '0.6'],
  ['/legal/privacidad', '0.3'], ['/legal/terminos', '0.3'], ['/legal/cookies', '0.3'], ['/legal/tratamiento-de-datos', '0.3'],
];

// Genera dist/sitemap.xml en cada build
const sitemap = (dominio) => ({
  name: 'zensya-sitemap',
  apply: 'build',
  generateBundle() {
    const hoy = new Date().toISOString().slice(0, 10);
    const urls = [...RUTAS, ...GUIAS.map((g) => [`/ayuda/guias/${g.slug}`, '0.5'])]
      .map(([ruta, prioridad]) => `  <url><loc>${dominio}${ruta}</loc><lastmod>${hoy}</lastmod><priority>${prioridad}</priority></url>`)
      .join('\n');
    this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n` });
  },
});

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_');
  const dominio = (env.VITE_SITE_URL || 'https://zensya.cl').replace(/\/$/, '');
  return {
    plugins: [react(), sitemap(dominio), seoEstatico({ mode })],
    server: {
      open: true,   // abre el navegador solo al hacer npm run dev
      port: 5173,
      allowedHosts: true, // acepta cualquier dominio (ej: enlaces de ngrok)
    },
    build: {
      outDir: 'dist',
    },
    // Rutas absolutas: el sitio usa URLs como /legal/privacidad o /ayuda/guias/…, y con rutas relativas ('./')
    // esas páginas no cargaban sus archivos al entrar directo o al recargar. El hosting debe redirigir
    // todas las rutas a index.html (ver vercel.json).
    base: '/',
  };
});
