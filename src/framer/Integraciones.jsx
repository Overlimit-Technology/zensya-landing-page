// Sección "Integraciones" (agregada a la Home, entre el mockup de departamentos y los testimonios).
// Usa el mismo sistema que las secciones de Framer: tag con degradado, título Syne, tarjetas glass
// y las mismas animaciones al entrar en pantalla (spring 70/25/2 desde y 150; revelado por palabra en el tag).
const SPRING = '{"initial":{"opacity":0,"y":150},"transition":{"type":"spring","stiffness":70,"damping":25,"mass":2,"delay":0}}';
const SPRING_GRID = '{"initial":{"opacity":0,"y":150},"transition":{"type":"spring","stiffness":70,"damping":25,"mass":2,"delay":0.15}}';
const TEXT_FX = '{"text":true,"trigger":"inview","initial":{"opacity":0,"y":10,"blur":5},"transition":{"type":"spring","stiffness":80,"damping":30,"mass":1,"delay":0.2},"stagger":0.1}';

const ICONS = {
  more: (
    <svg viewBox="0 0 24 24" fill="none">
      <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
};

const CARDS = [
  { key: 'whatsapp', label: 'WhatsApp', logo: 'logo-whatsapp.svg', mono: 'logo-whatsapp-mono.svg' },
  { key: 'messenger', label: 'Messenger', logo: 'logo-messenger.svg', mono: 'logo-messenger-mono.svg' },
  { key: 'instagram', label: 'Instagram', logo: 'logo-instagram.svg', mono: 'logo-instagram-mono.svg' },
  { key: 'tiktok', label: 'TikTok', logo: 'logo-tiktok.svg', logoDark: 'logo-tiktok-dark.svg', mono: 'logo-tiktok-mono.svg' },
  { key: 'telegram', label: 'Telegram', logo: 'logo-telegram.svg', mono: 'logo-telegram-mono.svg' },
  { key: 'meta', label: 'Meta', logo: 'logo-meta.svg', mono: 'logo-meta-mono.svg' },
  { key: 'klap', label: 'Klap', logo: 'logo-klap.png', logoDark: 'logo-klap-dark.png', wide: true, mono: 'logo-klap-mono.png' },
  { key: 'gcal', label: 'Google Calendar', logo: 'logo-google-calendar.svg', mono: 'logo-google-calendar-mono.svg' },
  { key: 'powerbi', label: 'Power BI', logo: 'logo-power-bi.svg', mono: 'logo-power-bi-mono.svg' },
  { key: 'more', label: 'Ver más', tile: true, more: true },
];

const words = (t) => t.split(' ').map((w, i) => (
  <span key={i} style={{ display: 'inline-block' }}>{w}{' '}</span>
));

export default function Integraciones() {
  return (
    <section className="fx-int" data-framer-name="Integraciones">
      <div className="fx-int-head" data-fx-inview={SPRING}>
        <div className="fx-int-head-text">
          <div className="fx-int-tag" data-fx-inview={TEXT_FX}>
            <p className="framer-text">{words('Integraciones')}</p>
          </div>
          <h2 className="fx-int-title">Conectado con tus<br />plataformas favoritas</h2>
          <p className="fx-int-sub">Centraliza todas tus comunicaciones sin salir de Zensya.</p>
        </div>
        <svg className="fx-int-spark" width="120" height="120" viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <path d="M22.54 3.84a1.5 1.5 0 0 1 2.82 0l1.43 3.9a20.3 20.3 0 0 0 12.36 12.37l3.9 1.43a1.5 1.5 0 0 1 0 2.82l-3.9 1.43a20.3 20.3 0 0 0-12.36 12.36l-1.43 3.9a1.5 1.5 0 0 1-2.82 0l-1.43-3.9A20.3 20.3 0 0 0 8.75 25.79l-3.91-1.43a1.5 1.5 0 0 1 0-2.82l3.91-1.43A20.3 20.3 0 0 0 21.1 7.75l1.43-3.91Z" fill="var(--fx-accent)" />
        </svg>
      </div>
      <div className="fx-int-grid" data-fx-inview={SPRING_GRID}>
        {CARDS.map((c) => (
          <a key={c.key} href={c.more ? '/integraciones' : undefined} className={`fx-int-card${c.tile ? ' is-tile' : ''}${c.logo ? ' is-logo' : ''}${c.more ? ' is-more' : ''}`}>
            <span className={`fx-int-icon${c.wide ? ' is-wide' : ''}`}>
              {c.logo ? (
                <>
                  <img className={c.logoDark ? 'is-light' : undefined} src={`/framer-assets/${c.logo}`} alt="" loading="lazy" decoding="async" />
                  {c.logoDark && <img className="is-dark" src={`/framer-assets/${c.logoDark}`} alt="" loading="lazy" decoding="async" />}
                  {c.mono && <img className="is-mono" src={`/framer-assets/${c.mono}`} alt="" loading="lazy" decoding="async" />}
                </>
              ) : ICONS[c.key]}
            </span>
            <span className="fx-int-label">{c.label}</span>
          </a>
        ))}
      </div>
      <a className="fx-int-cta" href="/contact-us">
        ¿Necesitas una integración personalizada? Hablemos <span aria-hidden="true">→</span>
      </a>
    </section>
  );
}
