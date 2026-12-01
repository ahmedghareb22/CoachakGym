'use client';

import { useEffect, useState } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export function CustomCursor() {
  const prefersReducedMotion = useReducedMotion();
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [active, setActive] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (!finePointer) return;

    const handleMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      setVisible(true);
      const target = e.target as HTMLElement | null;
      const isInteractive = Boolean(target?.closest('a, button, input, select, textarea, [role="button"]'));
      setActive(isInteractive);
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [prefersReducedMotion]);

  if (prefersReducedMotion || !visible) return null;

  return (
    <div
      aria-hidden="true"
      style={{
        transform: `translate3d(${pos.x - (active ? 16 : 7)}px, ${pos.y - (active ? 16 : 7)}px, 0)`,
      }}
      className={`pointer-events-none fixed top-0 left-0 z-[80] hidden rounded-full border border-[var(--accent-primary)] transition-[width,height,background-color] duration-150 lg:block ${
        active ? 'h-8 w-8 bg-[var(--accent-glow)]' : 'h-3.5 w-3.5 bg-transparent'
      }`}
    />
  );
}
