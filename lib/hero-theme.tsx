'use client';

import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { MotionConfig } from 'framer-motion';

type HeroTheme = 'light' | 'dark';

interface HeroThemeContextValue {
  heroTheme: HeroTheme;
  toggleHeroTheme: () => void;
}

const HeroThemeContext = createContext<HeroThemeContextValue>({
  heroTheme: 'dark',
  toggleHeroTheme: () => {},
});

export function HeroThemeProvider({ children }: { children: ReactNode }) {
  const [heroTheme, setHeroTheme] = useState<HeroTheme>('light');

  // Restore persisted preference
  useEffect(() => {
    const saved = localStorage.getItem('zensya-hero-theme') as HeroTheme | null;
    if (saved === 'light' || saved === 'dark') setHeroTheme(saved);
  }, []);

  // Sync heroTheme → document .dark class so all Tailwind dark: variants respond
  useEffect(() => {
    if (heroTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [heroTheme]);

  function toggleHeroTheme() {
    setHeroTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      localStorage.setItem('zensya-hero-theme', next);
      // Scroll to top so the pinned hero GSAP trigger starts correctly
      window.scrollTo({ top: 0, behavior: 'instant' });
      // Refresh ScrollTrigger after layout settles
      setTimeout(() => {
        import('gsap/ScrollTrigger').then(({ ScrollTrigger }) => {
          ScrollTrigger.refresh();
        });
      }, 80);
      return next;
    });
  }

  return (
    <HeroThemeContext.Provider value={{ heroTheme, toggleHeroTheme }}>
      <MotionConfig reducedMotion="user">
        {children}
      </MotionConfig>
    </HeroThemeContext.Provider>
  );
}

export function useHeroTheme() {
  return useContext(HeroThemeContext);
}
