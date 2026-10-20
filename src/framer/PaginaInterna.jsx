// Esqueleto de las páginas internas nuevas (/ayuda, /seguridad…): misma navbar y footer de la Home.
// Recibe las props de SEO de FramerPage (title, description, jsonLd, noindex).
import FramerPage from './FramerPage';
import './pages/PHome/page.css';
import SvgSprite from './pages/PHome/sections/SvgSprite';
import NavbarDesktop1 from './pages/PHome/sections/NavbarDesktop1';
import NavbarDesktop from './pages/PHome/sections/NavbarDesktop';
import Desktop from './pages/PHome/sections/Desktop';
import Phone from './pages/PHome/sections/Phone';
import Tablet from './pages/PHome/sections/Tablet';
import { BREAKPOINTS, RAIZ_CLASES } from './fx-presets';

export default function PaginaInterna({ children, ...seo }) {
  return (
    <FramerPage slug="home" breakpoints={BREAKPOINTS} {...seo}>
      <SvgSprite />
      <div id="main">
        <div data-framer-root className={RAIZ_CLASES} style={{ minHeight: '100vh', width: 'auto' }}>
          {children}
          <NavbarDesktop1 />
          <NavbarDesktop />
          <Desktop />
          <Phone />
          <Tablet />
        </div>
      </div>
    </FramerPage>
  );
}
