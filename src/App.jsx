import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import FeatureStrip from "./sections/FeatureStrip";
import Features from "./sections/Features";
import DepartmentsShowcase from "./sections/DepartmentsShowcase";
import Testimonials from "./sections/Testimonials";
import Pricing from "./sections/Pricing";
import FAQ from "./sections/FAQ";
import CTAFooter from "./sections/CTAFooter";

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <FeatureStrip />
      <Features />
      <DepartmentsShowcase />
      <Testimonials />
      <Pricing />
      <FAQ />
      <CTAFooter />
    </div>
  );
}
