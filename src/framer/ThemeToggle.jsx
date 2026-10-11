// Botón de tema (claro por defecto ↔ oscuro). Guarda la elección en localStorage("zensya-theme"),
// la misma clave que lee index.html al cargar.
import { useEffect, useRef, useState } from 'react';

const read = () => (document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');

export default function ThemeToggle({ floating = false }) {
  const [theme, setTheme] = useState(read);
  const ref = useRef(null);
  const [show, setShow] = useState(!floating);
  const [pos, setPos] = useState(null);

  useEffect(() => {
    // La versión flotante acompaña al ícono de menú de la navbar móvil: solo se muestra si ese ícono se ve.
    if (!floating) return;
    // Se ubica a la izquierda del bloque de acciones (botones en desktop, ícono de menú en móvil).
    const check = () => {
      const el = ref.current; const next = el?.nextElementSibling; const parent = el?.offsetParent;
      const ok = !!next && !!parent && getComputedStyle(next).display !== 'none' && next.getBoundingClientRect().width > 0;
      setShow(ok);
      if (!ok) return;
      const pr = parent.getBoundingClientRect(); const nr = next.getBoundingClientRect();
      // el bloque puede estirarse (tablet): se toma el primer elemento visible dentro de él
      const inside = (r) => r.width > 0 && r.left >= nr.left - 1 && r.right <= nr.right + 1;
      const kids = [...next.children].map((k) => k.getBoundingClientRect()).filter((r) => inside(r) && r.height > 20);
      const inner = [...next.querySelectorAll('[data-highlight], svg')].map((k) => k.getBoundingClientRect()).filter((r) => inside(r) && r.height > 12);
      const rects = inner.length ? inner : kids.length ? kids : [nr];
      const left = Math.min(...rects.map((r) => r.left));
      const small = rects.every((r) => r.width < 60);
      const size = small ? 44 : 56;
      setPos({ right: Math.round(pr.right - left + (small ? 8 : 12)), top: Math.round(nr.top - pr.top + nr.height / 2 - size / 2), size });
    };
    check();
    window.addEventListener('resize', check);
    const t1 = setTimeout(check, 300); const t2 = setTimeout(check, 1500);
    return () => { window.removeEventListener('resize', check); clearTimeout(t1); clearTimeout(t2); };
  }, [floating]);

  useEffect(() => {
    // varias navbars (fija y superior) muestran el botón: se mantienen sincronizadas
    const sync = () => setTheme(read());
    window.addEventListener('fx-theme', sync);
    window.addEventListener('storage', sync);
    return () => { window.removeEventListener('fx-theme', sync); window.removeEventListener('storage', sync); };
  }, []);

  const toggle = (e) => {
    e.preventDefault();
    const next = read() === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('zensya-theme', next); } catch {}
    window.dispatchEvent(new Event('fx-theme'));
  };

  const dark = theme === 'dark';
  return (
    <button
      ref={ref}
      style={!floating ? undefined : show && pos
        ? { right: pos.right, top: pos.top, width: pos.size, height: pos.size }
        : { visibility: 'hidden', pointerEvents: 'none' }}
      type="button"
      className={`fx-theme-toggle${floating ? ' is-floating' : ''}`}
      onClick={toggle}
      aria-label={dark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
      aria-pressed={dark}
      title={dark ? 'Modo claro' : 'Modo oscuro'}
    >
      {dark ? (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.6" />
          <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      ) : (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </button>
  );
}
