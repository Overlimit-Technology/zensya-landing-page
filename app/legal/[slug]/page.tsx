import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { ArrowLeft, ArrowUpRight, FileText } from 'lucide-react';
import SubPageShell from '@/components/layout/SubPageShell';
import {
  getLegalContent,
  isLegalSlug,
  legalDocs,
  legalNav,
  legalSlugs,
} from '@/lib/legal';
import { site } from '@/lib/site';

type PageProps = { params: { slug: string } };

export function generateStaticParams() {
  return legalSlugs.map((slug) => ({ slug }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  if (!isLegalSlug(params.slug)) return { title: 'Documento no encontrado — Zensya' };

  const doc = legalDocs[params.slug];
  return {
    title: `${doc.title} — Zensya`,
    description: doc.description,
    alternates: { canonical: `/legal/${params.slug}` },
  };
}

export default function LegalPage({ params }: PageProps) {
  if (!isLegalSlug(params.slug)) notFound();

  const slug = params.slug;
  const doc = legalDocs[slug];
  const content = getLegalContent(slug);
  const siblings = legalNav(slug);

  return (
    <SubPageShell>
      <article className="container mx-auto px-6 pb-24">
        {/* ── Encabezado ─────────────────────────────────────────── */}
        <header className="mx-auto max-w-3xl border-b border-border pb-10">
          <Link
            href="/"
            className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
          >
            <ArrowLeft className="h-4 w-4" />
            Volver al inicio
          </Link>

          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-[13px] font-medium text-primary">
            <FileText className="h-3.5 w-3.5" />
            {doc.eyebrow}
          </div>

          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">{doc.title}</h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            {doc.description}
          </p>
          <p className="mt-6 text-sm text-muted-foreground">
            Última actualización: {site.legal.lastUpdated}
          </p>
        </header>

        {/* ── Contenido markdown ─────────────────────────────────── */}
        <div className="legal-prose mx-auto max-w-3xl pt-10">
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={{
              a: ({ href, children }) => {
                const url = href ?? '#';
                const isInternal = url.startsWith('/') || url.startsWith('#');
                if (isInternal) return <Link href={url}>{children}</Link>;
                return (
                  <a href={url} target="_blank" rel="noopener noreferrer">
                    {children}
                  </a>
                );
              },
              table: ({ children }) => (
                <div className="legal-table-wrap">
                  <table>{children}</table>
                </div>
              ),
            }}
          >
            {content}
          </ReactMarkdown>
        </div>

        {/* ── Navegación entre documentos ────────────────────────── */}
        <nav className="mx-auto mt-16 max-w-3xl border-t border-border pt-10">
          <h2 className="mb-5 text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground">
            Otros documentos
          </h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {siblings.map((item) => (
              <Link
                key={item.slug}
                href={item.href}
                className="group flex items-center justify-between gap-3 rounded-2xl border border-border bg-card p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40"
              >
                <span className="font-semibold">{item.title}</span>
                <ArrowUpRight className="h-4 w-4 flex-shrink-0 text-primary transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            ))}
          </div>

          <p className="mt-8 text-sm text-muted-foreground">
            ¿Dudas sobre privacidad o protección de datos? Escríbenos a{' '}
            <a
              href={`mailto:${site.email.privacy}`}
              className="font-medium text-primary underline-offset-4 hover:underline"
            >
              {site.email.privacy}
            </a>
            .
          </p>
        </nav>
      </article>
    </SubPageShell>
  );
}
