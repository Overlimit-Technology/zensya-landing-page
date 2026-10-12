// Animaciones de la página, con los valores sacados del sitio de Framer.
// - data-fx-appear: animación al cargar (config exacta de Framer "appear").
// - data-fx-inview: animación al entrar en pantalla (springs medidas en el sitio publicado).
//   Si tiene "text": true, revela palabra por palabra.
// - Ticker: 100 px/s hacia la izquierda, lineal e infinito.
// - Navbar sticky: aparece cuando scrollY >= alto del hero (tween 0.2s cubic-bezier(.27,0,.51,1)).
import { animate, inView } from 'motion';

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function spring(t = {}, extraDelay = 0) {
  if (t.type === 'spring') {
    return { type: 'spring', stiffness: t.stiffness, damping: t.damping, mass: t.mass ?? 1, delay: (t.delay ?? 0) + extraDelay };
  }
  return { duration: t.duration ?? 0.3, ease: t.ease ?? [0.27, 0, 0.51, 1], delay: (t.delay ?? 0) + extraDelay };
}

function pick(values) {
  const out = {};
  for (const k of ['opacity', 'x', 'y', 'scale', 'rotate']) if (values[k] !== undefined) out[k] = values[k];
  if (values.blur !== undefined) out.filter = `blur(${values.blur}px)`;
  return out;
}

function finalOf(initial) {
  const out = {};
  if (initial.opacity !== undefined) out.opacity = 1;
  if (initial.x !== undefined) out.x = 0;
  if (initial.y !== undefined) out.y = 0;
  if (initial.scale !== undefined) out.scale = 1;
  if (initial.rotate !== undefined) out.rotate = 0;
  if (initial.blur !== undefined) out.filter = 'blur(0px)';
  return out;
}

function wordsOf(host) {
  // Framer envuelve cada palabra en <span style="display:inline-block">
  return [...host.querySelectorAll('span')].filter((s) => s.style.display === 'inline-block');
}

