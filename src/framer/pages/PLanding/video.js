// Reconoce el link de un video (YouTube, Vimeo, archivo .mp4/.webm u otro embed) y mide cuánto se ve:
// "play", "25", "50", "75" y "100" (% del video), una vez cada uno por visita.
export function tipoVideo(url = '') {
  const u = url.trim();
  if (!u) return null;
  let m = u.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([\w-]{11})/);
  if (m) return { tipo: 'youtube', id: m[1] };
  m = u.match(/vimeo\.com\/(?:video\/)?(\d+)(?:\/(\w+))?/);
  if (m) return { tipo: 'vimeo', id: m[1], hash: m[2] };
  if (/\.(mp4|webm|ogg|mov)(\?|$)/i.test(u)) return { tipo: 'archivo', url: u };
  if (u.startsWith('https://')) return { tipo: 'embed', url: u };
  return null;
}

// Marca cada hito una sola vez
export function hitos(alHito) {
  const vistos = new Set();
  const marcar = (h) => { if (!vistos.has(h)) { vistos.add(h); alHito(h); } };
  return {
    play: () => marcar('play'),
    avance: (pct) => { for (const q of [25, 50, 75]) if (pct >= q) marcar(String(q)); if (pct >= 97) marcar('100'); },
  };
}

let ytPromesa = null;
export function cargarYouTube() {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  if (!ytPromesa) {
    ytPromesa = new Promise((ok) => {
      const previo = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => { previo?.(); ok(window.YT); };
      const s = document.createElement('script');
      s.src = 'https://www.youtube.com/iframe_api';
      s.async = true;
      document.head.appendChild(s);
    });
  }
  return ytPromesa;
}
