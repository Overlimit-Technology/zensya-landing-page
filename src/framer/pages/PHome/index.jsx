// Página "home" recreada desde Framer (acento #50c9d5).
import FramerPage from '../../FramerPage';
import './page.css';
import SvgSprite from './sections/SvgSprite';
import Integraciones from '../../Integraciones';
import HeroSection from './sections/HeroSection';
import QuickPoints from './sections/QuickPoints';
import Udemy from './sections/Udemy';
import KeyFeatures from './sections/KeyFeatures';
import DepartmentMockup from './sections/DepartmentMockup';
import Testimonials from './sections/Testimonials';
import Pricing from '../../../components/Pricing';
import PartnershipTeaser from '../../PartnershipTeaser';
import FAQs from './sections/FAQs';
import NavbarDesktop1 from './sections/NavbarDesktop1';
import NavbarDesktop from './sections/NavbarDesktop';
import Desktop from './sections/Desktop';
import Phone from './sections/Phone';
import Tablet from './sections/Tablet';

export default function PHome() {
  return (
    <FramerPage slug="home" breakpoints={{"tablet":"y1d3ms","mobile":"1lq1kow"}}>
      <SvgSprite />
      <div id="main">
        <div data-framer-root className={"framer-C5kXV framer-jZ0Z2 framer-XlBxb framer-gfeq5 framer-evy3j framer-0hgPJ framer-Ip3pK framer-72rtr7"} style={{"minHeight":"100vh","width":"auto"}}>
          <HeroSection />
          <QuickPoints />
          <Udemy />
          <KeyFeatures />
          <DepartmentMockup />
          <Integraciones />
          <Testimonials />
          <Pricing />
          <PartnershipTeaser />
          <FAQs />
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
