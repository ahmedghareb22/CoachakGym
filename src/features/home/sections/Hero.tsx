'use client';

import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import { SITE_IMAGES } from '@/data/assets';
import { Button } from '@/components/ui/Button';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { SplitText } from '@/components/motion/SplitText';
import type { Locale } from '@/types';

export function Hero() {
  const t = useTranslations('hero');
  const locale = useLocale() as Locale;

  const stats = [
    { value: t('stat1Value'), label: t('stat1Label') },
    { value: t('stat2Value'), label: t('stat2Label') },
    { value: t('stat3Value'), label: t('stat3Label') },
    { value: t('stat4Value'), label: t('stat4Label') },
  ];

  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b border-[var(--border-hairline)] pt-12 pb-16 sm:pt-20 sm:pb-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-stretch gap-10 lg:grid-cols-12">
          <div className="flex flex-col justify-between gap-8 lg:col-span-7">
            <div>
              <p className="text-xs font-semibold tracking-widest uppercase text-[var(--accent-text)]">
                {t('eyebrow')}
              </p>

              <SplitText
                as="h1"
                text={t('headline')}
                className="font-display-heading mt-4 text-5xl leading-[0.95] font-extrabold tracking-tight uppercase text-[var(--text-primary)] sm:text-7xl lg:text-[5.25rem]"
              />

              <p className="mt-6 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
                {t('subheadline')}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <MagneticButton>
                <Link href="/plans">
                  <Button size="lg">
                    <span>{t('primaryCta')}</span>
                    <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" />
                  </Button>
                </Link>
              </MagneticButton>
              <Link href="/shop">
                <Button variant="outline" size="lg">
                  {t('secondaryCta')}
                </Button>
              </Link>
            </div>
          </div>

          <div className="relative min-h-[300px] overflow-hidden rounded-xl border border-[var(--border-hairline)] lg:col-span-5 lg:min-h-[460px]">
            <Image
              src={SITE_IMAGES.hero}
              alt={
                locale === 'ar'
                  ? 'صالة تدريب كوتشاك الرئيسية بمنصات رفع الأثقال الأولمبية'
                  : 'Coachak flagship athletic club interior with calibrated Olympic lifting racks'
              }
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 42vw"
              referrerPolicy="no-referrer"
              className="object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
          </div>
        </div>

        {/* Full-width 4-column KPI strip below hero split */}
        <div className="mt-12 grid grid-cols-2 gap-6 border-t border-[var(--border-hairline)] pt-8 md:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label}>
              <p className="font-display-heading text-3xl font-bold tabular-nums text-[var(--text-primary)] sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1 text-xs font-medium text-[var(--text-muted)]">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
