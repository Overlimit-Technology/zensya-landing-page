'use client';

import { motion } from 'framer-motion';

const platforms = [
  { name: 'WhatsApp', icon: 'https://cdn.simpleicons.org/whatsapp' },
  { name: 'Messenger', icon: 'https://cdn.simpleicons.org/messenger' },
  { name: 'Instagram', icon: 'https://cdn.simpleicons.org/instagram' },
  { name: 'TikTok', icon: 'https://cdn.simpleicons.org/tiktok' },
  { name: 'Telegram', icon: 'https://cdn.simpleicons.org/telegram' },
  { name: 'Meta', icon: 'https://cdn.simpleicons.org/meta' },
  { name: 'Klap', icon: null },
  { name: 'Excel', icon: 'https://cdn.simpleicons.org/microsoftexcel' },
  { name: 'PDF', icon: 'https://cdn.simpleicons.org/adobeacrobatreader' },
  { name: 'PowerPoint', icon: 'https://cdn.simpleicons.org/microsoftpowerpoint' },
];

export default function PlatformIntegrations() {
  return (
    <section className="py-24">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="mb-14 text-center"
        >
          <span className="mb-4 inline-block rounded-full border border-[#CBD8DE]/60 bg-white/80 px-4 py-1.5 text-sm font-medium text-[#4A6572]">
            Integraciones
          </span>
          <h2 className="mb-4 text-4xl font-bold tracking-tight text-[#0A1F2E] md:text-5xl">
            Conectado con tus plataformas favoritas
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-[#4A6572]">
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
              <div className="integration-card flex flex-col items-center gap-3 rounded-2xl border border-[#E8F0F4] bg-white p-6 text-center">
                {platform.icon ? (
                  <img
                    src={platform.icon}
                    alt={platform.name}
                    className="h-10 w-10"
                    loading="lazy"
                  />
                ) : (
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[rgba(0,191,179,0.1)]">
                    <span className="text-lg font-bold text-[#00BFB3]">{platform.name.charAt(0)}</span>
                  </div>
                )}
                <span className="text-sm font-medium text-[#4A6572]">{platform.name}</span>
              </div>
            </motion.div>
          ))}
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
            className="inline-flex items-center gap-1.5 text-base font-semibold text-[#00BFB3] transition-colors hover:text-[#00A89D]"
          >
            Necesitas una integracion personalizada? Hablemos
            <span aria-hidden="true">&rarr;</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
