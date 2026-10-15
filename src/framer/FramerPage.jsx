// Contenedor común de las páginas recreadas desde Framer: fuentes, fondo y animaciones.
import { useLayoutEffect, useRef } from 'react';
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

export default function FramerPage({ slug, breakpoints, title = 'Zensya', children }) {
  const ref = useRef(null);
  useLayoutEffect(() => {
    document.title = title;
    window.scrollTo(0, 0);
    const cleanup = initFx(ref.current, breakpoints);
    return () => { cleanup(); };
  }, [slug]);
  return (
    <div className={`fx-root fx-${slug}`} ref={ref}>
      {children}
    </div>
  );
}
