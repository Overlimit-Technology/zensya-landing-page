// SEO de todas las páginas: título, descripción, canonical, vista previa al compartir (Open Graph / X) y datos
// estructurados (JSON-LD). FramerPage llama a aplicarSeo() al montar cada página.
// Para cambiar el título o la descripción de una página, edita PAGINAS (la clave es la ruta).
import { site } from './site';
import { plans } from './plans';

const MARCA = 'Zensya';
export const IMAGEN_COMPARTIR = '/og-zensya.png'; // 1200×630, generada desde la marca

// Títulos de 50–60 caracteres y descripciones de 140–160: es lo que Google muestra completo.
export const PAGINAS = {
  '/': {
    title: 'Zensya · Software de gestión para clínicas y centros médicos en Chile',
    description: 'Zensya se encarga de lo operativo de tu clínica: agenda, mensajes, cobros, honorarios y caja en un solo lugar, para que tu equipo se dedique a los pacientes. Prueba 7 días gratis.',
  },
  '/soluciones': {
    title: 'Soluciones para clínicas y consultas · Zensya',
    description: '75 tareas que tu equipo deja de hacer a mano: confirmaciones, mensajes, fichas, boletas, honorarios y arqueos. Mira cómo Zensya las resuelve en tu clínica o centro médico.',
  },
  '/planes': {
    title: 'Planes y precios · Zensya',
    description: 'Planes Basic, Pro y Enterprise de Zensya desde USD 59 al mes, con 20% de descuento anual. Calcula cuál le conviene a tu centro. 7 días gratis, sin tarjeta de crédito.',
  },
  '/integraciones': {
    title: 'Integraciones: IMED, Recemed, Transbank y más · Zensya',
    description: 'Conecta Zensya con IMED, Recemed, Fonasa, Isapres, Transbank, Mercado Pago, Google Calendar, WhatsApp y las herramientas que ya usa tu centro.',
  },
  '/preguntas-frecuentes': {
    title: 'Preguntas frecuentes · Zensya',
    description: 'Resolvemos tus dudas sobre la agenda, los pagos, la seguridad de los datos, las integraciones, el soporte y los planes de Zensya.',
  },
  '/ayuda': {
    title: 'Centro de ayuda · Zensya',
    description: 'Guías paso a paso, preguntas frecuentes y soporte para usar Zensya en tu clínica. Busca una respuesta o abre un ticket con nuestro equipo.',
  },
  '/seguridad': {
    title: 'Seguridad y protección de datos de salud · Zensya',
    description: 'Cómo protege Zensya los datos de tus pacientes: cifrado, respaldos automáticos, control de acceso por roles y cumplimiento de la Ley 19.628 y la Ley 21.719.',
  },
  '/partnership': {
    title: 'Partnership: crece junto a Zensya',
    description: 'Embajador, socio comercial o socio tecnológico: recomienda o integra Zensya y gana comisiones por cada clínica que se suma.',
  },
  '/demo': {
    title: 'Demo interactiva del software · Zensya',
    description: 'Recorre una versión de ejemplo de Zensya: vista general, agenda, CRM, historial de pacientes y cita clínica, con datos ficticios.',
  },
  '/contact-us': {
    title: 'Contacto · Zensya',
    description: 'Habla con el equipo de Zensya: agenda una demo, resuelve tus dudas comerciales o cuéntanos qué necesita tu clínica.',
  },
  '/legal/privacidad': {
    title: 'Política de privacidad · Zensya',
    description: 'Qué datos personales trata Zensya, con qué finalidad, con quién se comparten y cómo ejercer tus derechos según la Ley 19.628 y la Ley 21.719.',
  },
  '/legal/terminos': { title: 'Términos y condiciones · Zensya', description: 'Condiciones de acceso y uso de la plataforma de gestión clínica Zensya.' },
  '/legal/tratamiento-de-datos': { title: 'Acuerdo de tratamiento de datos · Zensya', description: 'El acuerdo entre cada clínica y Zensya para tratar los datos de sus pacientes: finalidad, seguridad, subencargados, vulneraciones y devolución de datos.' },
  '/legal/cookies': { title: 'Política de cookies · Zensya', description: 'Qué cookies y almacenamiento usan el sitio web y la plataforma Zensya, y cómo controlarlos.' },
};

