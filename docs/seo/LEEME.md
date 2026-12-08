# SEO técnico del sitio

## Qué se arregló y por qué

Revisión del 07-12-2026 de zensya.cl tal como lo ve un buscador:

| Problema | Efecto | Arreglo |
|---|---|---|
| Todas las URLs entregaban el mismo `index.html` vacío, con el título, la descripción y el canonical de la Home | Google veía `/planes`, `/soluciones`, etc. como copias de la Home hasta ejecutar el JavaScript; los bots de IA (ChatGPT, Claude, Perplexity) y las vistas previas de WhatsApp o LinkedIn no lo ejecutan y no veían nada | `seo-estatico.js` escribe en el build un HTML por ruta con su SEO, sus datos estructurados y un texto base |
| `zensya.cl` redirige a `www.zensya.cl` con **302** (temporal), pero el canonical y el sitemap dicen `zensya.cl` | Señales contradictorias sobre cuál es el dominio | Un solo dominio: `www` → `zensya.cl` con **301** (paso 2) |
| Las rutas que no existen respondían **200** con la Home | Google puede indexar páginas vacías («soft 404») | `404.html` servida con código 404 (paso 3) |
| `/faq`, `/pricing`, `/about-us`… redirigían desde React | Para Google eran páginas 200 duplicadas | 301 en CloudFront |

## Cómo funciona

- `npm run build` genera, además de lo de siempre, `dist/<ruta>/index.html` para cada página de `PAGINAS` (`src/lib/seo.js`) y cada guía del Centro de ayuda, más `dist/404.html`.
- Cada HTML lleva título, descripción, canonical, Open Graph, JSON-LD (Organization en todas; SoftwareApplication en la Home; FAQPage en preguntas frecuentes; migas en guías y legales) y un texto base (`.seo-base`) con el H1, la descripción, el contenido de la guía o las preguntas, y el menú.
- Con JavaScript, el texto base queda oculto (`.js .seo-base` en `index.html`) y React lo reemplaza al cargar; `aplicarSeo()` reutiliza el mismo `#seo-jsonld`, así que no se duplica nada.
- **Una página nueva** sale sola si se agrega a `PAGINAS` en `src/lib/seo.js` (y a `RUTAS` de `vite.config.js` para el sitemap). Una guía nueva sale sola desde `guias-data.js`.
- `npm run preview` sirve las rutas igual que producción: `/planes` → `/planes/index.html` y lo que no existe → 404.

## Pasos en AWS (una sola vez)

> Sin estos pasos el sitio sigue funcionando igual que hoy, pero CloudFront no entrega los HTML por ruta.

1. **Función de CloudFront.** CloudFront → Functions → Create function, runtime `cloudfront-js-2.0`, con el código de [`cloudfront-function.js`](cloudfront-function.js). Publicar y asociarla a la distribución del sitio, comportamiento por defecto, evento **Viewer request**.
2. **Dominio único.**
   - La distribución debe tener `zensya.cl` y `www.zensya.cl` como nombres alternativos (CNAMEs) y un certificado que cubra ambos. La función redirige `www` → `zensya.cl` con 301.
   - Quitar la redirección 302 actual de `zensya.cl` a `www` (puede estar en otra distribución, en un bucket S3 con «redirect requests» o en el proveedor del dominio). Si queda, se forma un bucle con la función.
   - DNS: los dos nombres apuntan a la misma distribución.
3. **Error 404 real.** Distribución → Error pages → Create custom error response:
   - Código **403** → `/404.html`, código de respuesta **404**.
   - Código **404** → `/404.html`, código de respuesta **404**.
   - Borrar la respuesta actual que manda los errores a `/index.html` con 200, si existe.
4. **Invalidar la caché** después de subir el build: `/*`.

### Comprobar

```bash
curl -sI https://www.zensya.cl/planes       # 301 → https://zensya.cl/planes
curl -s https://zensya.cl/planes | grep -o '<title>[^<]*'   # Planes y precios · Zensya
curl -sI https://zensya.cl/no-existe        # 404
curl -sI https://zensya.cl/faq              # 301 → /preguntas-frecuentes
```

## Después de publicar

1. **Google Search Console** (search.google.com/search-console): agregar la propiedad de dominio `zensya.cl`, verificarla con el registro TXT en el DNS y enviar `https://zensya.cl/sitemap.xml`. Revisar a las 1–2 semanas el informe «Páginas».
2. **Prueba de resultados enriquecidos** (search.google.com/test/rich-results) con la Home y `/preguntas-frecuentes`.
3. Hosting en Vercel o Netlify (si se cambia): esas plataformas sirven `/<ruta>/index.html` solas; revisar que la reescritura a `index.html` de `vercel.json` y `public/_redirects` no tape los HTML por ruta.
