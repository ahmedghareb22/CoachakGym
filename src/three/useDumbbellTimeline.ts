'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export interface DumbbellKeyframe {
  sectionId: string;
  position: [number, number, number];
  rotation: [number, number, number];
  scale: number;
  explode: number;
}

/**
 * Centralized scroll keyframes per section id. Adding a new section is a one-line entry here.
 */
export const DUMBBELL_KEYFRAMES: DumbbellKeyframe[] = [
  {
    sectionId: 'hero',
    position: [1.55, 0.1, 0],
    rotation: [0.35, -0.55, 0.22],
    scale: 1.12,
    explode: 0,
  },
  {
    sectionId: 'about-preview',
    position: [-1.75, -0.08, -0.2],
    rotation: [0.55, 0.9, -0.2],
    scale: 0.94,
    explode: 0.42,
  },
  {
    sectionId: 'why-us',
    position: [1.85, 0.15, -0.3],
    rotation: [0.25, 1.85, 0.35],
    scale: 0.88,
    explode: 0.85,
  },
  {
    sectionId: 'classes-scroller',
    position: [0.0, -1.25, -0.6],
    rotation: [0.8, 3.1, 0.05],
    scale: 0.72,
    explode: 0.25,
  },
  {
    sectionId: 'plans-preview',
    position: [-1.8, 0.12, -0.2],
    rotation: [0.32, 4.15, -0.28],
    scale: 0.86,
    explode: 0,
  },
  {
    sectionId: 'trainers-carousel',
    position: [1.85, -0.1, -0.35],
    rotation: [0.48, 5.2, 0.18],
    scale: 0.82,
    explode: 0.55,
  },
  {
    sectionId: 'shop-teaser',
    position: [-1.7, -0.12, -0.1],
    rotation: [0.28, 6.1, -0.15],
    scale: 0.95,
    explode: 0.18,
  },
  {
    sectionId: 'final-cta',
    position: [1.45, -0.05, 0.15],
    rotation: [0.3, 6.8, -0.22],
    scale: 1.08,
    explode: 0,
  },
];

export interface DumbbellMotionTarget {
  x: number;
  y: number;
  z: number;
  rx: number;
  ry: number;
  rz: number;
  scale: number;
  explode: number;
  dockedAtCta: boolean;
}

export function useDumbbellTimeline(isMobile: boolean, isRtl: boolean, enabled: boolean) {
  const targetRef = useRef<DumbbellMotionTarget>({
    x: isMobile ? 0 : isRtl ? -1.55 : 1.55,
    y: isMobile ? 0.65 : 0.1,
    z: 0,
    rx: 0.35,
    ry: -0.55,
    rz: 0.22,
    scale: isMobile ? 0.65 : 1.12,
    explode: 0,
    dockedAtCta: false,
  });

  useEffect(() => {
    if (!enabled) return;

    const dirMirror = isRtl ? -1 : 1;
    const mobileScale = isMobile ? 0.58 : 1;

    const ctx = gsap.context(() => {
      const first = DUMBBELL_KEYFRAMES[0];
      targetRef.current.x = isMobile ? 0 : first.position[0] * dirMirror;
      targetRef.current.y = isMobile ? 0.65 : first.position[1];
      targetRef.current.z = first.position[2];
      targetRef.current.rx = first.rotation[0];
      targetRef.current.ry = first.rotation[1];
      targetRef.current.rz = first.rotation[2];
      targetRef.current.scale = first.scale * mobileScale;
      targetRef.current.explode = first.explode;
      targetRef.current.dockedAtCta = false;

      DUMBBELL_KEYFRAMES.forEach((kf, index) => {
        const sectionEl = document.getElementById(kf.sectionId);
        if (!sectionEl || index === 0) return;

        const prev = DUMBBELL_KEYFRAMES[index - 1];
        const proxy = { progress: 0 };

        gsap.to(proxy, {
          progress: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionEl,
            start: 'top bottom',
            end: 'center center',
            scrub: 0.6,
            onUpdate: (self) => {
              const t = self.progress;
              const startX = isMobile ? 0 : prev.position[0] * dirMirror;
              const endX = isMobile ? 0 : kf.position[0] * dirMirror;

              targetRef.current.x = gsap.utils.interpolate(startX, endX, t);
              targetRef.current.y = gsap.utils.interpolate(
                isMobile ? 0.55 : prev.position[1],
                isMobile ? 0.55 : kf.position[1],
                t
              );
              targetRef.current.z = gsap.utils.interpolate(prev.position[2], kf.position[2], t);
              targetRef.current.rx = gsap.utils.interpolate(prev.rotation[0], kf.rotation[0], t);
              targetRef.current.ry = gsap.utils.interpolate(prev.rotation[1], kf.rotation[1], t);
              targetRef.current.rz = gsap.utils.interpolate(prev.rotation[2], kf.rotation[2], t);
              targetRef.current.scale = gsap.utils.interpolate(
                prev.scale * mobileScale,
                kf.scale * mobileScale,
                t
              );
              targetRef.current.explode = gsap.utils.interpolate(prev.explode, kf.explode, t);
              targetRef.current.dockedAtCta = kf.sectionId === 'final-cta' && t > 0.6;
            },
          },
        });
      });
    });

    return () => ctx.revert();
  }, [isMobile, isRtl, enabled]);

  return targetRef;
}
