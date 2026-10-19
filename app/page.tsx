'use client';

import dynamic from 'next/dynamic';
import Navbar from '@/components/sections/Navbar';
import Hero from '@/components/sections/Hero';
import GSAPScrollEffects from '@/components/sections/GSAPScrollEffects';
import LogoMarquee from '@/components/sections/LogoMarquee';
import SectionDivider from '@/components/sections/SectionDivider';
// Lazy-load below-the-fold sections
const FeatureNodes = dynamic(() => import('@/components/sections/FeatureNodes'));
const StorySection = dynamic(() => import('@/components/sections/StorySection'));
const Benefits = dynamic(() => import('@/components/sections/Benefits'));
const Stats = dynamic(() => import('@/components/sections/Stats'));
const ZensyaHelix = dynamic(() => import('@/components/sections/ZensyaHelix'));
const ModuleTabs = dynamic(() => import('@/components/sections/ModuleTabs'));
const PlatformIntegrations = dynamic(() => import('@/components/sections/PlatformIntegrations'));
const Pricing = dynamic(() => import('@/components/sections/Pricing'));
const PartnershipTeaser = dynamic(() => import('@/components/sections/PartnershipTeaser'));
const Testimonials = dynamic(() => import('@/components/sections/Testimonials'));
const Contact = dynamic(() => import('@/components/sections/Contact'));
const FAQ = dynamic(() => import('@/components/sections/FAQ'));
const CTABanner = dynamic(() => import('@/components/sections/CTABanner'));
const Footer = dynamic(() => import('@/components/sections/Footer'));

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-transparent text-slate-950">
      <GSAPScrollEffects />
      <Navbar />
      <Hero />
      {/* Wrapper that slides over the pinned hero */}
      <div className="relative z-10 bg-background">
      <SectionDivider />
      <FeatureNodes />
      <StorySection />
      <SectionDivider />
      <Benefits />
      <Stats />
      <LogoMarquee />
      <ZensyaHelix />
      <ModuleTabs />
      <PlatformIntegrations />
      <SectionDivider />
      <Pricing />
      <PartnershipTeaser />
      <Testimonials />
      <Contact />
      <FAQ />
      <CTABanner />
      <Footer />
      </div>
    </main>
  );
}
