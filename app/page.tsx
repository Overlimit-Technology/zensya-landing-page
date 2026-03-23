'use client';

import Navbar from '@/components/sections/Navbar';
import Hero from '@/components/sections/Hero';
import LogoMarquee from '@/components/sections/LogoMarquee';
import Features from '@/components/sections/Features';
import Benefits from '@/components/sections/Benefits';
import UniqueFeatures from '@/components/sections/UniqueFeatures';
import Stats from '@/components/sections/Stats';
import HowToUse from '@/components/sections/HowToUse';
import ModuleTabs from '@/components/sections/ModuleTabs';
import Pricing from '@/components/sections/Pricing';
import Testimonials from '@/components/sections/Testimonials';
import Contact from '@/components/sections/Contact';
import FAQ from '@/components/sections/FAQ';
import CTABanner from '@/components/sections/CTABanner';
import Footer from '@/components/sections/Footer';

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-transparent text-slate-950">
      <Navbar />
      <Hero />
      <LogoMarquee />
      <Features />
      <Benefits />
      <UniqueFeatures />
      <Stats />
      <HowToUse />
      <ModuleTabs />
      <Pricing />
      <Testimonials />
      <Contact />
      <FAQ />
      <CTABanner />
      <Footer />
    </main>
  );
}
