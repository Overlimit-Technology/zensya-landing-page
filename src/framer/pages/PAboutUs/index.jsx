// Página "about-us" recreada desde Framer (acento #00BFB3).
import FramerPage from '../../FramerPage';
import './page.css';
import SvgSprite from './sections/SvgSprite';
import AboutUs from './sections/AboutUs';
import Udemy from './sections/Udemy';
import QuickPoints from './sections/QuickPoints';
import Statistic from './sections/Statistic';
import Testimonials from './sections/Testimonials';
import PricingPlan from './sections/PricingPlan';
import FAQs from './sections/FAQs';
import NavbarDesktop1 from './sections/NavbarDesktop1';
import NavbarDesktop from './sections/NavbarDesktop';
import Desktop from './sections/Desktop';
import Phone from './sections/Phone';
import Tablet from './sections/Tablet';

export default function PAboutUs() {
  return (
    <FramerPage slug="about-us" breakpoints={{"tablet":"1075j2l","mobile":"1fx0l0z"}}>
      <SvgSprite />
      <div id="main">
        <div data-framer-root className={"framer-1DAvc framer-jZ0Z2 framer-gfeq5 framer-evy3j framer-0hgPJ framer-Ip3pK framer-1jxqkxv"} style={{"minHeight":"100vh","width":"auto"}}>
          <AboutUs />
          <Udemy />
          <QuickPoints />
          <Statistic />
          <Testimonials />
          <PricingPlan />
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
