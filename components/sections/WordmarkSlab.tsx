'use client';

import { useEffect, useRef, useState } from 'react';

export default function WordmarkSlab() {
  const ref = useRef<HTMLElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const center = vh / 2 - (r.top + r.height / 2);
      setOffset(center * 0.6);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const word = 'ZENSYA';
  const repeated = Array.from({ length: 6 }, () => word).join('  \u2022  ');

  return (
    <section className="wm-slab" ref={ref} aria-hidden="true">
      <div className="wm-row" style={{ transform: `translate3d(${offset}px, 0, 0)` }}>
        <span className="wm-text">{repeated}</span>
        <span className="wm-text wm-text-outline">{repeated}</span>
        <span className="wm-text">{repeated}</span>
      </div>
    </section>
  );
}
