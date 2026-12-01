'use client';

import { useEffect, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { branches } from '@/data/branches';
import { pickLocalized } from '@/lib/utils';
import type { Locale } from '@/types';

export function CapacityIndicator() {
  const locale = useLocale() as Locale;
  const t = useTranslations('plans');
  const [tickOffset, setTickOffset] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setTickOffset((prev) => (prev + 1) % 5);
    }, 6000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section className="space-y-5">
      <h2 className="font-display-heading text-3xl font-bold uppercase text-[var(--text-primary)]">
        {t('capacityTitle')}
      </h2>

      <div className="grid gap-5 md:grid-cols-3">
        {branches.map((branch, idx) => {
          const pct = Math.min(92, branch.capacityBase + ((tickOffset + idx) % 4) * 3);
          return (
            <div
              key={branch.id}
              className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-[var(--text-primary)]">
                  {pickLocalized(branch.name, locale)}
                </h3>
                <span className="font-mono text-sm font-bold tabular-nums text-[var(--accent-text)]">
                  {pct}%
                </span>
              </div>
              <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[var(--bg-surface-elevated)]">
                <div
                  style={{ width: `${pct}%` }}
                  className="h-full rounded-full bg-[var(--accent-primary)] transition-all duration-500"
                />
              </div>
              <p className="mt-3 text-xs text-[var(--text-muted)]">
                {pickLocalized(branch.bestTimeHint, locale)}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
