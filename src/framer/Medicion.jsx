// Medición, tests A/B y banner de cookies en todo el sitio público (no en /admin). Se monta una vez en App.jsx.
import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { modo } from '../lib/backend';
import { guardarConsentimiento, leerConsentimiento } from '../lib/consentimiento';
import { aplicarExperimentos, esperarTests } from '../lib/experimentos';
import { configActual, iniciarMedicion, registrarExposicion, registrarVisita } from '../lib/medicion';
import { site } from '../lib/site';
import './medicion.css';

esperarTests();

function BannerCookies() {
  const [visible, setVisible] = useState(false);
  const [detalle, setDetalle] = useState(false);
  const [opc, setOpc] = useState({ medicion: true, publicidad: true });

  useEffect(() => {
    let vivo = true;
    iniciarMedicion().then(() => {
      if (!vivo) return;
      const cfg = configActual();
      const hayPixeles = !!(cfg && (cfg.meta_pixel_id || cfg.ga4_id || cfg.google_ads_id));
      // Solo se pregunta si hay algo que pedir: medición con permiso o pixeles de publicidad
      if (!leerConsentimiento() && cfg && (cfg.medicion_requiere_consentimiento !== false || hayPixeles)) setVisible(true);
    });
    const abrir = () => { const c = leerConsentimiento(); if (c) setOpc({ medicion: c.medicion, publicidad: c.publicidad }); setDetalle(true); setVisible(true); };
    window.addEventListener('zs-consent-abrir', abrir);
    return () => { vivo = false; window.removeEventListener('zs-consent-abrir', abrir); };
  }, []);

  if (!visible) return null;
  const decidir = (c) => { guardarConsentimiento(c); setVisible(false); };
  return (
    <div className="zs-cookies" role="dialog" aria-labelledby="zs-cookies-t" aria-describedby="zs-cookies-d">
      <p id="zs-cookies-t" className="zs-cookies-t">Tu privacidad, a tu manera</p>
      <p id="zs-cookies-d" className="zs-cookies-d">
        Usamos cookies propias para saber qué páginas sirven y mejorarlas, y —si aceptas— pixeles de Meta y Google para mostrarte publicidad relevante.
        {' '}<a href={site.rutas.cookies}>Política de cookies</a>
      </p>
      {detalle && (
        <div className="zs-cookies-opts">
          <label><input type="checkbox" checked disabled /> <span><b>Necesarias</b> Recordar tu elección y el tema claro/oscuro. Siempre activas.</span></label>
          <label><input type="checkbox" checked={opc.medicion} onChange={(e) => setOpc((o) => ({ ...o, medicion: e.target.checked }))} /> <span><b>Medición</b> Visitas y pruebas de diseño del sitio, con datos propios de Zensya.</span></label>
          <label><input type="checkbox" checked={opc.publicidad} onChange={(e) => setOpc((o) => ({ ...o, publicidad: e.target.checked }))} /> <span><b>Publicidad</b> Pixel de Meta y etiquetas de Google para medir nuestras campañas.</span></label>
        </div>
      )}
      <div className="zs-cookies-btns">
        {detalle
          ? <button type="button" className="is-main" onClick={() => decidir(opc)}>Guardar preferencias</button>
          : <button type="button" className="is-main" onClick={() => decidir({ medicion: true, publicidad: true })}>Aceptar todo</button>}
        <button type="button" onClick={() => decidir({ medicion: false, publicidad: false })}>Solo necesarias</button>
        {!detalle && <button type="button" className="is-link" onClick={() => setDetalle(true)}>Configurar</button>}
      </div>
    </div>
  );
}

export default function Medicion() {
  const { pathname } = useLocation();
  const enAdmin = pathname.startsWith('/admin');

  useEffect(() => {
    if (enAdmin || modo() === 'apagado') return;
    const ruta = pathname.replace(/\/+$/, '') || '/';
    let cancelado = false;
    (async () => {
      const redirige = await aplicarExperimentos(ruta, (exp, v) => !cancelado && registrarExposicion(exp, v));
      if (!cancelado && !redirige) registrarVisita(ruta);
    })();
    return () => { cancelado = true; };
  }, [pathname, enAdmin]);

  if (enAdmin || modo() === 'apagado') return null;
  return <BannerCookies />;
}
