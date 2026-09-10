import { useEffect, useRef, useState } from 'react';

/**
 * Word-by-word blur + fade reveal, matching the reference Framer
 * site's staggered text animation on headings/paragraphs.
 */
export default function RevealText({
  as: Tag = 'div',
  text,
  eager = false,
  startDelay = 0,
  step = 35,
  className = '',
  ...rest
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const words = text.split(' ');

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
    <Tag ref={ref} className={className} {...rest}>
      {words.map((word, i) => (
        <span
          key={i}
          className={`reveal-word${visible ? ' reveal-in' : ''}`}
          style={{ transitionDelay: `${startDelay + i * step}ms` }}
        >
          {word}
          {i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </Tag>
  );
}
