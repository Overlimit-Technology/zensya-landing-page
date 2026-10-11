# Sitio recreado desde Framer

Las 8 páginas están en `src/framer/pages/` (PHome, PAboutUs, PPricing, PBlog, PBlogDetails,
PCareers, PJobDetails, PContactUs). Cada una tiene `index.jsx`, `page.css` (CSS de Framer acotado a
esa página, con desktop ≥1200 / tablet 810–1199 / móvil <810) y `sections/` con un archivo por sección.

- `FramerPage.jsx`: contenedor común (fuentes Syne/Lexend/Inter, fondo, animaciones).
- `fx.js`: animaciones (springs medidos en el sitio publicado). `fx.css`: hovers.
- Imágenes en `public/framer-assets/`.
- Acento `#00BFB3` en todo el sitio (reemplaza `#B7FB5B` y `#D6F951`).
- Rutas: `/`, `/about-us`, `/pricing`, `/blog`, `/blog-details`, `/careers`, `/job-details`, `/contact-us`.

Los archivos de la primera versión (`src/framer/sections`, `src/framer/assets`, `src/framer/framer.css`)
ya no se usan; puedes borrarlos. Las páginas antiguas siguen en `src/pages/`.

Después de copiar: `npm install` y `npm run dev`.
