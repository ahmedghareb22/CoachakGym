'use client';

import type { HTMLAttributes, PointerEvent } from 'react';
import { cn } from '@/lib/utils';

/** Card whose accent glow follows the pointer and which lifts on hover. */
export function GlowCard({ className, onPointerMove, ...props }: HTMLAttributes<HTMLElement>) {
  const handleMove = (event: PointerEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--mx', `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty('--my', `${event.clientY - rect.top}px`);
    onPointerMove?.(event);
  };

  return (
    <article
      onPointerMove={handleMove}
      className={cn(
        'group glow-card relative overflow-hidden rounded-[2rem] border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-2xl shadow-black/10 transition-all duration-500 hover:-translate-y-2 hover:border-[var(--accent-primary)]',
        className
      )}
      {...props}
    />
  );
}
