'use client';

import { useLocale, useTranslations } from 'next-intl';
import { formatCurrency } from '@/lib/formatters';
import type { OverviewStats } from '@/features/orders/queries';
import type { Locale } from '@/types';

interface OverviewStatsProps {
  stats: OverviewStats;
}

export function OverviewStatsGrid({ stats }: OverviewStatsProps) {
  const t = useTranslations('admin.overview');
  const locale = useLocale() as Locale;

  const cards = [
    { label: t('totalOrders'), value: String(stats.totalOrders) },
    { label: t('newToday'), value: String(stats.newOrdersToday), highlight: stats.newOrdersToday > 0 },
    { label: t('totalRevenue'), value: formatCurrency(stats.totalRevenue, locale) },
    { label: t('totalProducts'), value: String(stats.totalProducts) },
    { label: t('lowStock'), value: String(stats.lowStockCount), warn: stats.lowStockCount > 0 },
  ];

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
      {cards.map((card) => (
        <div
          key={card.label}
          className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 sm:p-5"
        >
          <p className="text-xs font-medium text-[var(--text-muted)]">{card.label}</p>
          <p
            className={`mt-2 font-mono text-2xl font-bold tabular-nums ${
              card.warn
                ? 'text-amber-500'
                : card.highlight
                  ? 'text-[var(--accent-text)]'
                  : 'text-[var(--text-primary)]'
            }`}
          >
            {card.value}
          </p>
        </div>
      ))}
    </div>
  );
}
