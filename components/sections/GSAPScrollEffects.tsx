'use client';

import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function GSAPScrollEffects() {
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero pin: hero stays fixed, next section slides up over it
      const heroEl = document.querySelector<HTMLElement>('#inicio');
      if (heroEl) {
        ScrollTrigger.create({
          trigger: heroEl,
          start: 'top top',
          end: 'bottom top',
          pin: true,
          pinSpacing: false,
        });
      }

      // Smooth parallax on section backgrounds
      gsap.utils.toArray<HTMLElement>('.section-gradient-soft, .section-gradient-teal').forEach((el) => {
        gsap.fromTo(
          el,
          { backgroundPosition: '50% 0%' },
          {
            backgroundPosition: '50% 100%',
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      });

      // 3D rotating geometric element that responds to scroll
      const hero3dEl = document.querySelector('.hero-3d-object');
      if (hero3dEl) {
        gsap.to(hero3dEl, {
          rotateY: 360,
          rotateX: 15,
          scale: 0.8,
          ease: 'none',
          scrollTrigger: {
            trigger: '#inicio',
            start: 'top top',
            end: 'bottom top',
            scrub: 1,
          },
        });
      }

      // Card-3d staggered scale-in on scroll
      gsap.utils.toArray<HTMLElement>('.card-3d').forEach((card) => {
        gsap.fromTo(
          card,
          {
            willChange: 'transform, opacity',
          },
          {
            scrollTrigger: {
              trigger: card,
              start: 'top 90%',
              end: 'top 60%',
              scrub: 0.5,
              once: true,
            },
            ease: 'power2.out',
          }
        );
      });

      // Section divider beam animation triggered on scroll
      gsap.utils.toArray<HTMLElement>('.section-divider').forEach((divider) => {
        gsap.fromTo(
          divider,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1.5,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: divider,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
          }
        );
      });

      // Pricing cards staggered entrance
      const pricingCards = gsap.utils.toArray<HTMLElement>('.pricing-gradient-card');
      if (pricingCards.length > 0) {
        gsap.fromTo(
          pricingCards,
          { y: 60, opacity: 0, rotateX: 8 },
          {
            y: 0,
            opacity: 1,
            rotateX: 0,
            duration: 0.8,
            stagger: 0.15,
            ease: 'back.out(1.4)',
            scrollTrigger: {
              trigger: '#precios',
              start: 'top 65%',
              toggleActions: 'play none none none',
            },
          }
        );
      }

      // Testimonial cards parallax
      gsap.utils.toArray<HTMLElement>('.testimonial-row').forEach((row, i) => {
        const direction = i % 2 === 0 ? -30 : 30;
        gsap.to(row, {
          x: direction,
          ease: 'none',
          scrollTrigger: {
            trigger: row,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        });
      });
    });

    return () => ctx.revert();
  }, []);

  return null;
}
