// SEO estático: después del build escribe un HTML por ruta (dist/<ruta>/index.html) con su título, descripción,
// canonical, Open Graph, datos estructurados (JSON-LD) y un texto base con enlaces internos.
//
// Por qué: el sitio es una SPA y sin esto todas las URLs entregan el mismo index.html vacío, con el título y el
// canonical de la Home. Google lo corrige recién al ejecutar el JavaScript (tarde y no siempre), y los bots de
// ChatGPT, Claude, Perplexity, WhatsApp o LinkedIn no ejecutan JavaScript: veían todas las páginas como la Home.
//
// Los datos salen de los mismos archivos que usa el sitio (src/lib/seo.js, guias-data.js, faq-data.jsx), así que
// no hay que mantener nada aparte. React reemplaza el texto base al cargar (ver .js .seo-base en index.html).
// Para que el hosting sirva estos archivos ver docs/seo/LEEME.md.
import fs from 'node:fs';
import path from 'node:path';
import { createServer } from 'vite';

// Rutas de PAGINAS que no tienen HTML propio porque redirigen a otra
const SIN_HTML = ['/demo'];

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// JSON dentro de <script>: evita que un "</script>" en un texto cierre la etiqueta
const jsonSeguro = (o) => JSON.stringify(o).replace(/</g, '\\u003c');

// Enlaces internos que lleva el texto base de todas las páginas
const MENU = [
  ['/', 'Inicio'], ['/soluciones', 'Soluciones'], ['/planes', 'Planes y precios'], ['/integraciones', 'Integraciones'],
  ['/seguridad', 'Seguridad'], ['/preguntas-frecuentes', 'Preguntas frecuentes'], ['/ayuda', 'Centro de ayuda'],
  ['/partnership', 'Partnership'], ['/contact-us', 'Contacto'],
];

