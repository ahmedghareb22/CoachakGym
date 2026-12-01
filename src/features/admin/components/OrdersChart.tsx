'use client';

import { useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { formatCurrency } from '@/lib/formatters';
import type { DailyOrderPoint } from '@/features/orders/queries';
import type { Locale } from '@/types';

interface OrdersChartProps {
  data: DailyOrderPoint[];
}

export function OrdersChart({ data }: OrdersChartProps) {
  const t = useTranslations('admin.overview');
  const locale = useLocale() as Locale;
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const maxOrders = Math.max(1, ...data.map((d) => d.orders));
  const hovered = hoveredIdx !== null ? data[hoveredIdx] : null;

  return (
    <section className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-base font-bold text-[var(--text-primary)]">{t('chartTitle')}</h2>
        {hovered ? (
          <p className="font-mono text-xs font-semibold tabular-nums text-[var(--accent-text)]">
            {hovered.date} · {hovered.orders} {t('chartOrders')} ·{' '}
            {formatCurrency(hovered.revenue, locale)}
          </p>
        ) : (
          <p className="font-mono text-xs tabular-nums text-[var(--text-muted)]">14D</p>
        )}
      </div>

      <div className="mt-6 flex h-44 items-end gap-1.5 sm:gap-2.5" role="img" aria-label={t('chartTitle')}>
        {data.map((point, idx) => {
          const pct = Math.max(6, Math.round((point.orders / maxOrders) * 100));
          const isActive = hoveredIdx === idx;
          return (
            <button
              key={point.date}
              type="button"
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              onFocus={() => setHoveredIdx(idx)}
              onBlur={() => setHoveredIdx(null)}
              aria-label={`${point.date}: ${point.orders}`}
              className="group flex h-full flex-1 flex-col items-center justify-end gap-2 focus:outline-none cursor-pointer"
            >
              <div className="flex w-full flex-1 items-end">
                <div
                  style={{ height: `${point.orders === 0 ? 4 : pct}%` }}
                  className={`w-full rounded-t-sm transition-colors ${
                    point.orders === 0
                      ? 'bg-[var(--border-hairline)]'
                      : isActive
                        ? 'bg-[var(--accent-primary)]'
                        : 'bg-[var(--accent-primary)]/75 group-hover:bg-[var(--accent-primary)]'
                  }`}
                />
              </div>
              <span className="font-mono text-[10px] tabular-nums text-[var(--text-muted)] hidden sm:inline">
                {point.label}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
