import { BrowserRouter, Routes, Route } from "react-router-dom";
import PHome from "./framer/pages/PHome";
import PAboutUs from "./framer/pages/PAboutUs";
import PPricing from "./framer/pages/PPricing";
import PBlog from "./framer/pages/PBlog";
import PBlogDetails from "./framer/pages/PBlogDetails";
import PCareers from "./framer/pages/PCareers";
import PJobDetails from "./framer/pages/PJobDetails";
import PContactUs from "./framer/pages/PContactUs";
import PIntegraciones from "./framer/pages/PIntegraciones";

// Todas las páginas vienen recreadas desde Framer (src/framer/pages).
// Las versiones anteriores siguen en src/pages por si las necesitas.
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PHome />} />
        <Route path="/about-us" element={<PAboutUs />} />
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
      </Routes>
    </BrowserRouter>
  );
}
