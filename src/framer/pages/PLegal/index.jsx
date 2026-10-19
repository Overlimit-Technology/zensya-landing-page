// Páginas legales (/legal/privacidad, /legal/terminos, /legal/cookies). Misma navbar y footer de la Home.
// El texto vive en src/content/legal/<slug>.md: cambiar un texto legal es reemplazar ese archivo.
// Los recuadros "Pendiente de definición" son citas (> ...) del markdown.
// Para agregar un documento: crea el .md y suma su entrada en DOCS.
import { Link, Navigate, useParams } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { ArrowLeft, ArrowUpRight, FileText } from 'lucide-react';
import FramerPage from '../../FramerPage';
import '../PHome/page.css';
import './legal.css';
import SvgSprite from '../PHome/sections/SvgSprite';
import NavbarDesktop1 from '../PHome/sections/NavbarDesktop1';
import NavbarDesktop from '../PHome/sections/NavbarDesktop';
import Desktop from '../PHome/sections/Desktop';
import Phone from '../PHome/sections/Phone';
import Tablet from '../PHome/sections/Tablet';
import { site } from '../../../lib/site';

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
  cookies: {
    title: 'Política de cookies',
    description: 'Las dos cookies estrictamente necesarias que usa Zensya y por qué no mostramos banner de consentimiento.',
    eyebrow: 'Cookies',
  },
};

const TEXTOS = import.meta.glob('../../../content/legal/*.md', { query: '?raw', import: 'default', eager: true });
const textoDe = (slug) => TEXTOS[`../../../content/legal/${slug}.md`];

// Links del markdown: los internos navegan sin recargar; los externos abren en otra pestaña
const MD = {
  a: ({ href = '#', children }) => (href.startsWith('/')
    ? <Link to={href}>{children}</Link>
    : <a href={href} {...(href.startsWith('#') || href.startsWith('mailto:') ? {} : { target: '_blank', rel: 'noopener noreferrer' })}>{children}</a>),
  table: ({ children }) => <div className="lg-table"><table>{children}</table></div>,
};

export default function PLegal() {
  const { slug } = useParams();
  const doc = DOCS[slug];
  if (!doc) return <Navigate to="/" replace />;
  const otros = Object.entries(DOCS).filter(([s]) => s !== slug);

  return (
    <FramerPage slug="home" key={slug} title={`${doc.title} · Zensya`} breakpoints={{ tablet: 'y1d3ms', mobile: '1lq1kow' }}>
      <SvgSprite />
      <div id="main">
        <div data-framer-root className={'framer-C5kXV framer-jZ0Z2 framer-XlBxb framer-gfeq5 framer-evy3j framer-0hgPJ framer-Ip3pK framer-72rtr7'} style={{ minHeight: '100vh', width: 'auto' }}>
          <article className="lg" data-framer-name="Legal">
            <header className="lg-head">
              <Link className="lg-back" to="/"><ArrowLeft size={16} aria-hidden="true" />Volver al inicio</Link>
              <span className="lg-eyebrow"><FileText size={14} aria-hidden="true" />{doc.eyebrow}</span>
              <h1 className="lg-title">{doc.title}</h1>
              <p className="lg-desc">{doc.description}</p>
              <p className="lg-date">Última actualización: {site.legal.lastUpdated}</p>
            </header>

            <div className="lg-prose">
              <ReactMarkdown remarkPlugins={[remarkGfm]} components={MD}>{textoDe(slug)}</ReactMarkdown>
            </div>

            <nav className="lg-nav" aria-label="Otros documentos legales">
              <h2>Otros documentos</h2>
              <div className="lg-nav-list">
                {otros.map(([s, d]) => (
                  <Link key={s} to={`/legal/${s}`} className="lg-nav-item"><span>{d.title}</span><ArrowUpRight size={16} aria-hidden="true" /></Link>
                ))}
              </div>
              <p className="lg-contact">¿Dudas sobre privacidad o protección de datos? Escríbenos a <a href={`mailto:${site.email.privacy}`}>{site.email.privacy}</a>.</p>
            </nav>
          </article>
          <NavbarDesktop1 />
          <NavbarDesktop />
          <Desktop />
          <Phone />
          <Tablet />
        </div>
      </div>
    </FramerPage>
  );
}
