# Sitio web de Zensya

Sitio en **React + Vite**. Las páginas se recrearon desde Framer y viven en `src/framer/`.

## Correrlo

```bash
npm install      # solo la primera vez
npm run dev      # abre http://localhost:5173 y se recarga al guardar
npm run build    # deja el sitio listo para publicar en dist/ (incluye sitemap.xml)
npm run preview  # prueba el build antes de subirlo
```

## Dónde está cada cosa

```
mi-proyecto/
├── index.html                 ← entrada de Vite + SEO por defecto (lo que se ve al compartir el link)
├── src/
│   ├── App.jsx                ← rutas del sitio
│   ├── index.css              ← Tailwind y colores base
│   ├── lib/
│   │   ├── site.js            ← ⭐ siteConfig: teléfonos, WhatsApp, correos, redes, horario, rutas, datos legales
│   │   ├── plans.js           ← planes y precios
│   │   ├── seo.js             ← título y descripción de cada página
│   │   └── tickets.js         ← envío de tickets del Centro de ayuda
│   ├── content/legal/*.md     ← textos legales (privacidad, términos, cookies)
│   ├── components/Pricing.jsx ← sección de precios de la Home
│   └── framer/                ← páginas, secciones, datos y estilos (ver src/framer/LEEME.md)
├── public/
│   ├── framer-assets/         ← imágenes del sitio
│   ├── og-zensya.png          ← imagen al compartir en WhatsApp/LinkedIn
│   └── robots.txt
├── seo-estatico.js            ← en el build escribe un HTML por página con su SEO (ver docs/seo/LEEME.md)
├── docs/tickets/              ← cómo hacer que los tickets lleguen al WhatsApp del equipo
├── docs/seo/                  ← SEO técnico: qué se arregló y la configuración de CloudFront
├── vercel.json, public/_redirects ← para que las rutas funcionen al recargar en Vercel/Netlify
└── TODO-DATOS-PENDIENTES.md   ← lo que falta completar antes de publicar
```

## Datos que faltan

Busca `[COMPLETAR` en el proyecto. Casi todo se completa en `src/lib/site.js` o con variables de
entorno (`.env.example`).
