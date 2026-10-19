import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import PHome from "./framer/pages/PHome";
import PAboutUs from "./framer/pages/PAboutUs";
import PPricing from "./framer/pages/PPricing";
import PBlog from "./framer/pages/PBlog";
import PBlogDetails from "./framer/pages/PBlogDetails";
import PCareers from "./framer/pages/PCareers";
import PJobDetails from "./framer/pages/PJobDetails";
import PContactUs from "./framer/pages/PContactUs";
import PIntegraciones from "./framer/pages/PIntegraciones";
import PFAQ from "./framer/pages/PFAQ";
import PPlanes from "./framer/pages/PPlanes";
import PPartnership from "./framer/pages/PPartnership";
import PLegal from "./framer/pages/PLegal";

// Todas las páginas vienen recreadas desde Framer (src/framer/pages).
// Las versiones anteriores siguen en src/pages por si las necesitas.
// /faq y /about-us quedan como alias: redirigen a la ruta nueva conservando el ancla
function FaqRedirect() {
  const { hash } = useLocation();
  return <Navigate to={`/preguntas-frecuentes${hash}`} replace />;
}
// /about-us y /como-te-ayudamos (nombres anteriores) redirigen a /soluciones
function AboutRedirect() {
  const { hash } = useLocation();
  return <Navigate to={`/soluciones${hash}`} replace />;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PHome />} />
        <Route path="/soluciones" element={<PAboutUs />} />
        <Route path="/about-us" element={<AboutRedirect />} />
        <Route path="/como-te-ayudamos" element={<AboutRedirect />} />
        <Route path="/planes" element={<PPlanes />} />
        <Route path="/pricing" element={<PPricing />} />
        <Route path="/pricing-plan" element={<PPricing />} />
        <Route path="/blog" element={<PBlog />} />
        <Route path="/blog-details" element={<PBlogDetails />} />
        <Route path="/blog/:slug" element={<PBlogDetails />} />
        <Route path="/careers" element={<PCareers />} />
        <Route path="/job-details" element={<PJobDetails />} />
        <Route path="/careers/:slug" element={<PJobDetails />} />
        <Route path="/contact-us" element={<PContactUs />} />
        <Route path="/integraciones" element={<PIntegraciones />} />
        <Route path="/preguntas-frecuentes" element={<PFAQ />} />
        <Route path="/faq" element={<FaqRedirect />} />
        <Route path="/partnership" element={<PPartnership />} />
        <Route path="/legal/:slug" element={<PLegal />} />
      </Routes>
    </BrowserRouter>
  );
}
