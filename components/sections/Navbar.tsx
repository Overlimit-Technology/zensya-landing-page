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
    ['rgba(206, 234, 251, 0.82)', 'rgba(206, 234, 251, 0.95)']
  );
  const shellBackground = useTransform(
    scrollY,
    [0, 140],
    ['rgba(255, 255, 255, 0.84)', 'rgba(248, 251, 255, 0.96)']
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
                src="/images/Mesa%20de%20trabajo%204.png"
                alt="Zensya"
                fill
                priority
                className="object-contain object-left"
              />
            </motion.div>
          </a>

          <div className="hidden items-center justify-center gap-7 text-[#1E293B] md:flex">
            <a href="#inicio" className="text-[15px] font-medium transition-colors hover:text-[#3B9FE3]">
              Inicio
            </a>
            <a href="#beneficios" className="text-[15px] font-medium transition-colors hover:text-[#3B9FE3]">
              Beneficios
            </a>
            <a href="#precios" className="text-[15px] font-medium transition-colors hover:text-[#3B9FE3]">
              Precios
            </a>
            <a href="#paginas" className="text-[15px] font-medium transition-colors hover:text-[#3B9FE3]">
              Paginas
            </a>
          </div>

          <Button
            asChild
            className="h-10 rounded-full border border-[#CEEAFB] bg-white px-5 text-[15px] font-medium text-[#111827] shadow-[0_8px_24px_rgba(17,24,39,0.06)] hover:bg-[#F8FBFF]"
          >
            <a href="#contacto">Obten tu demo</a>
          </Button>
        </div>
      </motion.nav>
    </div>
  );
}
