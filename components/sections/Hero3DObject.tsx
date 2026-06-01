'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Hero3DObject() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      // Scroll: rotate, shrink and fade out as hero exits
      gsap.to(el, {
        rotateY: 360,
        rotateX: 20,
        scale: 0.5,
        opacity: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: '#inicio',
          start: 'top top',
          end: 'bottom top',
          scrub: 1.2,
        },
      });

      // Idle floating animation (runs independently)
      gsap.to(el, {
        y: -15,
        duration: 3,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className="hero-3d-object absolute z-[3] pointer-events-none hidden lg:block"
      style={{
        top: '18%',
        right: '6%',
        perspective: '1200px',
        transformStyle: 'preserve-3d',
      }}
    >
      {/* Multi-layered 3D cube/prism */}
      <div
        className="relative"
        style={{
          width: '120px',
          height: '120px',
          transformStyle: 'preserve-3d',
          animation: 'cube-idle-rotate 12s linear infinite',
        }}
      >
        {/* Front face */}
        <div
          className="absolute inset-0 rounded-2xl border border-[#7FD8D8]/30 bg-gradient-to-br from-[#54C5C5]/15 to-transparent backdrop-blur-sm"
          style={{ transform: 'translateZ(60px)' }}
        />
        {/* Back face */}
        <div
          className="absolute inset-0 rounded-2xl border border-[#7FD8D8]/15 bg-gradient-to-br from-[#0E5F5F]/10 to-transparent"
          style={{ transform: 'rotateY(180deg) translateZ(60px)' }}
        />
        {/* Right face */}
        <div
          className="absolute inset-0 rounded-2xl border border-[#7FD8D8]/20 bg-gradient-to-br from-[#54C5C5]/10 to-transparent"
          style={{ transform: 'rotateY(90deg) translateZ(60px)' }}
        />
        {/* Left face */}
        <div
          className="absolute inset-0 rounded-2xl border border-[#7FD8D8]/20 bg-gradient-to-br from-[#0E5F5F]/10 to-transparent"
          style={{ transform: 'rotateY(-90deg) translateZ(60px)' }}
        />
        {/* Top face */}
        <div
          className="absolute inset-0 rounded-2xl border border-[#7FD8D8]/25 bg-gradient-to-br from-[#7FD8D8]/15 to-transparent"
          style={{ transform: 'rotateX(90deg) translateZ(60px)' }}
        />
        {/* Bottom face */}
        <div
          className="absolute inset-0 rounded-2xl border border-[#54C5C5]/10 bg-gradient-to-br from-[#0E5F5F]/10 to-transparent"
          style={{ transform: 'rotateX(-90deg) translateZ(60px)' }}
        />

        {/* Inner glow */}
        <div
          className="absolute inset-4 rounded-xl bg-[#7FD8D8]/10 blur-xl"
          style={{ transform: 'translateZ(30px)' }}
        />
      </div>
    </div>
  );
}
