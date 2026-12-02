import * as React from 'react';
import { cn } from '@/lib/utils';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  elevated?: boolean;
}

export function Card({ className, elevated = false, ...props }: CardProps) {
  return (
    <div
      className={cn(
        'rounded-[2rem] border border-[var(--border-hairline)] shadow-2xl shadow-black/10 transition-colors duration-200',
        elevated ? 'bg-[var(--bg-surface-elevated)]' : 'bg-[var(--bg-surface)]',
        className
      )}
      {...props}
    />
  );
}
