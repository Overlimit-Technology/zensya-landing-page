'use client';

import { useEffect, useRef } from 'react';

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    // Hide on touch devices
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (isTouchDevice) {
      dot.style.display = 'none';
      ring.style.display = 'none';
      return;
    }

    let mouseX = 0;
    let mouseY = 0;
    let ringX = 0;
    let ringY = 0;
    let animId: number;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.transform = `translate(${mouseX - 4}px, ${mouseY - 4}px)`;
    };

    const animateRing = () => {
      ringX += (mouseX - ringX) * 0.15;
      ringY += (mouseY - ringY) * 0.15;
      ring.style.transform = `translate(${ringX - 16}px, ${ringY - 16}px)`;
      animId = requestAnimationFrame(animateRing);
    };

    const onMouseEnterInteractive = () => {
      ring.style.width = '48px';
      ring.style.height = '48px';
      ring.style.opacity = '0.3';
      ring.style.transform = `translate(${ringX - 24}px, ${ringY - 24}px)`;
      dot.style.transform = `translate(${mouseX - 4}px, ${mouseY - 4}px) scale(1.5)`;
    };

    const onMouseLeaveInteractive = () => {
      ring.style.width = '32px';
      ring.style.height = '32px';
      ring.style.opacity = '0.5';
      dot.style.transform = `translate(${mouseX - 4}px, ${mouseY - 4}px) scale(1)`;
    };

    const onMouseDown = () => {
      dot.style.transform = `translate(${mouseX - 4}px, ${mouseY - 4}px) scale(0.6)`;
      ring.style.width = '24px';
      ring.style.height = '24px';
    };

    const onMouseUp = () => {
      dot.style.transform = `translate(${mouseX - 4}px, ${mouseY - 4}px) scale(1)`;
      ring.style.width = '32px';
      ring.style.height = '32px';
    };

    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mousedown', onMouseDown);
    document.addEventListener('mouseup', onMouseUp);
    animId = requestAnimationFrame(animateRing);

    // Attach hover listeners to interactive elements
    const interactives = document.querySelectorAll('a, button, [role="button"], input, textarea, select');
    interactives.forEach((el) => {
      el.addEventListener('mouseenter', onMouseEnterInteractive);
      el.addEventListener('mouseleave', onMouseLeaveInteractive);
    });

    // Re-scan when DOM changes (dynamic content)
    const observer = new MutationObserver(() => {
      const newInteractives = document.querySelectorAll('a, button, [role="button"], input, textarea, select');
      newInteractives.forEach((el) => {
        el.addEventListener('mouseenter', onMouseEnterInteractive);
        el.addEventListener('mouseleave', onMouseLeaveInteractive);
      });
    });
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mousedown', onMouseDown);
      document.removeEventListener('mouseup', onMouseUp);
      cancelAnimationFrame(animId);
      observer.disconnect();
      interactives.forEach((el) => {
        el.removeEventListener('mouseenter', onMouseEnterInteractive);
        el.removeEventListener('mouseleave', onMouseLeaveInteractive);
      });
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="cursor-dot" />
      <div ref={ringRef} className="cursor-ring" />
    </>
  );
}
