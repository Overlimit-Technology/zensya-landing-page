'use client';

import dynamic from 'next/dynamic';
import Navbar from '@/components/sections/Navbar';
import Hero from '@/components/sections/Hero';
import CustomCursor from '@/components/sections/CustomCursor';
import GSAPScrollEffects from '@/components/sections/GSAPScrollEffects';
import LogoMarquee from '@/components/sections/LogoMarquee';
import Features from '@/components/sections/Features';
import SectionDivider from '@/components/sections/SectionDivider';
// Lazy-load below-the-fold sections
const FeatureNodes = dynamic(() => import('@/components/sections/FeatureNodes'));
const StorySection = dynamic(() => import('@/components/sections/StorySection'));
const Benefits = dynamic(() => import('@/components/sections/Benefits'));
//const VideoMarquee = dynamic(() => import('@/components/sections/VideoMarquee'));
const Stats = dynamic(() => import('@/components/sections/Stats'));
const WordmarkSlab = dynamic(() => import('@/components/sections/WordmarkSlab'));
const HorizontalScrollText = dynamic(() => import('@/components/sections/HorizontalScrollText'));
const ZensyaHelix = dynamic(() => import('@/components/sections/ZensyaHelix'));
const HowToUse = dynamic(() => import('@/components/sections/HowToUse'));
const ModuleTabs = dynamic(() => import('@/components/sections/ModuleTabs'));
const PlatformIntegrations = dynamic(() => import('@/components/sections/PlatformIntegrations'));
const Pricing = dynamic(() => import('@/components/sections/Pricing'));
const Testimonials = dynamic(() => import('@/components/sections/Testimonials'));
const Contact = dynamic(() => import('@/components/sections/Contact'));
const FAQ = dynamic(() => import('@/components/sections/FAQ'));
const CTABanner = dynamic(() => import('@/components/sections/CTABanner'));
const Footer = dynamic(() => import('@/components/sections/Footer'));

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-transparent text-slate-950">
      <CustomCursor />
      <GSAPScrollEffects />
      <Navbar />
      <Hero />
      {/* Wrapper that slides over the pinned hero */}
      <div className="relative z-10 bg-[#FAFCFB]" style={{ backgroundImage: 'radial-gradient(circle at top left, rgba(232,244,251,0.95), transparent 20rem), radial-gradient(circle at top right, rgba(234,247,245,0.92), transparent 20rem), linear-gradient(180deg, #FAFCFB 0%, #FFFFFF 46%, #EAF7F5 100%)' }}>
      <SectionDivider />
      <LogoMarquee />
      <FeatureNodes />
      <StorySection />
      <Features />
      <SectionDivider />
      <Benefits />
      {/*<VideoMarquee />*/}
      <Stats />
      <WordmarkSlab />
      <HorizontalScrollText />
      <ZensyaHelix />
      <HowToUse />
      <ModuleTabs />
      <PlatformIntegrations />
      <SectionDivider />
      <Pricing />
      <Testimonials />
      <Contact />
      <FAQ />
      <CTABanner />
      <Footer />
      </div>
    </main>
  );
}
