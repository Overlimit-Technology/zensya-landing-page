'use client';

import { motion } from 'framer-motion';
import { useHeroTheme } from '@/lib/hero-theme';
import { partnershipReasons, partnershipSteps } from '@/lib/partnership';

export default function PartnershipHow() {
  const { heroTheme } = useHeroTheme();
  const dark = heroTheme === 'dark';

  return (
    <>
      {/* ── Por qué asociarse ──────────────────────────────────────── */}
      <section className="relative py-24" id="por-que">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="mb-14 text-center"
          >
            <span className="mb-4 inline-block rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-[13px] font-medium text-primary">
              Por qué Zensya
            </span>
            <h2 className="mb-3 text-4xl font-bold tracking-tight md:text-5xl">
              Qué estás llevando{' '}
              <em className="font-serif italic text-primary">a tus clientes</em>
            </h2>
          </motion.div>

          <div className="mx-auto grid max-w-5xl grid-cols-1 gap-5 md:grid-cols-2">
            {partnershipReasons.map((reason, index) => (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="rounded-[20px] p-6"
                style={{
                  background: dark ? 'rgba(255,255,255,0.025)' : 'rgba(84,197,197,0.045)',
                  border: dark
                    ? '1px solid rgba(255,255,255,0.07)'
                    : '1px solid rgba(84,197,197,0.16)',
                }}
              >
                <h3 className="mb-2 text-lg font-bold leading-snug">{reason.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {reason.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Cómo funciona ──────────────────────────────────────────── */}
      <section className="relative py-24" id="como-funciona">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="mb-14 text-center"
          >
            <span className="mb-4 inline-block rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-[13px] font-medium text-primary">
              El proceso
            </span>
            <h2 className="mb-3 text-4xl font-bold tracking-tight md:text-5xl">
              De la conversación{' '}
              <em className="font-serif italic text-primary">a la operación</em>
            </h2>
            <p className="mx-auto max-w-xl text-lg text-muted-foreground">
              Cuatro pasos, sin letra chica. Si en el primero no hay encaje, te lo
              decimos ahí mismo.
            </p>
          </motion.div>

          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {partnershipSteps.map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative rounded-[20px] p-6"
                style={{
                  background: dark
                    ? 'linear-gradient(145deg, #0E2D3E 0%, #0A1F2E 100%)'
                    : 'linear-gradient(160deg, #F7FDFC 0%, #EDF8F6 100%)',
                  border: dark
                    ? '1px solid rgba(255,255,255,0.07)'
                    : '1px solid rgba(84,197,197,0.18)',
                }}
              >
                <span
                  className="mb-4 block font-mono text-3xl font-bold leading-none"
                  style={{ color: 'rgba(84,197,197,0.45)' }}
                >
                  {item.step}
                </span>
                <h3 className="mb-2 text-base font-bold leading-snug">{item.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
