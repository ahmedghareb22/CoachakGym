'use client';

import { motion } from 'motion/react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { DESIGN_TOKENS } from '@/lib/constants';
import { cn } from '@/lib/utils';

interface SplitTextProps {
  text: string;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'p';
  delay?: number;
}

/**
 * Splits headlines by word so Arabic ligatures remain intact while animating smoothly.
 */
export function SplitText({ text, className, as = 'h1', delay = 0 }: SplitTextProps) {
  const prefersReducedMotion = useReducedMotion();
  const words = text.trim().split(/\s+/);
  const Tag = as;

  if (prefersReducedMotion) {
    return <Tag className={cn(className)}>{text}</Tag>;
  }

  return (
    <Tag className={cn('-mb-[0.16em] overflow-hidden pb-[0.16em]', className)}>
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          className="-mb-[0.16em] -mt-[0.08em] inline-block overflow-hidden pb-[0.16em] pt-[0.08em] align-bottom"
        >
          <motion.span
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            transition={{
              duration: 0.55,
              delay: delay + idx * 0.045,
              ease: DESIGN_TOKENS.easings.expoOut,
            }}
            className="inline-block"
          >
            {word}
          </motion.span>
          {idx < words.length - 1 && <span>&nbsp;</span>}
        </span>
      ))}
    </Tag>
  );
}
