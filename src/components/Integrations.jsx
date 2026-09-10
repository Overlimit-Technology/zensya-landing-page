import Reveal from './Reveal';
import RevealText from './RevealText';

const ICONS = {
  whatsapp: (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2.5C6.75 2.5 2.5 6.75 2.5 12c0 1.77.49 3.42 1.33 4.84L2.5 21.5l4.79-1.26A9.44 9.44 0 0 0 12 21.5c5.25 0 9.5-4.25 9.5-9.5S17.25 2.5 12 2.5Z" stroke="currentColor" strokeWidth="1.5" />
      <path d="M8.7 8.4c.18-.4.37-.41.55-.41.14 0 .3 0 .43.01.14.01.34-.05.53.4.2.48.68 1.66.74 1.78.06.12.1.26.02.42-.08.16-.12.26-.24.4-.12.14-.25.31-.36.42-.12.12-.24.25-.1.49.14.24.62 1.02 1.33 1.65.91.81 1.68 1.06 1.92 1.18.24.12.38.1.52-.06.14-.16.6-.7.76-.94.16-.24.32-.2.54-.12s1.4.66 1.64.78c.24.12.4.18.46.28.06.1.06.58-.14 1.14-.2.56-1.16 1.1-1.6 1.16-.43.06-.86.24-2.9-.6-2.45-1.02-4.02-3.53-4.14-3.69-.12-.16-.98-1.3-.98-2.48 0-1.18.62-1.76.84-2Z" fill="currentColor" />
    </svg>
  ),
  messenger: (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2.5c-5.4 0-9.5 3.9-9.5 9.2 0 2.85 1.19 5.33 3.14 7.04.16.14.26.35.27.57l.05 1.77c.02.56.6.92 1.11.68l1.97-.87c.17-.07.36-.09.54-.04a10.4 10.4 0 0 0 2.42.29c5.4 0 9.5-3.9 9.5-9.2S17.4 2.5 12 2.5Z" stroke="currentColor" strokeWidth="1.5" />
      <path d="M5.5 14.8 9.3 10.9c.3-.31.78-.35 1.13-.09l2.36 1.77c.11.08.25.08.36 0l4.1-3.11-4.15 4.44c-.3.32-.78.36-1.13.1l-2.32-1.77c-.11-.08-.26-.08-.37 0L5.5 14.8Z" fill="currentColor" />
    </svg>
  ),
  instagram: (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="17.2" cy="6.8" r="1.15" fill="currentColor" />
    </svg>
  ),
  tiktok: (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M15.5 2.5c.42 2.16 1.83 3.62 4 3.84v2.9c-1.44.08-2.75-.36-4-1.16v5.98c0 3.02-2.45 5.44-5.5 5.44s-5.5-2.42-5.5-5.44 2.45-5.44 5.5-5.44c.35 0 .69.03 1.02.1v2.98a2.6 2.6 0 0 0-1.02-.2c-1.48 0-2.68 1.16-2.68 2.6 0 1.43 1.2 2.6 2.68 2.6s2.68-1.17 2.68-2.6V2.5h2.82Z" fill="currentColor" />
    </svg>
  ),
  telegram: (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M6.8 11.9 16.4 8c.42-.17.9.14.79.63L15.6 16.4c-.09.41-.57.6-.93.37l-2.5-1.63-1.3 1.24c-.22.21-.6.1-.66-.2l-.5-2.42-2.63-.85c-.44-.14-.47-.76-.28-1.01Z" fill="currentColor" />
    </svg>
  ),
  meta: (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M6.4 6C4 6 2.5 9 2.5 12s1.5 6 3.9 6c1.7 0 2.95-1.28 4.1-3.15C11.6 16.72 12.85 18 14.55 18c2.4 0 3.9-3 3.9-6s-1.5-6-3.9-6c-1.7 0-2.95 1.28-4.05 3.15C9.35 7.28 8.1 6 6.4 6Zm0 1.8c.75 0 1.35.62 2.25 2.1-.9 1.5-1.5 2.3-2.25 2.3-.85 0-1.65-1.5-1.65-4.05 0-.7.55-.35.55-.35s.35-.35 1.1 0Zm11.2 4.2c0 2.55-.8 4.05-1.65 4.05-.75 0-1.35-.8-2.25-2.3.9-1.48 1.5-2.1 2.25-2.1.75 0 1.65-.35 1.65.35Z" fill="currentColor" />
    </svg>
  ),
};

const TILE_ICONS = {
  klap: (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M7 5v14M17 5l-6.5 7L17 19" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  excel: (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="4" y="3" width="16" height="18" rx="2" stroke="#fff" strokeWidth="1.5" />
      <path d="M9 10.5 15 16.5M15 10.5 9 16.5" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  pdf: (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M6 3h9l4 4v14a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z" stroke="#fff" strokeWidth="1.5" />
      <path d="M15 3v4h4" stroke="#fff" strokeWidth="1.5" />
    </svg>
  ),
  more: (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M9 6l6 6-6 6" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
};

const CARDS = [
  { key: 'whatsapp', label: 'WhatsApp', brand: '#25D366', icon: ICONS.whatsapp },
  { key: 'messenger', label: 'Messenger', brand: '#0084FF', icon: ICONS.messenger },
  { key: 'instagram', label: 'Instagram', brand: '#E1306C', icon: ICONS.instagram },
  { key: 'tiktok', label: 'TikTok', brand: '#010101', icon: ICONS.tiktok },
  { key: 'telegram', label: 'Telegram', brand: '#229ED9', icon: ICONS.telegram },
  { key: 'meta', label: 'Meta', brand: '#0866FF', icon: ICONS.meta },
  { key: 'klap', label: 'Klap', tile: true, icon: TILE_ICONS.klap },
  { key: 'excel', label: 'Excel', tile: true, icon: TILE_ICONS.excel },
  { key: 'pdf', label: 'PDF', tile: true, icon: TILE_ICONS.pdf },
  { key: 'more', label: 'Ver más', tile: true, icon: TILE_ICONS.more },
];

export default function Integrations() {
  return (
    <div className="container-0-1-4b integrations-section">
      <div className="container-1-2-0 section-header-row">
        <div className="container-2-3-0 section-header-col" style={{ alignItems: 'center', width: '100%' }}>
          <Reveal as="div" className="container-3-4-0 section-badge">
            <div className="container-4-5-0">
              <div className="text-5-6-1">Integraciones</div>
            </div>
          </Reveal>
          <RevealText
            as="div"
            className="text-3-4-1 section-heading"
            text="Conectado con tus plataformas favoritas"
            startDelay={100}
            step={35}
          />
          <RevealText
            as="div"
            className="text-3-4-2 section-subtext"
            text="Centraliza todas tus comunicaciones sin salir de Zensya"
            startDelay={300}
            step={15}
          />
        </div>
      </div>
      <Reveal as="div" className="integrations-grid" delay={150}>
        {CARDS.map((card) => (
          <div
            key={card.key}
            className={`integrations-card${card.tile ? ' integrations-card-tile' : ''}`}
            style={{ '--brand': card.brand }}
          >
            <span className="integrations-icon">{card.icon}</span>
            <span className="integrations-label">{card.label}</span>
          </div>
        ))}
      </Reveal>
      <Reveal as="div" className="integrations-cta" delay={250}>
        <a href="#contacto" className="integrations-cta-link">
          ¿Necesitas una integración personalizada? Hablemos →
        </a>
      </Reveal>
    </div>
  );
}
