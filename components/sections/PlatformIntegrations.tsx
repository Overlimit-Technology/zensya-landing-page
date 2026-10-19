'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Brain, ChevronRight, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const platforms = [
  { name: 'WhatsApp', icon: 'whatsapp', color: '#25D366' },
  { name: 'Messenger', icon: 'messenger', color: '#00B2FF' },
  { name: 'Instagram', icon: 'instagram', color: '#E4405F' },
  { name: 'TikTok', icon: 'tiktok', color: '#000000' },
  { name: 'Telegram', icon: 'telegram', color: '#26A5E4' },
  { name: 'Meta', icon: 'meta', color: '#0668E1' },
  { name: 'Klap', initials: 'K', color: '#54C5C5' },
  {
    name: 'Excel',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e3/Microsoft_Office_Excel_%282019%E2%80%932025%29.svg/1280px-Microsoft_Office_Excel_%282019%E2%80%932025%29.svg.png',
    color: '#217346',
  },
  { name: 'PDF', image: 'https://cdn-icons-png.flaticon.com/512/4726/4726010.png', color: '#EC1C24' },
];

const modalPlatforms = [
  ...platforms,
  {
    name: 'PowerPoint',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/df/Microsoft_Office_PowerPoint_%282025%E2%80%93present%29.svg/960px-Microsoft_Office_PowerPoint_%282025%E2%80%93present%29.svg.png',
    color: '#B7472A',
  },
  { name: 'SII Chile', initials: 'SII', color: '#006CB7' },
  { name: 'Fintoc', initials: 'F', color: '#54C5C5' },
  {
    name: 'Claude',
    image: 'https://raw.githubusercontent.com/lobehub/lobe-icons/refs/heads/master/packages/static-png/dark/claude-color.png',
    color: '#D97757',
  },
  {
    name: 'AWS',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/93/Amazon_Web_Services_Logo.svg/960px-Amazon_Web_Services_Logo.svg.png',
    color: '#FF9900',
  },
  { name: 'Google Calendar', icon: 'googlecalendar', color: '#4285F4' },
  { name: 'Gmail', icon: 'gmail', color: '#EA4335' },
  { name: 'Google Drive', icon: 'googledrive', color: '#34A853' },
  {
    name: 'Outlook',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/cc/Microsoft_Outlook_Icon_%282025%E2%80%93present%29.svg/3840px-Microsoft_Outlook_Icon_%282025%E2%80%93present%29.svg.png',
    color: '#0078D4',
  },
  {
    name: 'Slack',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d5/Slack_icon_2019.svg/1280px-Slack_icon_2019.svg.png',
    color: '#4A154B',
  },
  { name: 'Zoom', icon: 'zoom', color: '#0B5CFF' },
  { name: 'Stripe', icon: 'stripe', color: '#635BFF' },
  { name: 'Dropbox', icon: 'dropbox', color: '#0061FF' },
  { name: 'HubSpot', icon: 'hubspot', color: '#FF7A59' },
  { name: 'Zapier', icon: 'zapier', color: '#FF4A00' },
];

function PlatformMark({
  platform,
  className = 'h-10 w-10',
}: {
  platform: { name: string; icon?: string; image?: string; initials?: string; color: string };
  className?: string;
}) {
  if (platform.image) {
    return (
      <span className={`${className} flex items-center justify-center`}>
        <img
          src={platform.image}
          alt={platform.name}
          className="h-full w-full object-contain grayscale transition-all duration-300 group-hover:grayscale-0 group-hover:scale-110"
          loading="lazy"
        />
      </span>
    );
  }

  if (platform.icon) {
    return (
      <span
        className={`${className} block bg-[#0A1F2E] transition-colors duration-300 group-hover:bg-[var(--platform-color)]`}
        style={{
          '--platform-color': platform.color,
          WebkitMask: `url(https://cdn.simpleicons.org/${platform.icon}) center / contain no-repeat`,
          mask: `url(https://cdn.simpleicons.org/${platform.icon}) center / contain no-repeat`,
        } as React.CSSProperties}
      />
    );
  }

  return (
    <span
      className={`${className} flex items-center justify-center rounded-xl border border-[#D8E3E8] bg-[#0A1F2E] text-sm font-black tracking-[-0.04em] text-white transition-all duration-300 group-hover:border-[var(--platform-color)] group-hover:bg-[var(--platform-color)]`}
      style={{ '--platform-color': platform.color } as React.CSSProperties}
    >
      {platform.initials}
    </span>
  );
}

