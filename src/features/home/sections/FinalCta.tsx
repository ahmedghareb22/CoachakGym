'use client';

import { ArrowUpRight } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import { Button } from '@/components/ui/Button';
import { MagneticButton } from '@/components/ui/MagneticButton';

export function FinalCta() {
  const t = useTranslations('home');

  return (
    <section
      id="final-cta"
      className="relative overflow-hidden border-t border-[var(--border-hairline)] py-24 sm:py-32"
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
            <p className="text-xs font-semibold tracking-widest uppercase text-[var(--accent-text)]">
              {t('finalEyebrow')}
            </p>
            <h2 className="font-display-heading mt-3 text-4xl leading-[0.95] font-extrabold uppercase tracking-tight text-[var(--text-primary)] sm:text-6xl">
              {t('finalTitle')}
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--text-secondary)]">
              {t('finalCopy')}
            </p>
            <div className="mt-8">
              <MagneticButton>
                <Link href="/shop">
                  <Button size="lg">
                    <span>{t('finalCta')}</span>
                    <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" />
                  </Button>
                </Link>
              </MagneticButton>
            </div>
          </div>
          <div className="hidden lg:col-span-5 lg:block" />
        </div>
      </div>
    </section>
  );
}
