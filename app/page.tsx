'use client';

import dynamic from 'next/dynamic';
import Navbar from '@/components/sections/Navbar';
import Hero from '@/components/sections/Hero';
import LogoMarquee from '@/components/sections/LogoMarquee';
import Features from '@/components/sections/Features';

// Lazy-load below-the-fold sections
const Benefits = dynamic(() => import('@/components/sections/Benefits'));
const UniqueFeatures = dynamic(() => import('@/components/sections/UniqueFeatures'));
const Stats = dynamic(() => import('@/components/sections/Stats'));
const HowToUse = dynamic(() => import('@/components/sections/HowToUse'));
const ModuleTabs = dynamic(() => import('@/components/sections/ModuleTabs'));
const Pricing = dynamic(() => import('@/components/sections/Pricing'));
const Testimonials = dynamic(() => import('@/components/sections/Testimonials'));
const Contact = dynamic(() => import('@/components/sections/Contact'));
const FAQ = dynamic(() => import('@/components/sections/FAQ'));
const CTABanner = dynamic(() => import('@/components/sections/CTABanner'));
const Footer = dynamic(() => import('@/components/sections/Footer'));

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