export default function PlatformIntegrations() {
  const [isOpen, setIsOpen] = useState(false);
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const modal = modalRef.current;
    if (!modal) return;

    const focusable = modal.querySelectorAll<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    first?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setIsOpen(false); return; }
      if (e.key !== 'Tab') return;
      if (e.shiftKey) {
        if (document.activeElement === first) { e.preventDefault(); last?.focus(); }
      } else {
        if (document.activeElement === last) { e.preventDefault(); first?.focus(); }
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  return (
    <section className="py-24" id="integraciones">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="mb-14 text-center"
        >
          <span className="mb-4 inline-block rounded-full border border-[#54C5C5]/20 bg-[#54C5C5]/5 px-4 py-1.5 text-[13px] font-medium text-[#54C5C5]">
            Integraciones
          </span>
          <h2 className="mb-4 text-4xl font-bold tracking-tight text-[#0A1F2E] dark:text-white md:text-5xl">
            Conectado con tus plataformas favoritas
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-[#4A6572] dark:text-white/50">
            Centraliza todas tus comunicaciones sin salir de Zensya
          </p>
        </motion.div>

        <div className="mx-auto grid max-w-4xl grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
          {platforms.map((platform, index) => (
            <motion.div
              key={platform.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.06, ease: 'easeOut' }}
            >
              <div className="integration-card group flex flex-col items-center gap-3 rounded-2xl border border-[#E8F0F4] bg-white p-6 text-center dark:border-[rgba(255,255,255,0.08)] dark:bg-[#0E2D3E]">
                <PlatformMark platform={platform} />
                <span className="text-sm font-medium text-[#4A6572] dark:text-white/50">{platform.name}</span>
              </div>
            </motion.div>
          ))}

          <motion.button
            type="button"
            onClick={() => setIsOpen(true)}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: platforms.length * 0.06, ease: 'easeOut' }}
            className="integration-card group flex flex-col items-center gap-3 rounded-2xl border border-[#E8F0F4] bg-white p-6 text-center dark:border-[rgba(255,255,255,0.08)] dark:bg-[#0E2D3E]"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#D8E3E8] bg-[#0A1F2E] text-white transition-all duration-300 group-hover:border-[#54C5C5] group-hover:bg-[#54C5C5] dark:border-[rgba(255,255,255,0.12)] dark:bg-white/10">
              <ChevronRight className="h-5 w-5" />
            </span>
            <span className="text-sm font-semibold text-[#0A1F2E] transition-colors duration-300 group-hover:text-[#54C5C5] dark:text-white">
              Ver más
            </span>
          </motion.button>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-10 text-center"
        >
          <a
            href="#contacto"
            className="inline-flex items-center gap-1.5 text-base font-semibold text-[#54C5C5] transition-colors hover:text-[#00A89D]"
          >
            ¿Necesitas una integración personalizada? Hablemos
            <span aria-hidden="true">&rarr;</span>
          </a>
        </motion.div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A1F2E]/55 px-4 py-8 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              ref={modalRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="integrations-modal-title"
              className="relative max-h-[88vh] w-full max-w-5xl overflow-hidden rounded-[2rem] border border-white/80 bg-white shadow-[0_30px_90px_rgba(10,31,46,0.28)] dark:border-[rgba(255,255,255,0.12)] dark:bg-[#071B2E]"
              initial={{ opacity: 0, y: 30, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.97 }}
              transition={{ duration: 0.28, ease: 'easeOut' }}
              onClick={(event) => event.stopPropagation()}
            >
              <div className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full bg-[rgba(0,191,179,0.14)] blur-3xl" />
              <div className="pointer-events-none absolute -right-24 top-24 h-64 w-64 rounded-full bg-[rgba(56,189,248,0.12)] blur-3xl" />

              <div className="relative flex items-start justify-between gap-6 border-b border-[#E8F0F4] px-6 py-6 dark:border-[rgba(255,255,255,0.08)] md:px-8">
                <div>
                  <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#CBD8DE]/70 bg-white/80 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#54C5C5] dark:border-[rgba(255,255,255,0.12)] dark:bg-[rgba(255,255,255,0.05)]">
                    <Brain className="h-3.5 w-3.5" />
                    Ecosistema Zensya
                  </span>
                  <h3 id="integrations-modal-title" className="text-2xl font-bold text-[#0A1F2E] dark:text-white md:text-3xl">
                    Más integraciones disponibles
                  </h3>
                  <p className="mt-2 max-w-2xl text-sm leading-6 text-[#4A6572] dark:text-white/50">
                    Conecta comunicaciones, pagos, documentos, IA, infraestructura y servicios locales en una misma operación.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D8E3E8] bg-white text-[#0A1F2E] shadow-[0_8px_20px_rgba(15,23,42,0.06)] transition-all duration-300 hover:border-[#54C5C5]/50 hover:text-[#54C5C5] dark:border-[rgba(255,255,255,0.12)] dark:bg-white/10 dark:text-white"
                  aria-label="Cerrar modal"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="relative max-h-[58vh] overflow-y-auto px-6 py-6 md:px-8">
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                  {modalPlatforms.map((platform, index) => (
                    <motion.div
                      key={platform.name}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.25, delay: index * 0.025, ease: 'easeOut' }}
                      className="integration-card group flex min-h-[128px] flex-col items-center justify-center gap-3 rounded-2xl border border-[#E8F0F4] bg-white/90 p-5 text-center dark:border-[rgba(255,255,255,0.08)] dark:bg-[#0E2D3E]/90"
                    >
                      <PlatformMark platform={platform} />
                      <span className="text-sm font-medium text-[#4A6572] transition-colors duration-300 group-hover:text-[#0A1F2E] dark:text-white/50 dark:group-hover:text-white">
                        {platform.name}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>


            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
