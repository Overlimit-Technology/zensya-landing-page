'use client';

import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';
import Image from 'next/image';
import { Menu, X, ArrowUpRight, Plus, Sun, Moon } from 'lucide-react';
import { useState } from 'react';
import { useHeroTheme } from '@/lib/hero-theme';
import { loginUrl } from '@/lib/site';

/**
 * Rutas absolutas ('/#ancla' y no '#ancla') para que el navbar siga funcionando
 * desde las páginas internas (/partnership, /legal/*), donde un ancla relativa
 * no apuntaría a ninguna sección.
 */
const navLinks = [
  { href: '/#beneficios', label: 'Beneficios' },
  { href: '/#precios', label: 'Precios' },
  { href: '/#paginas', label: 'Páginas' },
  { href: '/partnership', label: 'Partnership' },
];

export default function Navbar() {
  const { scrollY } = useScroll();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { heroTheme, toggleHeroTheme } = useHeroTheme();

  useMotionValueEvent(scrollY, 'change', (v) => setScrolled(v > 80));

  const shellWidth = useTransform(scrollY, [0, 140], ['min(980px, calc(100vw - 48px))', 'min(940px, calc(100vw - 36px))']);
  const shellPaddingX = useTransform(scrollY, [0, 140], ['18px', '20px']);
  const shellPaddingY = useTransform(scrollY, [0, 140], ['10px', '9px']);
  const shellTop = useTransform(scrollY, [0, 140], ['2px', '8px']);
  const shellBorder = useTransform(
    scrollY,
    [0, 140],
    ['rgba(255,255,255,0.1)', 'rgba(203,216,222,1)']
  );
  const shellBackground = useTransform(
    scrollY,
    [0, 140],
    ['rgba(255,255,255,0.05)', 'rgba(255,255,255,0.85)']
  );
  const shellShadow = useTransform(
    scrollY,
    [0, 140],
    ['0 0 0 rgba(0,0,0,0)', '0 1px 0 rgba(0,0,0,0.06)']
  );
  const shellBlur = useTransform(scrollY, [0, 140], ['blur(8px)', 'blur(20px)']);
  const shellBackgroundDark = useTransform(
    scrollY,
    [0, 140],
    ['rgba(7,27,46,0.05)', 'rgba(7,27,46,0.95)']
  );
  const shellBorderDark = useTransform(
    scrollY,
    [0, 140],
    ['rgba(255,255,255,0.1)', 'rgba(255,255,255,0.12)']
  );
  const logoHeight = useTransform(scrollY, [0, 140], [84, 70]);

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-50">
      <motion.nav
        style={{
          width: shellWidth,
          borderRadius: '999px',
          paddingLeft: shellPaddingX,
          paddingRight: shellPaddingX,
          paddingTop: shellPaddingY,
          paddingBottom: shellPaddingY,
          marginTop: shellTop,
          backgroundColor: heroTheme === 'dark' ? shellBackgroundDark : shellBackground,
          borderColor: heroTheme === 'dark' ? shellBorderDark : shellBorder,
          boxShadow: shellShadow,
          backdropFilter: shellBlur,
        }}
        className="pointer-events-auto mx-auto border"
      >
        <div className="grid grid-cols-[auto_1fr_auto] items-center gap-3 md:gap-5">
          {/* Logo */}
          <a href="/" className="flex shrink-0 items-center" aria-label="Zensya — ir al inicio">
            <motion.div style={{ height: logoHeight }} className="relative w-[170px] md:w-[205px]">
              <Image
                src="/images/logo-zensya.png"
                alt="Zensya"
                fill
                priority
                className={`object-contain object-left transition-all duration-300 ${!scrolled && heroTheme === 'dark' ? 'brightness-0 invert' : ''}`}
              />
            </motion.div>
          </a>

          {/* Desktop links */}
          <div className={`hidden items-center justify-center gap-6 md:flex transition-colors duration-300 ${scrolled || heroTheme === 'light' ? 'text-foreground' : 'text-white'}`}>
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative text-[15px] font-medium transition-colors duration-300 hover:text-primary after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-primary after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* CTA buttons */}
          <div className="flex items-center gap-3">
            <a
              href="/#contacto"
              className={`group hidden h-10 items-center gap-2.5 rounded-full px-5 text-base font-semibold whitespace-nowrap sm:inline-flex transition-all duration-300 ${
                heroTheme === 'dark'
                  ? 'border border-white/25 bg-white/[0.08] text-white hover:bg-white/[0.14]'
                  : 'btn-glow btn-glow-outline bg-white text-[#0A1F2E]'
              }`}
            >
              <span>Obtén tu demo</span>
              <span className="relative h-4 w-4 overflow-hidden">
                <Plus className="absolute inset-0 h-4 w-4 transition-all duration-300 ease-out group-hover:-translate-y-full group-hover:opacity-0" />
                <ArrowUpRight className="absolute inset-0 h-4 w-4 translate-y-full opacity-0 transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100" />
              </span>
            </a>
            <a
              href={loginUrl}
              className="btn-glow btn-glow-primary group inline-flex h-10 items-center gap-2.5 rounded-full bg-[#0A1F2E] px-5 text-base font-semibold text-white whitespace-nowrap"
            >
              <span>Iniciar sesión</span>
              <span className="relative h-4 w-4 overflow-hidden">
                <Plus className="absolute inset-0 h-4 w-4 transition-all duration-300 ease-out group-hover:-translate-y-full group-hover:opacity-0" />
                <ArrowUpRight className="absolute inset-0 h-4 w-4 translate-y-full opacity-0 transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100" />
              </span>
            </a>

            <button
              onClick={toggleHeroTheme}
              className={`hidden h-10 w-10 items-center justify-center rounded-full transition-colors duration-300 md:flex ${
                scrolled || heroTheme === 'light'
                  ? 'border border-border bg-background text-foreground hover:border-primary/40 hover:text-primary'
                  : 'border border-white/40 bg-white/15 text-white hover:bg-white/25'
              }`}
              aria-label={heroTheme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
            >
              {heroTheme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className={`flex h-10 w-10 items-center justify-center rounded-full transition-colors duration-300 md:hidden ${
                scrolled || heroTheme === 'light'
                  ? 'border border-border bg-background text-foreground'
                  : 'border border-white/25 bg-white/10 text-white'
              }`}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-4 flex flex-col gap-1 border-t border-border/50 pt-4 md:hidden"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-4 py-2.5 text-[15px] font-medium text-foreground transition-colors hover:bg-primary/8 hover:text-primary"
              >
                {link.label}
              </a>
            ))}
            <a
              href="/#contacto"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-4 py-2.5 text-[15px] font-medium text-primary transition-colors hover:bg-primary/8"
            >
              Obtén tu demo
            </a>
            <a
              href={loginUrl}
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-4 py-2.5 text-[15px] font-medium text-foreground transition-colors hover:bg-primary/8 hover:text-primary"
            >
              Iniciar sesión
            </a>
            <div className="mt-1 border-t border-border/40 pt-3">
              <button
                onClick={toggleHeroTheme}
                className="flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-[15px] font-medium text-foreground transition-colors hover:bg-primary/8 hover:text-primary"
                aria-label={heroTheme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
              >
                {heroTheme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                <span>{heroTheme === 'dark' ? 'Modo claro' : 'Modo oscuro'}</span>
              </button>
            </div>
          </motion.div>
        )}
      </motion.nav>
    </div>
  );
}
