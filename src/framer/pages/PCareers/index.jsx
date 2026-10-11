// Página "careers" recreada desde Framer (acento #00BFB3).
import FramerPage from '../../FramerPage';
import './page.css';
import SvgSprite from './sections/SvgSprite';
import Blogs from './sections/Blogs';
import NavbarDesktop1 from './sections/NavbarDesktop1';
import NavbarDesktop from './sections/NavbarDesktop';
import Desktop from './sections/Desktop';
import Phone from './sections/Phone';
import Tablet from './sections/Tablet';

export default function PCareers() {
  return (
    <FramerPage slug="careers" breakpoints={{"tablet":"hbwefc","mobile":"s0g07j"}}>
      <SvgSprite />
      <div id="main">
        <div data-framer-root className={"framer-aeJYo framer-jZ0Z2 framer-gfeq5 framer-evy3j framer-0hgPJ framer-1qcs5et"} style={{"minHeight":"100vh","width":"auto"}}>
          <Blogs />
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
