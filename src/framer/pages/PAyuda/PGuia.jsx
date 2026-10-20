// Guía paso a paso (/ayuda/guias/:slug). El contenido está en src/framer/ayuda/guias-data.js.
import { Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Clock, Layers, Lightbulb, LifeBuoy } from 'lucide-react';
import PaginaInterna from '../../PaginaInterna';
import { GUIAS, categoriaPorId, guiaPorSlug } from '../../ayuda/guias-data';
import { BLOQUE, TARJETA } from '../../fx-presets';
import { schemaMigas } from '../../../lib/seo';
import { site } from '../../../lib/site';
import './ayuda.css';

export default function PGuia() {
  const { slug } = useParams();
  const g = guiaPorSlug(slug);
  if (!g) return <Navigate to={site.rutas.ayuda} replace />;
  const cat = categoriaPorId(g.categoria);
  const relacionadas = GUIAS.filter((x) => x.slug !== g.slug).sort((a, b) => (b.categoria === g.categoria) - (a.categoria === g.categoria)).slice(0, 2);
  const migas = [['Inicio', '/'], ['Centro de ayuda', site.rutas.ayuda], [g.titulo, `/ayuda/guias/${g.slug}`]];

  return (
    <PaginaInterna key={slug} title={`${g.titulo} · Centro de ayuda Zensya`} description={`${g.resumen} Guía paso a paso del Centro de ayuda de Zensya.`} jsonLd={[schemaMigas(migas)]}>
      <article className="ay ay-article" data-framer-name="Guía">
        <nav className="ay-crumbs" aria-label="Ruta de navegación">
          <a href={site.rutas.ayuda}><ArrowLeft size={15} aria-hidden="true" />Centro de ayuda</a>
          <span aria-hidden="true">/</span>
          <a href={`${site.rutas.ayuda}#categoria-${cat.id}`}>{cat.titulo}</a>
        </nav>
        <header className="ay-article-head" data-fx-inview={BLOQUE(0)}>
          <h1 className="ay-title is-left">{g.titulo}</h1>
          <p className="ay-sub is-left">{g.resumen}</p>
          <ul className="ay-chips" aria-label="Datos de la guía">
            <li><Clock size={14} aria-hidden="true" />{g.duracion}</li>
            <li><Layers size={14} aria-hidden="true" />{g.pasos.length} pasos</li>
            <li>{g.plan}</li>
          </ul>
        </header>

        <ol className="ay-steps">
          {g.pasos.map((p, i) => (
            <li key={p.titulo} className="ay-step" data-fx-inview={TARJETA(i * 0.08)}>
              <span className="ay-step-n" aria-hidden="true">{i + 1}</span>
              <div><h2>{p.titulo}</h2><p>{p.texto}</p></div>
            </li>
          ))}
        </ol>

        {g.consejos?.length > 0 && (
          <aside className="ay-tip" aria-label="Consejos">
            <Lightbulb size={20} aria-hidden="true" />
            <ul>{g.consejos.map((c) => <li key={c}>{c}</li>)}</ul>
          </aside>
        )}

        <div className="ay-article-help">
          <LifeBuoy size={22} aria-hidden="true" />
          <div><b>¿No te funcionó?</b><span>Abre un ticket y te ayudamos en horario hábil ({site.soporte.horarioCorto}).</span></div>
          <a className="ay-btn" href={`${site.rutas.ayuda}#soporte`}>Contactar a soporte</a>
        </div>

        {relacionadas.length > 0 && (
          <section aria-labelledby="ay-rel-t">
            <h2 id="ay-rel-t" className="ay-sec-title is-small">Otras guías</h2>
            <div className="ay-guides is-compact">
              {relacionadas.map((r) => (
                <a key={r.slug} className="ay-guide" href={`/ayuda/guias/${r.slug}`}>
                  <span className="ay-guide-cat">{categoriaPorId(r.categoria)?.titulo}</span>
                  <h3>{r.titulo}</h3>
                  <p>{r.resumen}</p>
                  <span className="ay-guide-meta"><Clock size={14} aria-hidden="true" />{r.duracion}<ArrowRight className="ay-guide-go" size={16} aria-hidden="true" /></span>
                </a>
              ))}
            </div>
          </section>
        )}
      </article>
    </PaginaInterna>
  );
}
