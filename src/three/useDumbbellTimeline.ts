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

export interface DumbbellDock {
  x: number;
  y: number;
  /** Absolute world scale (dumbbell is 1.92 units long at scale 1). */
  scale: number;
  landed: boolean;
  /** True once the user has scrolled past the landing image: the dumbbell stays gone. */
  hidden: boolean;
}

const BAR_UNITS = 1.92;
/** Share of the docked SVG's width that the bar occupies (538 of 600 viewBox units). */
const DOCK_BAR_RATIO = 538 / 600;

/**
 * Finds the [data-dumbbell-anchor] gutter nearest the viewport centre and converts it to world
 * coordinates, sizing the dumbbell to fit the gutter so it is never cropped. With no visible
 * anchor it shrinks into a corner. Past the landing image it stays hidden.
 */
export function resolveDumbbellDock(
  halfW: number,
  halfH: number,
  isRtl: boolean,
  compact = false
): DumbbellDock {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const pxPerUnit = vw / (2 * halfW);
  const toWorld = (cx: number, cy: number) => ({
    x: (cx / vw - 0.5) * 2 * halfW,
    y: -(cy / vh - 0.5) * 2 * halfH,
  });

  const mini: DumbbellDock = {
    x: (isRtl ? -1 : 1) * halfW * (compact ? 0.8 : 0.86),
    y: -halfH * (compact ? 0.78 : 0.72),
    scale: compact ? 0.3 : 0.36,
    landed: false,
    hidden: false,
  };

  const landEl = document.querySelector<HTMLElement>('[data-dumbbell-land]');
  if (compact) {
    // Phones and tablets: a hero companion above the headline that bows out as soon as you scroll.
    if (window.scrollY > vh * 0.45) return { ...mini, scale: 0.001, landed: true, hidden: true };
    const scale = Math.min(0.75, Math.max(0.35, (halfW * 2 * 0.6) / BAR_UNITS));
    return { x: 0, y: halfH * 0.5, scale, landed: false, hidden: false };
  }
  if (landEl) {
    const r = landEl.getBoundingClientRect();
    if (r.width > 0 && r.top + r.height / 2 < vh * 0.2) {
      return {
        ...toWorld(r.left + r.width / 2, r.top + r.height / 2),
        scale: 0.001,
        landed: true,
        hidden: true,
      };
    }
  }

  let best: { el: HTMLElement; rect: DOMRect; d: number } | null = null;
  for (const el of Array.from(document.querySelectorAll<HTMLElement>('[data-dumbbell-anchor]'))) {
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 || rect.bottom < 0 || rect.top > vh) continue;
    const d = Math.abs(rect.top + rect.height / 2 - vh / 2);
    if (!best || d < best.d) best = { el, rect, d };
  }

  if (best) {
    const { el, rect } = best;
    const isLand = el.hasAttribute('data-dumbbell-land');
    const cy0 = rect.top + rect.height / 2;
    const cy = isLand ? cy0 : Math.min(Math.max(cy0, vh * 0.34), vh * 0.66);
    const img = isLand ? el.querySelector<HTMLElement>('.dock-img') : null;
    const fitWidth =
      isLand && img ? img.getBoundingClientRect().width * DOCK_BAR_RATIO : rect.width * 0.86;
    const scale = Math.min(1.1, Math.max(0.4, fitWidth / pxPerUnit / BAR_UNITS));
    const landed = isLand && cy0 < vh * 0.74 && cy0 > vh * 0.2;
    return { ...toWorld(rect.left + rect.width / 2, cy), scale, landed, hidden: false };
  }
  return mini;
}
