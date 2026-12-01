import { cn } from '@/lib/utils';

interface BadgeProps {
  children: React.ReactNode;
  accent?: boolean;
  className?: string;
}

/**
 * Quiet typographic marker used strictly where an explicit label is required (no pill clutter).
 */
export function Badge({ children, accent = false, className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-block text-xs font-semibold tracking-wider uppercase whitespace-nowrap',
        accent ? 'text-[var(--accent-text)]' : 'text-[var(--text-muted)]',
        className
      )}
    >
      {children}
    </span>
  );
}
