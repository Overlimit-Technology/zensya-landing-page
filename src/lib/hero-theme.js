import { useState, useEffect } from 'react';

const getTheme = () =>
  typeof document !== 'undefined' && document.documentElement.dataset.theme === 'dark'
    ? 'dark'
    : 'light';

export function useHeroTheme() {
  const [heroTheme, setHeroTheme] = useState(getTheme);

  useEffect(() => {
    const sync = () => setHeroTheme(getTheme());
    window.addEventListener('fx-theme', sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener('fx-theme', sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  return { heroTheme };
}