export default function seoEstatico({ mode }) {
  let outDir;
  let root;
  return {
    name: 'zensya-seo-estatico',
    // Corre en el build (genera los HTML) y en npm run preview (los sirve)
    // npm run preview sirve las rutas igual que CloudFront (docs/seo/cloudfront-function.js):
    // /planes → /planes/index.html, y lo que no existe → 404.html con código 404
    configurePreviewServer(server) {
      const dist = path.resolve(server.config.root, server.config.build.outDir);
      server.middlewares.use((req, res, next) => {
        const uri = decodeURIComponent(req.url.split('?')[0]).replace(/\/+$/, '') || '/';
        if (uri === '/' || uri.startsWith('/l/') || path.extname(uri)) return next();
        if (fs.existsSync(path.join(dist, uri, 'index.html'))) {
          req.url = `${uri}/index.html`;
          return next();
        }
        res.statusCode = 404;
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        res.end(fs.readFileSync(path.join(dist, '404.html')));
      });
    },
    apply: (_, env) => env.command === 'build' || env.isPreview,
    configResolved(c) {
      root = c.root;
      outDir = path.resolve(c.root, c.build.outDir);
    },
    async closeBundle() {
      // Servidor de Vite sin red solo para leer los módulos del sitio (resuelve import.meta.env y JSX)
      const vite = await createServer({ root, mode, logLevel: 'error', appType: 'custom', server: { middlewareMode: true, hmr: false, open: false } });
      try {
        const seo = await vite.ssrLoadModule('/src/lib/seo.js');
        const { site } = await vite.ssrLoadModule('/src/lib/site.js');
        const { GUIAS } = await vite.ssrLoadModule('/src/framer/ayuda/guias-data.js');
        const { FAQ_CATEGORIAS } = await vite.ssrLoadModule('/src/framer/faq-data.jsx');
        const { textoPlano } = await vite.ssrLoadModule('/src/framer/FaqItem.jsx');

        const plantilla = fs.readFileSync(path.join(outDir, 'index.html'), 'utf8');
        const faqs = FAQ_CATEGORIAS.flatMap((c) => c.preguntas.map((p) => ({ q: p.q, texto: textoPlano(p.a) })));

        const paginas = Object.entries(seo.PAGINAS)
          .filter(([ruta]) => !SIN_HTML.includes(ruta))
          .map(([ruta, p]) => {
            const jsonLd = [];
            let cuerpo = '';
            if (ruta === '/') jsonLd.push(seo.schemaSoftware());
            if (ruta === '/preguntas-frecuentes') {
              jsonLd.push(seo.schemaFaq(faqs));
              cuerpo = faqs.map((f) => `<h2>${esc(f.q)}</h2><p>${esc(f.texto)}</p>`).join('');
            }
            if (ruta === '/ayuda') {
              cuerpo = `<ul>${GUIAS.map((g) => `<li><a href="/ayuda/guias/${g.slug}">${esc(g.titulo)}</a>: ${esc(g.resumen)}</li>`).join('')}</ul>`;
            }
            if (ruta.startsWith('/legal/')) jsonLd.push(seo.schemaMigas([['Inicio', '/'], [p.title.replace(/ · Zensya$/, ''), ruta]]));
            return { ruta, title: p.title, description: p.description, h1: p.title.replace(/ · Zensya$/, ''), jsonLd, cuerpo };
          });

        // Guías del Centro de ayuda: mismos título, descripción y migas que arma PGuia.jsx
        for (const g of GUIAS) {
          const ruta = `/ayuda/guias/${g.slug}`;
          paginas.push({
            ruta,
            title: `${g.titulo} · Centro de ayuda Zensya`,
            description: `${g.resumen} Guía paso a paso del Centro de ayuda de Zensya.`,
            h1: g.titulo,
            jsonLd: [seo.schemaMigas([['Inicio', '/'], ['Centro de ayuda', '/ayuda'], [g.titulo, ruta]])],
            cuerpo: `<ol>${g.pasos.map((s) => `<li><strong>${esc(s.titulo)}</strong>. ${esc(s.texto)}</li>`).join('')}</ol>`
              + (g.consejos?.length ? `<ul>${g.consejos.map((c) => `<li>${esc(c)}</li>`).join('')}</ul>` : ''),
          });
        }

        const absoluta = (ruta) => new URL(ruta, site.url).href;
        const imagen = absoluta(seo.IMAGEN_COMPARTIR);
        const menu = `<nav><ul>${MENU.map(([r, t]) => `<li><a href="${r}">${esc(t)}</a></li>`).join('')}</ul></nav>`;

        const escribir = (archivo, { ruta, title, description, h1, jsonLd, cuerpo, noindex = false }) => {
          const url = absoluta(ruta);
          const head = [
            `<title>${esc(title)}</title>`,
            `<meta name="description" content="${esc(description)}">`,
            `<meta name="robots" content="${noindex ? 'noindex, follow' : 'index, follow'}">`,
            ...(noindex ? [] : [`<link rel="canonical" href="${esc(url)}">`]),
            `<meta property="og:type" content="${ruta === '/' ? 'website' : 'article'}">`,
            '<meta property="og:site_name" content="Zensya">',
            '<meta property="og:locale" content="es_CL">',
            `<meta property="og:title" content="${esc(title)}">`,
            `<meta property="og:description" content="${esc(description)}">`,
            `<meta property="og:url" content="${esc(url)}">`,
            `<meta property="og:image" content="${esc(imagen)}">`,
            '<meta property="og:image:width" content="1200">',
            '<meta property="og:image:height" content="630">',
            '<meta name="twitter:card" content="summary_large_image">',
            `<meta name="twitter:title" content="${esc(title)}">`,
            `<meta name="twitter:description" content="${esc(description)}">`,
            `<meta name="twitter:image" content="${esc(imagen)}">`,
            // Mismo id que usa aplicarSeo(): al cargar, React lo reemplaza en vez de duplicarlo
            `<script type="application/ld+json" id="seo-jsonld">${jsonSeguro([seo.schemaOrganizacion(), ...jsonLd])}</script>`,
          ].join('\n  ');

          const html = plantilla
            // Quita el SEO por defecto de index.html; se reemplaza por el de esta ruta
            .replace(/\s*<title>[\s\S]*?<\/title>/, '')
            .replace(/\s*<meta (name|property)="(description|robots|og:[^"]+|twitter:[^"]+)"[^>]*>/g, '')
            .replace(/\s*<link rel="canonical"[^>]*>/, '')
            .replace('</head>', `  ${head}\n</head>`)
            .replace('<div id="root"></div>', `<div id="root"><div class="seo-base"><main><h1>${esc(h1)}</h1><p>${esc(description)}</p>${cuerpo}</main>${menu}</div></div>`);

          fs.mkdirSync(path.dirname(archivo), { recursive: true });
          fs.writeFileSync(archivo, html);
        };

        for (const p of paginas) {
          escribir(path.join(outDir, p.ruta === '/' ? 'index.html' : `${p.ruta.slice(1)}/index.html`), p);
        }
        // Página para rutas que no existen: el hosting la entrega con código 404 (ver docs/seo/LEEME.md)
        escribir(path.join(outDir, '404.html'), {
          ruta: '/404', title: 'Página no encontrada · Zensya', h1: 'Página no encontrada',
          description: 'La página que buscas no existe o cambió de dirección. Vuelve al inicio de Zensya o revisa el Centro de ayuda.',
          jsonLd: [], cuerpo: '', noindex: true,
        });
        console.log(`  SEO estático: ${paginas.length} páginas + 404.html`);
      } finally {
        await vite.close();
      }
    },
  };
}
