'use client';

import { GlowCard } from '@/components/ui/GlowCard';
import { useLocale, useTranslations } from 'next-intl';
import { testimonials } from '@/data/testimonials';
import { pickLocalized } from '@/lib/utils';
import { Reveal } from '@/components/motion/Reveal';
import type { Locale } from '@/types';

export function Testimonials() {
  const locale = useLocale() as Locale;
  const t = useTranslations('home');

  return (
    <section className="border-y border-[var(--border-hairline)] py-20 sm:py-28 lg:py-40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="text-xs font-semibold tracking-widest uppercase text-[var(--accent-text)]">
            {t('testimonialsEyebrow')}
          </p>
          <h2
            data-heading
            className="font-display-heading mt-3 text-[clamp(2.1rem,5vw,4.5rem)] leading-[0.95] font-bold uppercase tracking-tight text-balance text-[var(--text-primary)]"
          >
            {t('testimonialsTitle')}
          </h2>
        </Reveal>

        <div className="mt-10 sm:mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {testimonials.map((item) => (
            <GlowCard
              key={item.id}
              data-reveal-card
              className="flex lg:min-h-[22rem] flex-col justify-between p-6 sm:p-8 lg:p-10"
            >
              <div>
                <p className="font-display-heading text-3xl font-bold text-[var(--accent-text)]">
                  {pickLocalized(item.metricOutcome, locale)}
                </p>
                <blockquote className="mt-5 text-base leading-relaxed text-[var(--text-secondary)]">
                  &ldquo;{pickLocalized(item.quote, locale)}&rdquo;
                </blockquote>
              </div>

              <div className="mt-8 border-t border-[var(--border-hairline)] pt-5">
                <p className="text-base font-bold text-[var(--text-primary)]">
                  {pickLocalized(item.memberName, locale)}
                </p>
                <p className="mt-1 text-sm text-[var(--text-muted)]">
                  {pickLocalized(item.memberRole, locale)} ·{' '}
                  {pickLocalized(item.branchName, locale)}
                </p>
              </div>
            </GlowCard>
          ))}
        </div>
      </div>
    </section>
  );
}
