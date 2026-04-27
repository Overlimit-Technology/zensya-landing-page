'use client';

import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';
import Image from 'next/image';
import { Menu, X, Plus, ArrowUpRight } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const { scrollY } = useScroll();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useMotionValueEvent(scrollY, 'change', (v) => setScrolled(v > 80));

  const shellWidth = useTransform(scrollY, [0, 140], ['min(980px, calc(100vw - 48px))', 'min(940px, calc(100vw - 36px))']);
  const shellRadius = useTransform(scrollY, [0, 140], ['999px', '999px']);
  const shellPaddingX = useTransform(scrollY, [0, 140], ['18px', '20px']);
  const shellPaddingY = useTransform(scrollY, [0, 140], ['10px', '9px']);
  const shellTop = useTransform(scrollY, [0, 140], ['2px', '8px']);
  const shellBorder = useTransform(
    scrollY,
    [0, 140],
    ['rgba(255, 255, 255, 0.1)', 'rgba(203, 216, 222, 1)']
  );
  const shellBackground = useTransform(
    scrollY,
    [0, 140],
    ['rgba(255, 255, 255, 0.05)', 'rgba(255, 255, 255, 0.96)']
  );
  const shellShadow = useTransform(
    scrollY,
    [0, 140],
    ['0 0 0 rgba(0,0,0,0)', '0 18px 42px rgba(15, 23, 42, 0.12)']
  );
  const shellBlur = useTransform(scrollY, [0, 140], ['blur(8px)', 'blur(20px)']);
  const logoHeight = useTransform(scrollY, [0, 140], [84, 70]);

  const navLinks = [
    { href: '#inicio', label: 'Inicio' },
    { href: '#beneficios', label: 'Beneficios' },
    { href: '#precios', label: 'Precios' },
    { href: '#paginas', label: 'Paginas' },
  ];

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-50">
      <motion.nav
        style={{
          width: shellWidth,
          borderRadius: shellRadius,
          paddingLeft: shellPaddingX,
          paddingRight: shellPaddingX,
          paddingTop: shellPaddingY,
          paddingBottom: shellPaddingY,
          marginTop: shellTop,
          backgroundColor: shellBackground,
          borderColor: shellBorder,
          boxShadow: shellShadow,
          backdropFilter: shellBlur,
        }}
        className="pointer-events-auto mx-auto border"
      >
        <div className="grid grid-cols-[auto_1fr_auto] items-center gap-3 md:gap-5">
          <a href="#inicio" className="flex shrink-0 items-center">
            <motion.div style={{ height: logoHeight }} className="relative w-[170px] md:w-[205px]">
              <Image
                src="/images/logo-zensya.png"
                alt="Zensya"
                fill
                priority
                className={`object-contain object-left transition-all duration-300 ${scrolled ? '' : 'brightness-0 invert'}`}
              />
            </motion.div>
          </a>

          <div className={`hidden items-center justify-center gap-7 md:flex transition-colors duration-300 ${scrolled ? 'text-[#0A1F2E]' : 'text-white'}`}>
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative text-[15px] font-medium transition-colors duration-300 hover:text-[#54C5C5] after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-[#54C5C5] after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <a
              href="#contacto"
              className={`group hidden h-10 items-center gap-2 rounded-full px-5 text-[15px] font-medium transition-all duration-300 sm:inline-flex ${
                scrolled
                  ? 'btn-glow btn-glow-outline bg-transparent text-[#0A1F2E] shadow-[0_8px_24px_rgba(0,100,100,0.06)] hover:bg-white/70'
                  : 'border border-white/25 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20'
              }`}
            >
              <span>Obten tu demo</span>
              <span className="relative h-4 w-4 overflow-hidden">
                <Plus className="absolute inset-0 h-4 w-4 transition-all duration-300 ease-out group-hover:-translate-y-full group-hover:opacity-0" />
                <ArrowUpRight className="absolute inset-0 h-4 w-4 translate-y-full opacity-0 transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100" />
              </span>
            </a>
            <a
              href="https://app.zensya.cl/login"
              className="btn-glow btn-glow-teal group inline-flex h-10 items-center gap-2 rounded-full bg-[#54C5C5] px-5 text-[15px] font-medium text-white"
            >
              <span>Iniciar sesión</span>
              <span className="relative h-4 w-4 overflow-hidden">
                <Plus className="absolute inset-0 h-4 w-4 transition-all duration-300 ease-out group-hover:-translate-y-full group-hover:opacity-0" />
                <ArrowUpRight className="absolute inset-0 h-4 w-4 translate-y-full opacity-0 transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100" />
              </span>
            </a>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className={`flex h-10 w-10 items-center justify-center rounded-full transition-colors duration-300 md:hidden ${
                scrolled
                  ? 'border border-[#CBD8DE] bg-white/80 text-[#0A1F2E]'
                  : 'border border-white/25 bg-white/10 text-white'
              }`}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-4 flex flex-col gap-3 border-t border-[#CBD8DE]/50 pt-4 md:hidden"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-4 py-2.5 text-[15px] font-medium text-[#0A1F2E] transition-colors hover:bg-[#54C5C5]/10 hover:text-[#54C5C5]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contacto"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-4 py-2.5 text-[15px] font-medium text-[#54C5C5] transition-colors hover:bg-[#54C5C5]/10"
            >
              Obten tu demo
            </a>
          </motion.div>
        )}
      </motion.nav>
    </div>
  );
}
