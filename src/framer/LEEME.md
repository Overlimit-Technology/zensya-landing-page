# Sitio recreado desde Framer

Páginas en `src/framer/pages/`:

| Carpeta | Ruta |
|---|---|
| PHome | `/` |
| PAboutUs | `/soluciones` |
| PPlanes | `/planes` (comparador en `comparador/`) |
| PIntegraciones | `/integraciones` |
| PFAQ | `/preguntas-frecuentes` |
| PAyuda | `/ayuda` y `/ayuda/guias/:slug` |
| PSeguridad | `/seguridad` |
| PPartnership | `/partnership` |
| PContactUs | `/contact-us` |
| PLegal | `/legal/privacidad`, `/legal/terminos`, `/legal/cookies` |

- Casi todas usan la navbar, el CTA y el footer de la Home (`PHome/sections`): Desktop, Tablet y
  Phone son las tres versiones de Framer; el CSS muestra solo una según el ancho.
- `FramerPage.jsx`: contenedor común (fuentes, animaciones y SEO). `PaginaInterna.jsx`: esqueleto de las páginas nuevas.
- `fx.js`: animaciones. `fx.css`: estilos compartidos. Acento `#50C9D5`.
- Datos: `faq-data.jsx`, `planes-data.js`, `funcionalidades-data.js`, `integraciones-data.js`,
  `partnership-data.js`, `footer-data.js` y `ayuda/guias-data.js`.
- Imágenes en `public/framer-assets/`.

Las plantillas de Framer sin contenido real (blog, empleos, la página de precios antigua) y las
versiones anteriores del sitio se borraron en octubre de 2026; siguen en el historial de git.
