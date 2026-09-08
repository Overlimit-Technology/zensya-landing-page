import Hero from "../sections/Hero";
import FeatureStrip from "../sections/FeatureStrip";
import Features from "../sections/Features";
import DepartmentsShowcase from "../sections/DepartmentsShowcase";
import Testimonials from "../sections/Testimonials";
import Pricing from "../sections/Pricing";
import FAQ from "../sections/FAQ";
import CTABanner from "../components/CTABanner";

export default function Home() {
  return (
    <>
      <Hero />
      <FeatureStrip />
      <Features />
      <DepartmentsShowcase />
      <Testimonials />
      <Pricing />
      <FAQ />
      <CTABanner />
    </>
  );
}
