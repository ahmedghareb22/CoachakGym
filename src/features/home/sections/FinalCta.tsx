'use client';

import { ArrowUpRight } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import { Reveal } from '@/components/motion/Reveal';
import { Button } from '@/components/ui/Button';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { DockedDumbbell } from './DockedDumbbell';

export function FinalCta() {
  const t = useTranslations('home');

  return (
    <section
      id="final-cta"
      className="relative overflow-hidden border-t border-[var(--border-hairline)] py-16 sm:py-28 lg:py-44"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 end-0 w-1/2 opacity-30"
        style={{
          background: 'radial-gradient(circle at 70% 50%, var(--accent-glow), transparent 65%)',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="text-xs font-semibold tracking-widest uppercase text-[var(--accent-text)]">
                {t('finalEyebrow')}
              </p>
              <h2
                data-heading
                className="font-display-heading mt-3 text-[clamp(2.3rem,6vw,5.5rem)] leading-[0.95] font-extrabold uppercase tracking-tight text-balance text-[var(--text-primary)]"
              >
                {t('finalTitle')}
              </h2>
              <p className="mt-5 max-w-xl text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                {t('finalCopy')}
              </p>
            </Reveal>
            <Reveal delay={0.1} className="mt-7 sm:mt-8">
              <MagneticButton>
                <Link href="/shop">
                  <Button size="lg">
                    <span>{t('finalCta')}</span>
                    <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" />
                  </Button>
                </Link>
              </MagneticButton>
            </Reveal>
          </div>
          <div
            data-dumbbell-anchor
            data-dumbbell-land
            className="flex min-h-[14rem] items-center justify-center sm:min-h-[18rem] lg:col-span-5 lg:min-h-[60vh]"
          >
            <div className="dock-img relative mx-auto w-full max-w-[26rem] sm:max-w-[34rem]">
              <div
                aria-hidden="true"
                className="absolute inset-x-6 -bottom-6 h-10 rounded-[50%] bg-[var(--accent-glow)] opacity-60 blur-2xl"
              />
              <DockedDumbbell />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
