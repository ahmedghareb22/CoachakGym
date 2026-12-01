'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { siteConfig } from '@/data/site.config';
import { useReducedMotion } from '@/hooks/useReducedMotion';

/**
 * Non-blocking athletic preloader overlay; page HTML remains 100% rendered in SSR for crawlers.
 */
export function Preloader() {
  const prefersReducedMotion = useReducedMotion();
  const [done, setDone] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const start = performance.now();
    const duration = 750;
    let raf = 0;

    const tick = (now: number) => {
      const pct = Math.min(Math.round(((now - start) / duration) * 100), 100);
      setProgress(pct);
      if (pct < 100) {
        raf = requestAnimationFrame(tick);
      } else {
        window.setTimeout(() => setDone(true), 140);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          aria-hidden="true"
          className="fixed inset-0 z-[90] flex flex-col justify-between bg-[#0A0A0B] p-8 text-[#F5F5F4]"
        >
          <div className="flex items-center justify-between text-xs font-semibold tracking-widest uppercase text-[#A1A1AA]">
            <span>{siteConfig.name}</span>
            <span>LOS ANGELES</span>
          </div>
          <div className="flex items-end justify-between">
            <span className="font-display-heading text-5xl font-extrabold tracking-tight uppercase sm:text-7xl">
              {siteConfig.name}
            </span>
            <span className="font-mono text-4xl font-bold tabular-nums text-[#C6FF3D] sm:text-6xl">
              {String(progress).padStart(3, '0')}%
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
