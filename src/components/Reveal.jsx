import { useEffect, useRef, useState } from 'react';

/**
 * Blur + fade + rise entrance, matching the reference Framer site's
 * "Appear" effect. `eager` plays immediately on mount (hero); by
 * default it waits until the element scrolls into view.
 */
export default function Reveal({
  as: Tag = 'div',
  eager = false,
  delay = 0,
  slow = false,
  className = '',
  children,
  ...rest
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (eager || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const t = setTimeout(() => setVisible(true), 20);
      return () => clearTimeout(t);
    }
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      // Trigger near the viewport edge, even for sections taller than the screen.
      // Disconnect after entry so scrolling back never restarts the animation.
      { threshold: 0, rootMargin: '0px 0px -48px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [eager]);

  return (
    <Tag
      ref={ref}
      className={`reveal-block${slow ? ' reveal-slow' : ''}${visible ? ' reveal-in' : ''}${className ? ' ' + className : ''}`}
      style={{ transitionDelay: `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
