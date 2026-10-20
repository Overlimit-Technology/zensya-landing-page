// Contenedor común de las páginas recreadas desde Framer: fuentes, fondo, animaciones y SEO.
// El título y la descripción de cada ruta están en src/lib/seo.js (PAGINAS). Una página puede pasar
// title/description propios (por ejemplo, una guía o un documento legal) y datos estructurados en jsonLd.
import { useLayoutEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import '@fontsource/syne/400.css';
import '@fontsource/syne/500.css';
import '@fontsource/syne/600.css';
import '@fontsource/syne/700.css';
import '@fontsource/syne/800.css';
import '@fontsource/lexend/300.css';
import '@fontsource/lexend/400.css';
import '@fontsource/lexend/600.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import './fx.css';
import { initFx } from './fx';
import { PAGINAS, aplicarSeo } from '../lib/seo';

export default function FramerPage({ slug, breakpoints, title, description, jsonLd, noindex, children }) {
  const ref = useRef(null);
  const { pathname } = useLocation();
  useLayoutEffect(() => {
    const path = pathname.replace(/\/+$/, '') || '/';
    aplicarSeo({ path, title: PAGINAS[path] ? undefined : title, description, jsonLd, noindex });
    window.scrollTo(0, 0);
    const cleanup = initFx(ref.current, breakpoints);
    return () => { cleanup(); };
  }, [slug, pathname]);
  return (
    <div className={`fx-root fx-${slug}`} ref={ref}>
      {children}
    </div>
  );
}
