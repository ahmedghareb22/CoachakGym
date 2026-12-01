'use client';

import { useLocale, useTranslations } from 'next-intl';
import { testimonials } from '@/data/testimonials';
import { pickLocalized } from '@/lib/utils';
import { Reveal } from '@/components/motion/Reveal';
import type { Locale } from '@/types';

export function Testimonials() {
  const locale = useLocale() as Locale;
  const t = useTranslations('home');

  return (
    <section className="border-y border-[var(--border-hairline)] bg-[var(--bg-surface)] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="text-xs font-semibold tracking-widest uppercase text-[var(--accent-text)]">
            {t('testimonialsEyebrow')}
          </p>
          <h2 className="font-display-heading mt-3 text-4xl font-bold uppercase tracking-tight text-[var(--text-primary)] sm:text-5xl">
            {t('testimonialsTitle')}
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {testimonials.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-7"
            >
              <div>
                <p className="font-mono text-sm font-bold text-[var(--accent-text)]">
                  {pickLocalized(item.metricOutcome, locale)}
                </p>
                <blockquote className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                  &ldquo;{pickLocalized(item.quote, locale)}&rdquo;
                </blockquote>
              </div>

              <div className="mt-6 border-t border-[var(--border-hairline)] pt-4">
                <p className="text-sm font-bold text-[var(--text-primary)]">
                  {pickLocalized(item.memberName, locale)}
                </p>
                <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                  {pickLocalized(item.memberRole, locale)} · {pickLocalized(item.branchName, locale)}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