const absoluta = (ruta) => new URL(ruta, site.url).href;

function meta(attr, clave, valor) {
  let el = document.head.querySelector(`meta[${attr}="${clave}"]`);
  if (!el) { el = document.createElement('meta'); el.setAttribute(attr, clave); document.head.appendChild(el); }
  el.setAttribute('content', valor);
}

function link(rel, href) {
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) { el = document.createElement('link'); el.rel = rel; document.head.appendChild(el); }
  el.href = href;
}

// Datos estructurados de la marca: se agregan en todas las páginas
export function schemaOrganizacion() {
  const redes = site.redes.filter((r) => r.url).map((r) => r.url);
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: MARCA,
    url: site.url,
    logo: absoluta('/framer-assets/zensya-mark.png'),
    email: site.email.general,
    telephone: site.contacto.telefono,
    ...(redes.length ? { sameAs: redes } : {}),
    contactPoint: [{
      '@type': 'ContactPoint', contactType: 'customer support', email: site.email.soporte, areaServed: 'CL', availableLanguage: 'es',
      hoursAvailable: { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '08:00', closes: '20:00' },
    }],
  };
}

// Producto con sus precios (salen de src/lib/plans.js): Google puede mostrarlos en los resultados
export function schemaSoftware() {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: MARCA,
    applicationCategory: 'BusinessApplication',
    applicationSubCategory: 'Software de gestión clínica',
    operatingSystem: 'Web',
    url: site.url,
    description: PAGINAS['/'].description,
    offers: plans.map((p) => ({ '@type': 'Offer', name: `Plan ${p.name}`, price: String(p.monthlyPrice), priceCurrency: 'USD', url: absoluta(site.rutas.precios) })),
  };
}

export function schemaFaq(preguntas) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: preguntas.map(({ q, texto }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: texto } })),
  };
}

export function schemaMigas(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map(([nombre, ruta], i) => ({ '@type': 'ListItem', position: i + 1, name: nombre, item: absoluta(ruta) })),
  };
}

/**
 * Aplica el SEO de la página actual. Lo que no se pase se toma de PAGINAS según la ruta.
 * @param {{ path: string, title?: string, description?: string, image?: string, jsonLd?: object[], noindex?: boolean }} o
 */
export function aplicarSeo({ path, title, description, image = IMAGEN_COMPARTIR, jsonLd = [], noindex = false }) {
  const base = PAGINAS[path] || {};
  const t = title || base.title || MARCA;
  const d = description || base.description || PAGINAS['/'].description;
  const url = absoluta(path);

  document.title = t;
  meta('name', 'description', d);
  meta('name', 'robots', noindex ? 'noindex, follow' : 'index, follow');
  link('canonical', url);
  meta('property', 'og:type', path === '/' ? 'website' : 'article');
  meta('property', 'og:site_name', MARCA);
  meta('property', 'og:locale', 'es_CL');
  meta('property', 'og:title', t);
  meta('property', 'og:description', d);
  meta('property', 'og:url', url);
  meta('property', 'og:image', absoluta(image));
  meta('name', 'twitter:card', 'summary_large_image');
  meta('name', 'twitter:title', t);
  meta('name', 'twitter:description', d);
  meta('name', 'twitter:image', absoluta(image));

  document.getElementById('seo-jsonld')?.remove();
  const datos = [schemaOrganizacion(), ...(path === '/' ? [schemaSoftware()] : []), ...jsonLd];
  const s = document.createElement('script');
  s.type = 'application/ld+json';
  s.id = 'seo-jsonld';
  s.textContent = JSON.stringify(datos);
  document.head.appendChild(s);
}
