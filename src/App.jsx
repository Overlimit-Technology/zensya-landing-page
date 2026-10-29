import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
// La Home carga de inmediato; el resto de las páginas se descarga solo al visitarlas (sitio más rápido)
import PHome from "./framer/pages/PHome";
const PAboutUs = lazy(() => import("./framer/pages/PAboutUs"));
const PContactUs = lazy(() => import("./framer/pages/PContactUs"));
const PIntegraciones = lazy(() => import("./framer/pages/PIntegraciones"));
const PFAQ = lazy(() => import("./framer/pages/PFAQ"));
const PPlanes = lazy(() => import("./framer/pages/PPlanes"));
const PPartnership = lazy(() => import("./framer/pages/PPartnership"));
const PLegal = lazy(() => import("./framer/pages/PLegal"));
const PAyuda = lazy(() => import("./framer/pages/PAyuda"));
const PGuia = lazy(() => import("./framer/pages/PAyuda/PGuia"));
const PSeguridad = lazy(() => import("./framer/pages/PSeguridad"));
// Demo interactiva del software (mini-aplicación con datos de ejemplo): su propio bloque de código
const DemoPage = lazy(() => import("./demo/DemoPage"));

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
      <Suspense fallback={null}>
      <Routes>
        <Route path="/" element={<PHome />} />
        <Route path="/soluciones" element={<PAboutUs />} />
        <Route path="/about-us" element={<AboutRedirect />} />
        <Route path="/como-te-ayudamos" element={<AboutRedirect />} />
        <Route path="/planes" element={<PPlanes />} />
        {/* Precios: la única página es /planes (las rutas antiguas redirigen) */}
        <Route path="/pricing" element={<Navigate to="/planes" replace />} />
        <Route path="/pricing-plan" element={<Navigate to="/planes" replace />} />
        <Route path="/contact-us" element={<PContactUs />} />
        <Route path="/integraciones" element={<PIntegraciones />} />
        <Route path="/preguntas-frecuentes" element={<PFAQ />} />
        <Route path="/faq" element={<FaqRedirect />} />
        <Route path="/partnership" element={<PPartnership />} />
        <Route path="/legal/:slug" element={<PLegal />} />
        <Route path="/ayuda" element={<PAyuda />} />
        <Route path="/ayuda/guias/:slug" element={<PGuia />} />
        <Route path="/seguridad" element={<PSeguridad />} />
        <Route path="/demo" element={<DemoPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
