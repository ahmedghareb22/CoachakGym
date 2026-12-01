'use client';

import { useState } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';

interface TextScrambleProps {
  text: string;
  className?: string;
}

export function TextScramble({ text, className }: TextScrambleProps) {
  const [display, setDisplay] = useState(text);
  const prefersReducedMotion = useReducedMotion();
  const isLatin = /^[A-Za-z0-9\s·\-]+$/.test(text);

  const triggerScramble = () => {
    if (prefersReducedMotion || !isLatin) return;
    let frame = 0;
    const total = text.length;
    const interval = window.setInterval(() => {
      setDisplay(
        text
          .split('')
          .map((char, idx) => {
            if (char === ' ') return ' ';
            if (idx < frame) return text[idx];
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          })
          .join('')
      );
      frame += 0.6;
      if (frame >= total) {
        window.clearInterval(interval);
        setDisplay(text);
      }
    }, 24);
  };

  return (
    <span onMouseEnter={triggerScramble} className={className}>
      {display}
    </span>
  );
}
