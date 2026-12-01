'use client';

import { useEffect, useRef, useState } from 'react';
import { useInView } from 'motion/react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { cn } from '@/lib/utils';

interface CounterProps {
  target: number;
  suffix?: string;
  prefix?: string;
  className?: string;
  ringProgress?: number;
}

export function Counter({
  target,
  suffix = '',
  prefix = '',
  className,
  ringProgress,
}: CounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });
  const prefersReducedMotion = useReducedMotion();
  const [animatedValue, setAnimatedValue] = useState(0);

  useEffect(() => {
    if (!isInView || prefersReducedMotion) return;

    let frameId = 0;
    const duration = 900;
    const start = performance.now();

    const step = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setAnimatedValue(Math.round(target * eased));
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, target, prefersReducedMotion]);

  const value = prefersReducedMotion ? target : animatedValue;
  const circumference = 2 * Math.PI * 20;
  const strokeDashoffset =
    ringProgress !== undefined
      ? circumference - (Math.min(Math.max(ringProgress, 0), 100) / 100) * circumference
      : 0;

  return (
    <div ref={ref} className={cn('inline-flex items-center gap-3', className)}>
      {ringProgress !== undefined && (
        <svg className="h-12 w-12 -rotate-90 shrink-0" viewBox="0 0 48 48" aria-hidden="true">
          <circle
            cx="24"
            cy="24"
            r="20"
            fill="none"
            stroke="var(--border-hairline)"
            strokeWidth="3"
          />
          <circle
            cx="24"
            cy="24"
            r="20"
            fill="none"
            stroke="var(--accent-primary)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={isInView ? strokeDashoffset : circumference}
            className="transition-[stroke-dashoffset] duration-700 ease-out"
          />
        </svg>
      )}
      <span className="tabular-nums">
        {prefix}
        {value.toLocaleString()}
        {suffix}
      </span>
    </div>
  );
}
