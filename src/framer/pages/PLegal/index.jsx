// Páginas legales (/legal/privacidad, /legal/terminos, /legal/cookies). Misma navbar y footer de la Home.
// El texto vive en src/content/legal/<slug>.md: cambiar un texto legal es reemplazar ese archivo.
// En el .md se pueden usar datos de siteConfig (src/lib/site.js) así: {{legal.razonSocial}}, {{email.privacy}}…
// Los datos pendientes "[COMPLETAR: …]" se ven resaltados y los recuadros (> ...) son notas pendientes.
// El índice se arma solo con los títulos "## " del documento.
// Para agregar un documento: crea el .md y suma su entrada en DOCS.
import { Link, Navigate, useParams } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { ArrowLeft, ArrowUpRight, FileText } from 'lucide-react';
import PaginaInterna from '../../PaginaInterna';
import { marcarPendientes } from '../../Completar';
import { textoPlano } from '../../FaqItem';
import { norm } from '../../ayuda/buscar';
import { site } from '../../../lib/site';
import { schemaMigas } from '../../../lib/seo';
import './legal.css';

export const DOCS = {
  privacidad: {
    title: 'Política de privacidad',
    description: 'Qué datos personales trata Zensya, con qué finalidad, con quién se comparten y cómo ejercer tus derechos.',
    eyebrow: 'Protección de datos',
  },
  terminos: {
    title: 'Términos y condiciones',
    description: 'Condiciones de acceso y uso de la plataforma de gestión clínica Zensya.',
    eyebrow: 'Condiciones de uso',
  },
  'tratamiento-de-datos': {
    title: 'Acuerdo de tratamiento de datos',
    description: 'El contrato entre cada clínica y Zensya para el tratamiento de los datos de sus pacientes, conforme al artículo 15 bis de la Ley 21.719.',
    eyebrow: 'Para clínicas',
  },
  cookies: {
    title: 'Política de cookies',
    description: 'Qué guardan en tu navegador el sitio web y la plataforma Zensya, para qué sirve y cómo controlarlo.',
    eyebrow: 'Cookies',
  },
};

const TEXTOS = import.meta.glob('../../../content/legal/*.md', { query: '?raw', import: 'default', eager: true });
// Reemplaza {{grupo.campo}} por el valor de siteConfig (si no existe, queda marcado como pendiente)
const rellenar = (md) => md.replace(/\{\{\s*([\w.]+)\s*\}\}/g, (_, ruta) => ruta.split('.').reduce((o, k) => o?.[k], site) ?? `[COMPLETAR: ${ruta}]`);
const textoDe = (slug) => rellenar(TEXTOS[`../../../content/legal/${slug}.md`] || '');

// "4. Con quién compartimos datos" → "4-con-quien-compartimos-datos" (sirve de ancla)
export const anclaDe = (t) => norm(t).replace(/[^a-z0-9ñ]+/g, '-').replace(/^-|-$/g, '');
const indiceDe = (md) => [...md.matchAll(/^## (.+)$/gm)].map((m) => ({ titulo: m[1].replace(/\*\*/g, '').trim(), id: anclaDe(m[1].replace(/\*\*/g, '')) }));

const conMarcas = (Tag) => ({ children, node: _n, ...p }) => <Tag {...p}>{marcarPendientes(children)}</Tag>;

// Links del markdown: los internos navegan sin recargar; los externos abren en otra pestaña
const MD = {
  a: ({ href = '#', children }) => (href.startsWith('/')
    ? <Link to={href}>{children}</Link>
    : <a href={href} {...(href.startsWith('#') || href.startsWith('mailto:') ? {} : { target: '_blank', rel: 'noopener noreferrer' })}>{children}</a>),
  table: ({ children }) => <div className="lg-table"><table>{children}</table></div>,
  h2: ({ children }) => <h2 id={anclaDe(textoPlano(children))}>{marcarPendientes(children)}</h2>,
  p: conMarcas('p'),
  li: conMarcas('li'),
  td: conMarcas('td'),
  strong: conMarcas('strong'),
};

export default function PLegal() {
  const { slug } = useParams();
  const doc = DOCS[slug];
  if (!doc) return <Navigate to="/" replace />;
  const otros = Object.entries(DOCS).filter(([s]) => s !== slug);
  const md = textoDe(slug);
  const indice = indiceDe(md);

  return (
    <PaginaInterna key={slug} title={`${doc.title} · Zensya`} description={doc.description} jsonLd={[schemaMigas([['Inicio', '/'], [doc.title, `/legal/${slug}`]])]}>
      <article className="lg" data-framer-name="Legal">
        <header className="lg-head">
          <Link className="lg-back" to="/"><ArrowLeft size={16} aria-hidden="true" />Volver al inicio</Link>
          <span className="lg-eyebrow"><FileText size={14} aria-hidden="true" />{doc.eyebrow}</span>
          <h1 className="lg-title">{doc.title}</h1>
          <p className="lg-desc">{doc.description}</p>
          <p className="lg-date">Última actualización: {marcarPendientes(site.legal.ultimaActualizacion)}</p>
        </header>

        {indice.length > 2 && (
          <nav className="lg-toc" aria-labelledby="lg-toc-t">
            <h2 id="lg-toc-t">Índice</h2>
            <ol>{indice.map((h) => <li key={h.id}><a href={`#${h.id}`}>{h.titulo}</a></li>)}</ol>
          </nav>
        )}

        <div className="lg-prose">
          <ReactMarkdown remarkPlugins={[remarkGfm]} components={MD}>{md}</ReactMarkdown>
        </div>

        <nav className="lg-nav" aria-label="Otros documentos legales">
          <h2>Otros documentos</h2>
          <div className="lg-nav-list">
            {otros.map(([s, d]) => (
              <Link key={s} to={`/legal/${s}`} className="lg-nav-item"><span>{d.title}</span><ArrowUpRight size={16} aria-hidden="true" /></Link>
            ))}
            <Link to={site.rutas.seguridad} className="lg-nav-item"><span>Seguridad</span><ArrowUpRight size={16} aria-hidden="true" /></Link>
          </div>
          <p className="lg-contact">¿Dudas sobre privacidad o protección de datos? Escríbenos a <a href={`mailto:${site.email.privacy}`}>{site.email.privacy}</a>.</p>
        </nav>
      </article>
    </PaginaInterna>
  );
}
