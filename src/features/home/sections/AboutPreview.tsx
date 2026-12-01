'use client';

import { useTranslations } from 'next-intl';
import { Reveal } from '@/components/motion/Reveal';
import { Counter } from '@/components/motion/Counter';
import { Card } from '@/components/ui/Card';

export function AboutPreview() {
  const t = useTranslations('home');

  return (
    <section id="about-preview" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5" />
          <div className="lg:col-span-7">
            <Reveal>
              <p className="text-xs font-semibold tracking-widest uppercase text-[var(--accent-text)]">
                {t('aboutEyebrow')}
              </p>
              <h2 className="font-display-heading mt-3 text-4xl font-bold uppercase tracking-tight text-[var(--text-primary)] sm:text-5xl">
                {t('aboutTitle')}
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]">
                {t('aboutCopy')}
              </p>
            </Reveal>

            <div className="mt-10 grid gap-5 sm:grid-cols-3">
              <Card className="p-5">
                <Counter
                  target={18500}
                  ringProgress={88}
                  className="font-display-heading text-3xl font-bold text-[var(--text-primary)]"
                />
                <p className="mt-2 text-xs font-medium text-[var(--text-muted)]">
                  {t('aboutStat1Label')}
                </p>
              </Card>
              <Card className="p-5">
                <Counter
                  target={14}
                  ringProgress={72}
                  className="font-display-heading text-3xl font-bold text-[var(--text-primary)]"
                />
                <p className="mt-2 text-xs font-medium text-[var(--text-muted)]">
                  {t('aboutStat2Label')}
                </p>
              </Card>
              <Card className="p-5">
                <Counter
                  target={96}
                  suffix="%"
                  ringProgress={96}
                  className="font-display-heading text-3xl font-bold text-[var(--text-primary)]"
                />
                <p className="mt-2 text-xs font-medium text-[var(--text-muted)]">
                  {t('aboutStat3Label')}
                </p>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
