import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/InteriorFooter";

export default function Layout() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return (
    <div className={`min-h-screen bg-page flex flex-col ${pathname === "/pricing" ? "platform-route" : ""} ${pathname.startsWith('/blog') ? 'blog-layout' : ''} ${pathname === '/careers' || pathname.startsWith('/careers/') ? 'careers-layout' : ''} ${pathname === '/contact-us' ? 'contact-layout' : ''}`}>
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
