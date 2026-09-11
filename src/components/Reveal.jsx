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
    if (eager) {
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
      { threshold: 0.2, rootMargin: '0px 0px -10% 0px' }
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
