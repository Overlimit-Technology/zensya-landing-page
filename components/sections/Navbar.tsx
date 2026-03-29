'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import { Button } from '@/components/ui/button';

export default function Navbar() {
  const { scrollY } = useScroll();

  // Aqui se modifica el ancho total del navbar.
  // Primer valor: cuando esta arriba. Segundo valor: cuando haces scroll.
  const shellWidth = useTransform(scrollY, [0, 140], ['min(980px, calc(100vw - 48px))', 'min(940px, calc(100vw - 36px))']);
  const shellRadius = useTransform(scrollY, [0, 140], ['999px', '999px']);
  // Aqui se modifica el espacio interno de izquierda y derecha.
  const shellPaddingX = useTransform(scrollY, [0, 140], ['18px', '20px']);
  const shellPaddingY = useTransform(scrollY, [0, 140], ['10px', '9px']);
  const shellTop = useTransform(scrollY, [0, 140], ['2px', '8px']);
  const shellBorder = useTransform(
    scrollY,
    [0, 140],
    ['rgba(203, 216, 222, 0.92)', 'rgba(203, 216, 222, 1)']
  );
  const shellBackground = useTransform(
    scrollY,
    [0, 140],
    ['rgba(255, 255, 255, 0.9)', 'rgba(255, 255, 255, 0.96)']
  );
  const shellShadow = useTransform(
    scrollY,
    [0, 140],
    ['0 10px 30px rgba(15, 23, 42, 0.06)', '0 18px 42px rgba(15, 23, 42, 0.12)']
  );
  const shellBlur = useTransform(scrollY, [0, 140], ['blur(14px)', 'blur(20px)']);
  const logoHeight = useTransform(scrollY, [0, 140], [84, 70]);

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
                src="/images/Recurso%203logo%20sensia.png"
                alt="Zensya"
                fill
                priority
                className="object-contain object-left"
              />
            </motion.div>
          </a>

          <div className="hidden items-center justify-center gap-7 text-[#0A1F2E] md:flex">
            <a href="#inicio" className="text-[15px] font-medium transition-colors hover:text-[#00BFB3]">
              Inicio
            </a>
            <a href="#beneficios" className="text-[15px] font-medium transition-colors hover:text-[#00BFB3]">
              Beneficios
            </a>
            <a href="#precios" className="text-[15px] font-medium transition-colors hover:text-[#00BFB3]">
              Precios
            </a>
            <a href="#paginas" className="text-[15px] font-medium transition-colors hover:text-[#00BFB3]">
              Paginas
            </a>
          </div>

          <div className="flex items-center gap-2">
            <Button
              asChild
              className="h-10 rounded-full border-[1.5px] border-[#CBD8DE] bg-white/80 px-5 text-[15px] font-medium text-[#0A1F2E] shadow-[0_8px_24px_rgba(0,100,100,0.06)] hover:bg-white"
            >
              <a href="https://app.zensya.cl/login" target="_blank" rel="noreferrer">
                Iniciar sesion
              </a>
            </Button>
            <Button
              asChild
              className="h-10 rounded-full border-[1.5px] border-[#CBD8DE] bg-transparent px-5 text-[15px] font-medium text-[#0A1F2E] shadow-[0_8px_24px_rgba(0,100,100,0.06)] hover:bg-white/70"
            >
              <a href="#contacto">Obten tu demo</a>
            </Button>
          </div>
        </div>
      </motion.nav>
    </div>
  );
}
