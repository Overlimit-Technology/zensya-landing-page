// Animaciones de la página, con los valores sacados del sitio de Framer.
// - data-fx-appear: animación al cargar (config exacta de Framer "appear").
// - data-fx-inview: animación al entrar en pantalla (springs medidas en el sitio publicado).
//   Si tiene "text": true, revela palabra por palabra.
// - Ticker: 100 px/s hacia la izquierda, lineal e infinito.
// - Navbar sticky: aparece cuando scrollY >= alto del hero (tween 0.2s cubic-bezier(.27,0,.51,1)).
import { animate, inView } from 'motion';
import { loginUrl } from '../lib/site.js';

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

  // 4c) Menú lateral en móvil/tablet. En Framer la hamburguesa es solo un ícono dentro de un link a "/",
  // así que al tocarla volvía al inicio. Aquí se intercepta y abre un panel con los links del menú de escritorio.
  const burgers = [...root.querySelectorAll('.framer-tyrklc-container')].map((c) => c.closest('a')).filter(Boolean);
  if (burgers.length) {
    const seen = new Set();
    const links = [...root.querySelectorAll('[data-framer-name="Menu Option"] a')]
      .map((a) => ({ href: a.getAttribute('href'), label: a.textContent.trim() }))
      .filter((l) => l.href && l.label && !seen.has(l.href) && seen.add(l.href));
    const here = window.location.pathname;
    const drawer = document.createElement('div');
    drawer.className = 'fx-drawer';
    drawer.innerHTML = `
      <div class="fx-drawer-backdrop" data-close></div>
      <aside class="fx-drawer-panel" role="dialog" aria-modal="true" aria-label="Menú">
        <div class="fx-drawer-head">
          <a href="/" class="fx-drawer-logo" aria-label="Inicio"><img src="/framer-assets/zensya-mark.png" alt="" /></a>
          <button type="button" class="fx-drawer-close" data-close aria-label="Cerrar menú">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
          </button>
        </div>
        <nav class="fx-drawer-links">
          ${links.map((l, i) => `<a href="${l.href}" style="--i:${i}"${l.href === here ? ' class="is-current" aria-current="page"' : ''}>${l.label}</a>`).join('')}
        </nav>
        <div class="fx-drawer-actions" style="--i:${links.length}">
          <a href="${loginUrl}" class="fx-drawer-btn is-ghost">Ingresar</a>
          <a href="/contact-us" class="fx-drawer-btn">Hablemos</a>
        </div>
      </aside>`;
    root.appendChild(drawer);

    let lastFocus = null;
    const setOpen = (open) => {
      drawer.classList.toggle('is-open', open);
      document.documentElement.classList.toggle('fx-drawer-lock', open);
      burgers.forEach((b) => b.setAttribute('aria-expanded', String(open)));
      if (open) { lastFocus = document.activeElement; drawer.querySelector('.fx-drawer-close').focus(); }
      else lastFocus?.focus?.();
    };
    const onBurger = (e) => { e.preventDefault(); setOpen(true); };
    const onDrawer = (e) => { if (e.target.closest('[data-close]') || e.target.closest('a')) setOpen(false); };
    const onKey = (e) => { if (e.key === 'Escape' && drawer.classList.contains('is-open')) setOpen(false); };
    burgers.forEach((b) => {
      b.setAttribute('role', 'button'); b.setAttribute('aria-label', 'Abrir menú'); b.setAttribute('aria-expanded', 'false');
      b.addEventListener('click', onBurger);
    });
    drawer.addEventListener('click', onDrawer);
    window.addEventListener('keydown', onKey);
    cleanups.push(() => {
      burgers.forEach((b) => b.removeEventListener('click', onBurger));
      window.removeEventListener('keydown', onKey);
      document.documentElement.classList.remove('fx-drawer-lock');
      drawer.remove();
    });
  }

  // 4d) Links a secciones de la Home ("/#precios"): con scroll suave y descontando la barra fija.
  // Si ya se está en la Home se desplaza sin recargar; desde otra página se navega a "/" y se baja al llegar (abajo).
  const irASeccion = (id, suave = true) => {
    const el = document.getElementById(id);
    if (!el) return false;
    const top = el.getBoundingClientRect().top + window.scrollY - (window.innerWidth < 810 ? 80 : 100);
    window.scrollTo({ top, behavior: suave && !skip ? 'smooth' : 'auto' });
    return true;
  };
  const onHashLink = (e) => {
    const a = e.target.closest?.('a[href^="/#"]');
    if (!a || window.location.pathname !== '/') return;
    const id = a.getAttribute('href').slice(2);
    if (irASeccion(id)) { e.preventDefault(); history.replaceState(null, '', `/#${id}`); }
  };
  document.addEventListener('click', onHashLink);
  cleanups.push(() => document.removeEventListener('click', onHashLink));
  if (window.location.pathname === '/' && window.location.hash) {
    const id = decodeURIComponent(window.location.hash.slice(1));
    const t = setTimeout(() => irASeccion(id), 450);
    cleanups.push(() => clearTimeout(t));
  }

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
