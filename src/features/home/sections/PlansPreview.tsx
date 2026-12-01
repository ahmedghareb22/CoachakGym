'use client';

import { Check } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import { planTiers } from '@/data/plans';
import { formatCurrency } from '@/lib/formatters';
import { pickLocalized } from '@/lib/utils';
import { Reveal } from '@/components/motion/Reveal';
import { Button } from '@/components/ui/Button';
import type { Locale } from '@/types';

export function PlansPreview() {
  const locale = useLocale() as Locale;
  const t = useTranslations('home');
  const tPlans = useTranslations('plans');

  const previewTiers = planTiers.filter((p) => p.code !== 'day-pass');

  return (
    <section
      id="plans-preview"
      className="border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <Reveal>
            <p className="text-xs font-semibold tracking-widest uppercase text-[var(--accent-text)]">
              {t('plansEyebrow')}
            </p>
            <h2 className="font-display-heading mt-3 text-4xl font-bold uppercase tracking-tight text-[var(--text-primary)] sm:text-5xl">
              {t('plansTitle')}
            </h2>
          </Reveal>
          <Link href="/plans">
            <Button variant="outline">{t('plansCta')}</Button>
          </Link>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {previewTiers.map((tier) => (
            <div
              key={tier.id}
              className={`flex flex-col justify-between rounded-xl border p-7 ${
                tier.recommended
                  ? 'border-[var(--accent-primary)] bg-[var(--bg-surface-elevated)]'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display-heading text-2xl font-bold uppercase text-[var(--text-primary)]">
                    {pickLocalized(tier.name, locale)}
                  </h3>
                  {tier.recommended && (
                    <span className="text-xs font-bold tracking-wider uppercase text-[var(--accent-text)]">
                      {tPlans('recommended')}
                    </span>
                  )}
                </div>
                <p className="mt-2 text-sm text-[var(--text-secondary)]">
                  {pickLocalized(tier.tagline, locale)}
                </p>

                <div className="mt-6 flex items-baseline gap-1.5">
                  <span className="font-display-heading text-4xl font-extrabold tabular-nums text-[var(--text-primary)]">
                    {formatCurrency(tier.monthlyPrice, locale)}
                  </span>
                  <span className="text-xs text-[var(--text-muted)]">{tPlans('perMonth')}</span>
                </div>

                <ul className="mt-6 space-y-3 border-t border-[var(--border-hairline)] pt-6">
                  {tier.features.map((feat) => (
                    <li
                      key={feat.en}
                      className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-text)]" />
                      <span>{pickLocalized(feat, locale)}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link href="/plans#join" className="mt-8 block">
                <Button
                  className="w-full"
                  variant={tier.recommended ? 'primary' : 'outline'}
                >
                  {tPlans('selectPlan')}
                </Button>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
