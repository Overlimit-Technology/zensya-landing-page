// Landing de campaña / VSL (zensya.cl/l/<slug>). El contenido se crea y edita en el dashboard (/admin → Campañas).
// Página sin menú ni distracciones: título, video, puntos clave y un solo llamado a la acción.
// Mide la visita, cuánto del video se ve y el clic en el botón (conversión "vsl_cta"), y envía ViewContent/Lead a los pixeles.
import { useEffect, useMemo, useRef, useState } from 'react';
import { useParams } from 'react-router-dom';
import { ArrowRight, Check, Play } from 'lucide-react';
import { landingPublicada } from '../../../lib/backend';
import { registrarConversion, registrarVideo } from '../../../lib/medicion';
import { contactLink, openContact, site } from '../../../lib/site';
import { aplicarSeo } from '../../../lib/seo';
import { abrirPreferencias } from '../../../lib/consentimiento';
import { cargarYouTube, hitos, tipoVideo } from './video';
import './landing.css';

function Video({ url, titulo }) {
  const v = tipoVideo(url);
  const ytRef = useRef(null);
  const vimeoRef = useRef(null);
  const h = useMemo(() => hitos(registrarVideo), [url]); // cada hito se registra una vez por visita

  useEffect(() => {
    if (!v) return;
    let intervalo = null;
    let jugador = null;
    let vivo = true;
    if (v.tipo === 'youtube') {
      cargarYouTube().then((YT) => {
        if (!vivo || !ytRef.current) return;
        jugador = new YT.Player(ytRef.current, {
          videoId: v.id, host: 'https://www.youtube-nocookie.com',
          playerVars: { rel: 0, modestbranding: 1, playsinline: 1 },
          events: {
            onStateChange: (e) => {
              clearInterval(intervalo);
              if (e.data === YT.PlayerState.PLAYING) {
                h.play();
                intervalo = setInterval(() => { const d = jugador.getDuration(); if (d) h.avance((jugador.getCurrentTime() / d) * 100); }, 1000);
              }
              if (e.data === YT.PlayerState.ENDED) h.avance(100);
            },
          },
        });
      });
    }
    let alMensaje = null;
    if (v.tipo === 'vimeo') {
      alMensaje = (e) => {
        if (!new URL(e.origin).hostname.endsWith('vimeo.com')) return;
        let d = e.data; try { d = typeof d === 'string' ? JSON.parse(d) : d; } catch { return; }
        if (d.event === 'ready') ['play', 'playProgress', 'ended'].forEach((ev) => vimeoRef.current?.contentWindow?.postMessage({ method: 'addEventListener', value: ev }, '*'));
        if (d.event === 'play') h.play();
        if (d.event === 'playProgress') h.avance((d.data?.percent || 0) * 100);
        if (d.event === 'ended') h.avance(100);
      };
      window.addEventListener('message', alMensaje);
    }
    return () => { vivo = false; clearInterval(intervalo); jugador?.destroy?.(); if (alMensaje) window.removeEventListener('message', alMensaje); };
  }, [url, h]);

  if (!v) return <div className="lnd-video is-empty"><span><Play size={34} aria-hidden="true" /></span><p>Aquí va el video de la campaña</p></div>;
  if (v.tipo === 'youtube') return <div className="lnd-video"><div ref={ytRef} title={titulo} /></div>;
  if (v.tipo === 'vimeo') return <div className="lnd-video"><iframe ref={vimeoRef} title={titulo} src={`https://player.vimeo.com/video/${v.id}?api=1&dnt=1${v.hash ? `&h=${v.hash}` : ''}`} allow="autoplay; fullscreen; picture-in-picture" allowFullScreen /></div>;
  if (v.tipo === 'archivo') {
    return <div className="lnd-video"><video src={v.url} controls playsInline preload="metadata" onPlay={h.play} onTimeUpdate={(e) => e.currentTarget.duration && h.avance((e.currentTarget.currentTime / e.currentTarget.duration) * 100)} onEnded={() => h.avance(100)} /></div>;
  }
  return <div className="lnd-video"><iframe title={titulo} src={v.url} allow="autoplay; fullscreen; picture-in-picture" allowFullScreen /></div>;
}

