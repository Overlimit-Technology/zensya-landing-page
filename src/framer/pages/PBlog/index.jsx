// Página "blog" recreada desde Framer (acento #00BFB3).
import FramerPage from '../../FramerPage';
import './page.css';
import SvgSprite from './sections/SvgSprite';
import Blogs from './sections/Blogs';
import NavbarDesktop1 from './sections/NavbarDesktop1';
import NavbarDesktop from './sections/NavbarDesktop';
import Desktop from './sections/Desktop';
import Tablet from './sections/Tablet';
import Phone from './sections/Phone';

export default function PBlog() {
  return (
    <FramerPage slug="blog" breakpoints={{"tablet":"by4zqc","mobile":"weax37"}}>
      <SvgSprite />
      <div id="main">
        <div data-framer-root className={"framer-W02wn framer-jZ0Z2 framer-gfeq5 framer-evy3j framer-0hgPJ framer-1feqgcw"} style={{"minHeight":"100vh","width":"auto"}}>
          <Blogs />
          <NavbarDesktop1 />
          <NavbarDesktop />
          <Desktop />
          <Tablet />
          <Phone />
        </div>
      </div>
    </FramerPage>
  );
}
