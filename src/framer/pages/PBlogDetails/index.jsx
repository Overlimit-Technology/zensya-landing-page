// Página "blog-details" recreada desde Framer (acento #00BFB3).
import FramerPage from '../../FramerPage';
import './page.css';
import SvgSprite from './sections/SvgSprite';
import AllBlogDetails from './sections/AllBlogDetails';
import NavbarDesktop1 from './sections/NavbarDesktop1';
import NavbarDesktop from './sections/NavbarDesktop';
import Desktop from './sections/Desktop';
import Phone from './sections/Phone';

export default function PBlogDetails() {
  return (
    <FramerPage slug="blog-details" breakpoints={{"tablet":"1etrkft","mobile":"1po5rsh"}}>
      <SvgSprite />
      <div id="main">
        <div data-framer-root className={"framer-PG1ri framer-jZ0Z2 framer-Ip3pK framer-6m6ql framer-0hgPJ framer-4apyjj"} style={{"minHeight":"100vh","width":"auto"}}>
          <AllBlogDetails />
          <NavbarDesktop1 />
          <NavbarDesktop />
          <Desktop />
          <Phone />
        </div>
      </div>
    </FramerPage>
  );
}
