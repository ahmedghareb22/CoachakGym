'use client';

import { motion } from 'motion/react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { cn } from '@/lib/utils';

interface MarqueeProps {
  text: string;
  className?: string;
  reverse?: boolean;
}

export function Marquee({ text, className, reverse = false }: MarqueeProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      className={cn(
        'relative flex w-full overflow-hidden border-y border-[var(--border-hairline)] bg-[var(--bg-surface)] py-4 select-none',
        className
      )}
      dir="ltr"
    >
      <motion.div
        className="flex shrink-0 items-center gap-8 whitespace-nowrap"
        animate={
          prefersReducedMotion
            ? undefined
            : {
                x: reverse ? ['-50%', '0%'] : ['0%', '-50%'],
              }
        }
        transition={{
          duration: 24,
          repeat: Infinity,
          ease: 'linear',
        }}
      >
        {[0, 1, 2, 3].map((idx) => (
          <span
            key={idx}
            className="font-display-heading text-2xl font-bold tracking-widest text-[var(--text-primary)] uppercase sm:text-3xl"
          >
            {text}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
