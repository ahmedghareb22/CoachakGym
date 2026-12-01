'use client';

import { motion } from 'motion/react';
import { usePathname } from '@/i18n/routing';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();

  return (
    <>
      {!prefersReducedMotion && (
        <motion.div
          key={`curtain-${pathname}`}
          initial={{ scaleY: 1 }}
          animate={{ scaleY: 0 }}
          transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
          style={{ transformOrigin: 'top' }}
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[70] bg-[var(--accent-primary)]"
        />
      )}
      <motion.div
        key={pathname}
        initial={prefersReducedMotion ? false : { opacity: 0.92, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.div>
    </>
  );
}
