'use client';

import { GlowCard } from '@/components/ui/GlowCard';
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
      className="border-t border-[var(--border-hairline)] py-20 sm:py-28 lg:py-40"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <Reveal>
            <p className="text-xs font-semibold tracking-widest uppercase text-[var(--accent-text)]">
              {t('plansEyebrow')}
            </p>
            <h2
              data-heading
              className="font-display-heading mt-3 text-[clamp(2.1rem,5vw,4.5rem)] leading-[0.95] font-bold uppercase tracking-tight text-balance text-[var(--text-primary)]"
            >
              {t('plansTitle')}
            </h2>
          </Reveal>
          <Link href="/plans">
            <Button variant="outline">{t('plansCta')}</Button>
          </Link>
        </div>

        <div className="mt-10 sm:mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {previewTiers.map((tier) => (
            <GlowCard
              key={tier.id}
              data-reveal-card
              className={`flex lg:min-h-[30rem] flex-col justify-between p-6 sm:p-8 lg:p-10 ${
                tier.recommended ? 'border-[var(--accent-primary)]' : ''
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display-heading text-3xl font-bold uppercase text-[var(--text-primary)]">
                    {pickLocalized(tier.name, locale)}
                  </h3>
                  {tier.recommended && (
                    <span className="text-xs font-bold tracking-wider uppercase text-[var(--accent-text)]">
                      {tPlans('recommended')}
                    </span>
                  )}
                </div>
                <p className="mt-3 text-base text-[var(--text-secondary)]">
                  {pickLocalized(tier.tagline, locale)}
                </p>

                <div className="mt-8 flex items-baseline gap-1.5">
                  <span className="font-display-heading text-4xl font-extrabold tabular-nums text-[var(--text-primary)]">
                    {formatCurrency(tier.monthlyPrice, locale)}
                  </span>
                  <span className="text-xs text-[var(--text-muted)]">{tPlans('perMonth')}</span>
                </div>

                <ul className="mt-6 space-y-3 border-t border-[var(--border-hairline)] pt-6">
                  {tier.features.map((feat) => (
                    <li
                      key={feat.en}
                      className="flex items-start gap-2.5 text-base text-[var(--text-secondary)]"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-text)]" />
                      <span>{pickLocalized(feat, locale)}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link href="/plans#join" className="mt-8 block">
                <Button className="w-full" variant={tier.recommended ? 'primary' : 'outline'}>
                  {tPlans('selectPlan')}
                </Button>
              </Link>
            </GlowCard>
          ))}
        </div>
      </div>
    </section>
  );
}