function Cta({ l }) {
  const ir = () => {
    if (l.cta_accion === 'link' && l.cta_link) {
      registrarConversion('vsl_cta');
      const destino = new URL(l.cta_link, location.origin);
      new URLSearchParams(location.search).forEach((v, k) => { if (k.startsWith('utm_') && !destino.searchParams.has(k)) destino.searchParams.set(k, v); });
      setTimeout(() => { location.href = destino.href; }, 150);
      return;
    }
    const campana = new URLSearchParams(location.search).get('utm_campaign');
    const msg = `${l.cta_mensaje || `Hola, vi «${l.titulo}» y quiero probar Zensya.`}${campana ? `\n\n(Campaña: ${campana})` : ''}`;
    openContact(contactLink(site.whatsapp.sales, msg, { subject: `Quiero probar Zensya — ${l.titulo}` }), 'vsl_cta');
  };
  return (
    <div className="lnd-cta">
      <button type="button" className="lnd-btn" onClick={ir}>{l.cta_texto}<ArrowRight size={20} aria-hidden="true" /></button>
      {l.nota && <p className="lnd-nota">{l.nota}</p>}
    </div>
  );
}

export default function PLanding() {
  const { slug } = useParams();
  const [l, setL] = useState(undefined);

  useEffect(() => {
    let vivo = true;
    landingPublicada(slug).then((x) => vivo && setL(x || null)).catch(() => vivo && setL(null));
    return () => { vivo = false; };
  }, [slug]);

  useEffect(() => {
    aplicarSeo({ path: `/l/${slug}`, title: l ? `${l.titulo} · Zensya` : 'Zensya', description: l?.bajada || undefined, noindex: true });
  }, [l, slug]);

  if (l === undefined) return <main className="lnd is-cargando" aria-busy="true" />;
  if (!l) {
    return (
      <main className="lnd">
        <div className="lnd-in lnd-vacia">
          <img className="lnd-logo" src="/framer-assets/zensya-mark.png" alt="Zensya" />
          <h1>Esta página ya no está disponible</h1>
          <p>Puede que la campaña haya terminado. Conoce Zensya en nuestro sitio.</p>
          <a className="lnd-btn" href="/">Ir a zensya.cl<ArrowRight size={20} aria-hidden="true" /></a>
        </div>
      </main>
    );
  }

  const puntos = (l.puntos || []).filter(Boolean);
  return (
    <main className="lnd">
      <div className="lnd-in">
        <header className="lnd-top"><a href="/" aria-label="Zensya, ir al sitio"><img className="lnd-logo" src="/framer-assets/zensya-mark.png" alt="" /><span>Zensya</span></a></header>
        <section className="lnd-hero">
          <h1>{l.titulo}</h1>
          {l.bajada && <p className="lnd-bajada">{l.bajada}</p>}
          <Video url={l.video_url} titulo={l.titulo} />
          <Cta l={l} />
        </section>
        {puntos.length > 0 && (
          <section className="lnd-puntos" aria-label="Lo que obtienes">
            <ul>{puntos.map((p) => <li key={p}><span><Check size={18} strokeWidth={3} aria-hidden="true" /></span>{p}</li>)}</ul>
            <Cta l={l} />
          </section>
        )}
        <footer className="lnd-pie">
          <span>© {new Date().getFullYear()} Zensya</span>
          <a href={site.rutas.privacidad}>Privacidad</a>
          <a href={site.rutas.terminos}>Términos</a>
          <a href={site.rutas.cookies}>Cookies</a>
          <button type="button" onClick={abrirPreferencias}>Preferencias de cookies</button>
        </footer>
      </div>
    </main>
  );
}
