// Pixeles de publicidad: Meta (Facebook/Instagram) y Google (Analytics 4 y Ads).
// Los IDs se configuran en el dashboard (/admin → Pixeles) y solo se cargan si la persona aceptó "publicidad".
let cargados = false;
let cfg = null;

const script = (src) => { const s = document.createElement('script'); s.async = true; s.src = src; document.head.appendChild(s); };

export function cargarPixeles(config) {
  if (cargados || !config) return;
  const meta = (config.meta_pixel_id || '').trim();
  const ga4 = (config.ga4_id || '').trim();
  const ads = (config.google_ads_id || '').trim();
  if (!meta && !ga4 && !ads) return;
  cargados = true;
  cfg = config;

  if (meta) {
    /* eslint-disable */
    !function (f, b, e, v, n, t, s) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); }; if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = []; t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s); }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    /* eslint-enable */
    window.fbq('init', meta);
  }
  if (ga4 || ads) {
    script(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ga4 || ads)}`);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() { window.dataLayer.push(arguments); };
    window.gtag('consent', 'default', { ad_storage: 'granted', analytics_storage: 'granted', ad_user_data: 'granted', ad_personalization: 'granted' });
    window.gtag('js', new Date());
    // send_page_view: false porque el sitio es de una sola página: las visitas se envían en cada cambio de ruta
    if (ga4) window.gtag('config', ga4, { send_page_view: false });
    if (ads) window.gtag('config', ads);
  }
}

export function pixelVisita(ruta, { landing = false } = {}) {
  if (!cargados) return;
  if (window.fbq) { window.fbq('track', 'PageView'); if (landing) window.fbq('track', 'ViewContent', { content_name: ruta }); }
  if (window.gtag && cfg?.ga4_id) window.gtag('event', 'page_view', { page_path: ruta, page_location: location.href, page_title: document.title });
}

export function pixelConversion(etiqueta) {
  if (!cargados) return;
  if (window.fbq) window.fbq('track', 'Lead', { content_name: etiqueta });
  if (window.gtag) {
    if (cfg?.ga4_id) window.gtag('event', 'generate_lead', { method: etiqueta });
    if (cfg?.google_ads_id && cfg?.google_ads_label) window.gtag('event', 'conversion', { send_to: `${cfg.google_ads_id}/${cfg.google_ads_label}` });
  }
}

export function pixelVideo(hito) {
  if (!cargados) return;
  if (window.fbq && (hito === '50' || hito === '100')) window.fbq('trackCustom', `VideoVisto${hito}`);
  if (window.gtag && cfg?.ga4_id) window.gtag('event', 'video_progress', { video_percent: hito });
}
