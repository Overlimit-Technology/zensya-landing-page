// Página "job-details" recreada desde Framer (acento #00BFB3).
import FramerPage from '../../FramerPage';
import './page.css';
import SvgSprite from './sections/SvgSprite';
import JobCard from './sections/JobCard';
import NavbarDesktop1 from './sections/NavbarDesktop1';
import NavbarDesktop from './sections/NavbarDesktop';
import Desktop from './sections/Desktop';
import Phone from './sections/Phone';

export default function PJobDetails() {
  return (
    <FramerPage slug="job-details" breakpoints={{"tablet":"vuu7xm","mobile":"1goecit"}}>
      <SvgSprite />
      <div id="main">
        <div data-framer-root className={"framer-q1yX5 framer-evy3j framer-0hgPJ framer-jZ0Z2 framer-1ibc1m5"} style={{"minHeight":"100vh","width":"auto"}}>
          <JobCard />
          <NavbarDesktop1 />
          <NavbarDesktop />
          <Desktop />
          <Phone />
        </div>
      </div>
    </FramerPage>
  );
}
