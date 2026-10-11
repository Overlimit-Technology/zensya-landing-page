// Página "pricing-plan" recreada desde Framer (acento #00BFB3).
import FramerPage from '../../FramerPage';
import './page.css';
import SvgSprite from './sections/SvgSprite';
import PricingPlan from './sections/PricingPlan';
import NavbarDesktop1 from './sections/NavbarDesktop1';
import NavbarDesktop from './sections/NavbarDesktop';
import Desktop from './sections/Desktop';
import Phone from './sections/Phone';
import Tablet from './sections/Tablet';

export default function PPricing() {
  return (
    <FramerPage slug="pricing-plan" breakpoints={{"tablet":"1vm90x2","mobile":"97tqqm"}}>
      <SvgSprite />
      <div id="main">
        <div data-framer-root className={"framer-UPpuB framer-jZ0Z2 framer-gfeq5 framer-evy3j framer-1n6k8by"} style={{"minHeight":"100vh","width":"auto"}}>
          <PricingPlan />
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
