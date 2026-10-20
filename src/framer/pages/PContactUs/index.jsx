// Página "contact-us" recreada desde Framer (acento #50c9d5).
import FramerPage from '../../FramerPage';
import './page.css';
import SvgSprite from './sections/SvgSprite';
import ContactUs from './sections/ContactUs';
import NavbarDesktop1 from './sections/NavbarDesktop1';
import NavbarDesktop from './sections/NavbarDesktop';
import Desktop from './sections/Desktop';
import Phone from './sections/Phone';
import Tablet from './sections/Tablet';

export default function PContactUs() {
  return (
    <FramerPage slug="contact-us" breakpoints={{"tablet":"1ozcxfd","mobile":"yglk6d"}}>
      <SvgSprite />
      <div id="main">
        <div data-framer-root className={"framer-VglxA framer-jZ0Z2 framer-gfeq5 framer-evy3j framer-0hgPJ framer-1935n7d"} style={{"minHeight":"100vh","width":"auto"}}>
          <ContactUs />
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
