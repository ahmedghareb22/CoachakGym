'use client';

import { useTranslations } from 'next-intl';
import { Reveal } from '@/components/motion/Reveal';
import { Counter } from '@/components/motion/Counter';
import { GlowCard } from '@/components/ui/GlowCard';

export function AboutPreview() {
  const t = useTranslations('home');

  return (
    <section id="about-preview" className="py-20 sm:py-32 lg:py-44">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div
            data-dumbbell-anchor
            aria-hidden="true"
            className="hidden min-h-[60vh] lg:col-span-5 lg:block"
          />
          <div className="lg:col-span-7">
            <Reveal>
              <p className="text-xs font-semibold tracking-widest uppercase text-[var(--accent-text)]">
                {t('aboutEyebrow')}
              </p>
              <h2
                data-heading
                className="font-display-heading mt-3 text-[clamp(2.1rem,5vw,4.5rem)] leading-[0.95] font-bold uppercase tracking-tight text-balance text-[var(--text-primary)]"
              >
                {t('aboutTitle')}
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]">
                {t('aboutCopy')}
              </p>
            </Reveal>

            <div className="mt-10 grid gap-4 sm:grid-cols-3 sm:gap-5">
              <GlowCard className="p-6 lg:p-8">
                <Counter
                  target={18500}
                  ringProgress={88}
                  className="font-display-heading text-4xl font-bold text-[var(--text-primary)] lg:text-5xl"
                />
                <p className="mt-3 text-sm font-medium text-[var(--text-muted)]">
                  {t('aboutStat1Label')}
                </p>
              </GlowCard>
              <GlowCard className="p-6 lg:p-8">
                <Counter
                  target={14}
                  ringProgress={72}
                  className="font-display-heading text-4xl font-bold text-[var(--text-primary)] lg:text-5xl"
                />
                <p className="mt-3 text-sm font-medium text-[var(--text-muted)]">
                  {t('aboutStat2Label')}
                </p>
              </GlowCard>
              <GlowCard className="p-6 lg:p-8">
                <Counter
                  target={96}
                  suffix="%"
                  ringProgress={96}
                  className="font-display-heading text-4xl font-bold text-[var(--text-primary)] lg:text-5xl"
                />
                <p className="mt-3 text-sm font-medium text-[var(--text-muted)]">
                  {t('aboutStat3Label')}
                </p>
              </GlowCard>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
