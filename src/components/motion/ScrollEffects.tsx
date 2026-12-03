'use client';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * One place for declarative scroll motion. Mark elements with:
 *  data-parallax="0.15"   vertical drift (fraction of own height)
 *  data-heading           wipe-in reveal for section titles
 *  data-reveal-card       3D rise-in, staggered per row
 */
export function ScrollEffects() {
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (reduced) return;

      gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
        const speed = Number(el.dataset.parallax) || 0.15;
        gsap.fromTo(
          el,
          { yPercent: -speed * 100 },
          {
            yPercent: speed * 100,
            ease: 'none',
            scrollTrigger: { trigger: el, scrub: true, refreshPriority: -1 },
          }
        );
      });

      // Headings stay on the grid; they wipe in from below instead of drifting sideways.
      gsap.utils.toArray<HTMLElement>('[data-heading]').forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: 'inset(0 0 100% 0)', y: 36, opacity: 0 },
          {
            clipPath: 'inset(-10% -5% -15% -5%)',
            y: 0,
            opacity: 1,
            duration: 1,
            ease: 'power3.out',
            clearProps: 'clipPath,transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
              refreshPriority: -1,
            },
          }
        );
      });

      gsap.set('[data-reveal-card]', {
        opacity: 0,
        y: 90,
        rotateX: 14,
        scale: 0.94,
        transformPerspective: 900,
      });
      ScrollTrigger.batch('[data-reveal-card]', {
        start: 'top 88%',
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            rotateX: 0,
            scale: 1,
            duration: 1,
            ease: 'power3.out',
            stagger: 0.12,
          }),
      });

      const raf = requestAnimationFrame(() => ScrollTrigger.refresh());
      return () => cancelAnimationFrame(raf);
    },
    { dependencies: [reduced] }
  );

  return null;
}
