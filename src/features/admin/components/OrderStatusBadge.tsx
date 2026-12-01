'use client';

import { useTranslations } from 'next-intl';
import type { OrderStatus } from '@/types';

const STATUS_STYLE: Record<OrderStatus, string> = {
  new: 'bg-[var(--accent-primary)]/20 text-[var(--accent-text)] border-[var(--accent-primary)]/50',
  confirmed: 'bg-sky-500/15 text-sky-400 border-sky-500/30',
  shipped: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
  delivered: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
  cancelled: 'bg-red-500/15 text-red-400 border-red-500/30',
};

export function OrderStatusBadge({ status }: { status: OrderStatus }) {
  const t = useTranslations('admin.orders.statuses');

  return (
    <span
      className={`inline-block rounded border px-2 py-0.5 text-[11px] font-semibold whitespace-nowrap ${STATUS_STYLE[status]}`}
    >
      {t(status)}
    </span>
  );
}
