import fs from 'node:fs';
import path from 'node:path';

/**
 * Documentos legales. El contenido vive en `content/legal/<slug>.md`, así que
 * reemplazar un texto legal es cambiar un solo archivo markdown: no hay que
 * tocar componentes ni rutas.
 *
 * Para agregar un documento nuevo: crea el .md y añade su entrada acá.
 */
export const legalDocs = {
  privacidad: {
    title: 'Política de privacidad',
    description:
      'Qué datos personales trata Zensya, con qué finalidad, con quién se comparten y cómo ejercer tus derechos.',
    eyebrow: 'Protección de datos',
  },
  terminos: {
    title: 'Términos y condiciones',
    description:
      'Condiciones de acceso y uso de la plataforma de gestión clínica Zensya.',
    eyebrow: 'Condiciones de uso',
  },
  cookies: {
    title: 'Política de cookies',
    description:
      'Las dos cookies estrictamente necesarias que usa Zensya y por qué no mostramos banner de consentimiento.',
    eyebrow: 'Cookies',
  },
} as const;

export type LegalSlug = keyof typeof legalDocs;

export const legalSlugs = Object.keys(legalDocs) as LegalSlug[];

export function isLegalSlug(value: string): value is LegalSlug {
  return Object.prototype.hasOwnProperty.call(legalDocs, value);
}

/** Lee el markdown del documento desde disco (sólo en el servidor). */
export function getLegalContent(slug: LegalSlug): string {
  const filePath = path.join(process.cwd(), 'content', 'legal', `${slug}.md`);
  return fs.readFileSync(filePath, 'utf8');
}

/** Navegación entre documentos legales, para el pie de cada página. */
export function legalNav(current: LegalSlug) {
  return legalSlugs
    .filter((slug) => slug !== current)
    .map((slug) => ({
      slug,
      href: `/legal/${slug}`,
      title: legalDocs[slug].title,
    }));
}