export function initFx(root, bp = {}) {
  // Framer guarda la animación de carga por breakpoint (default = desktop, y la id del breakpoint)
  const w = window.innerWidth;
  const bpKey = w >= 1200 ? 'default' : w >= 810 ? bp.tablet : bp.mobile;
  const cleanups = [];
  const skip = reduced();

  // 1) Animaciones al cargar
  root.querySelectorAll('[data-fx-appear]').forEach((el) => {
    const all = JSON.parse(el.dataset.fxAppear);
    const cfg = all.initial ? all : (all[bpKey] || all.default || Object.values(all).find(Boolean));
    if (!cfg || !cfg.initial) return;
    const from = pick(cfg.initial);
    const to = pick(cfg.animate);
    // sin animación: se muestra directo en su estado final (el HTML trae el estado inicial inline)
    if (skip) { animate(el, to, { duration: 0 }); return; }
    animate(el, from, { duration: 0 });
    animate(el, to, spring(cfg.animate.transition));
  });

  // 2) Animaciones al entrar en pantalla y revelado de texto
  const counters = {};
  root.querySelectorAll('[data-fx-inview]').forEach((el) => {
    const cfg = JSON.parse(el.dataset.fxInview);
    if (cfg.text) {
      const words = wordsOf(el);
      if (skip || !words.length) return;
      words.forEach((w) => animate(w, pick(cfg.initial), { duration: 0 }));
      const run = () => words.forEach((w, i) => animate(w, finalOf(cfg.initial), spring(cfg.transition, i * cfg.stagger)));
      if (cfg.trigger === 'appear') run();
      else {
        let t = el;
        while (t !== root && t.parentElement && getComputedStyle(t).display === 'contents') t = t.parentElement;
        cleanups.push(inView(t, () => { run(); }, { amount: 0 }));
      }
      return;
    }
    let extra = 0;
    if (cfg.delays) {
      const key = el.className;
      const i = counters[key] = (counters[key] ?? -1) + 1;
      extra = cfg.delays[i % cfg.delays.length];
    }
    if (skip) return;
    animate(el, pick(cfg.initial), { duration: 0 });
    // Se observa el contenedor (no el elemento desplazado): si el elemento arranca fuera de un
    // contenedor con overflow:hidden, el IntersectionObserver nunca lo vería entrar.
    let target = el.parentElement || el;
    while (target !== root && target.parentElement && getComputedStyle(target).display === 'contents') target = target.parentElement;
    cleanups.push(inView(target, () => { animate(el, finalOf(cfg.initial), spring(cfg.transition, extra)); }, { amount: 0 }));
  });

  // 3) Ticker de logos: Framer renderiza un solo set y lo duplica en el navegador.
  // Cualquier Ticker de Framer: <section> con máscara de degradado que contiene un <ul> horizontal.
  [...root.querySelectorAll('section > ul')].filter((ul) => /mask-image|linear-gradient/.test(ul.parentElement.getAttribute('style') || '')).forEach((ul) => {
    ul.parentElement.style.opacity = '1';
    if (skip) return;
    let base = [...ul.children].filter((li) => !li.dataset.fxClone);
    if (!base.length) return;
    let anim;
    const start = () => {
      anim?.cancel();
      ul.querySelectorAll('[data-fx-clone]').forEach((c) => c.remove());
      const gap = parseFloat(getComputedStyle(ul).columnGap || getComputedStyle(ul).gap) || 0;
      const first = base[0], last = base[base.length - 1];
      const setW = last.offsetLeft + last.offsetWidth - first.offsetLeft + gap;
      const copies = Math.max(1, Math.ceil((ul.parentElement.offsetWidth * 2) / setW));
      for (let c = 0; c < copies; c++) base.forEach((li) => { const k = li.cloneNode(true); k.dataset.fxClone = '1'; k.setAttribute('aria-hidden', 'true'); ul.appendChild(k); });
      anim = ul.animate([{ transform: 'translateX(0px)' }, { transform: `translateX(${-setW}px)` }], { duration: (setW / 100) * 1000, iterations: Infinity, easing: 'linear' });
    };
    start();
    let lastW = ul.parentElement.offsetWidth;
    const ro = new ResizeObserver(() => { const w = ul.parentElement.offsetWidth; if (w !== lastW) { lastW = w; start(); } });
    ro.observe(ul.parentElement);
    cleanups.push(() => { ro.disconnect(); anim?.cancel(); });
  });

  // 4) Navbar sticky
  const sticky = [...root.querySelectorAll('[style*="translateY(-150px)"]')].find((e) => e.querySelector('nav') && !e.hasAttribute('data-fx-appear'));
  const pageRoot = root.querySelector('[data-framer-root]');
  const hero = pageRoot && [...pageRoot.children].find((c) => c.offsetHeight > 0);
  if (sticky && hero) {
    sticky.style.transition = 'transform 0.2s cubic-bezier(0.27, 0, 0.51, 1)';
    sticky.classList.add('fx-sticky-nav');
    let shown = null;
    const onScroll = () => {
      const s = window.scrollY >= hero.offsetHeight;
      if (s !== shown) { shown = s; sticky.style.transform = s ? 'none' : 'translateY(-150px)'; }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    cleanups.push(() => window.removeEventListener('scroll', onScroll));
  }

  // 4b) Barra superior fija: al bajar recibe fondo para que el contenido no se transparente
  const onTop = () => document.documentElement.classList.toggle('fx-scrolled', window.scrollY > 8);
  onTop();
  window.addEventListener('scroll', onTop, { passive: true });
  cleanups.push(() => window.removeEventListener('scroll', onTop));

  // 5) Capturas con versión clara/oscura según el tema
  const syncImgs = () => {
    const light = document.documentElement.dataset.theme !== 'dark';
    root.querySelectorAll('img[data-fx-light]').forEach((img) => {
      const want = light ? img.dataset.fxLight : img.dataset.fxDark;
      if (img.getAttribute('src') !== want) img.setAttribute('src', want);
    });
  };
  syncImgs();
  window.addEventListener('fx-theme', syncImgs);
  window.addEventListener('storage', syncImgs);
  cleanups.push(() => { window.removeEventListener('fx-theme', syncImgs); window.removeEventListener('storage', syncImgs); });

  return () => cleanups.forEach((c) => typeof c === 'function' && c());
}
