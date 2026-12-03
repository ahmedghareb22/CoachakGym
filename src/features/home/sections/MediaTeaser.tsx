'use client';

import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import { SITE_IMAGES } from '@/data/assets';
import { Reveal } from '@/components/motion/Reveal';
import { Button } from '@/components/ui/Button';
import type { Locale } from '@/types';

export function MediaTeaser() {
  const locale = useLocale() as Locale;
  const t = useTranslations('home');

  return (
    <section className="py-20 sm:py-28 lg:py-40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-6">
          <Reveal className="min-w-0 flex-1 basis-full sm:basis-[26rem]">
            <p className="text-xs font-semibold tracking-widest uppercase text-[var(--accent-text)]">
              {t('mediaEyebrow')}
            </p>
            <h2
              data-heading
              className="font-display-heading mt-3 text-[clamp(2.1rem,5vw,4.5rem)] leading-[0.95] font-bold uppercase tracking-tight text-balance text-[var(--text-primary)]"
            >
              {t('mediaTitle')}
            </h2>
          </Reveal>

          <Link href="/media">
            <Button variant="outline">
              <span>{t('mediaCta')}</span>
              <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" />
            </Button>
          </Link>
        </div>

        <div className="mt-10 sm:mt-14 grid gap-6 md:grid-cols-12 md:gap-8">
          <Link
            href="/media"
            data-reveal-card
            className="group relative aspect-[16/10] overflow-hidden rounded-[2rem] border border-[var(--border-hairline)] md:col-span-7"
          >
            <Image
              src={SITE_IMAGES.strength}
              alt={
                locale === 'ar'
                  ? 'صالة القوة ومضمار السرعة في نادي كوتشاك'
                  : 'Coachak Olympic strength floor and turf sprint track'
              }
              fill
              sizes="(max-width: 768px) 100vw, 58vw"
              referrerPolicy="no-referrer"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
            <div className="absolute inset-x-5 bottom-5 sm:inset-x-8 sm:bottom-8 text-white">
              <p className="text-xs font-medium text-[#C6FF3D]">01 · STRENGTH FLOOR</p>
              <p className="mt-1 font-display-heading text-xl sm:text-2xl font-bold">
                {locale === 'ar'
                  ? 'منصات الرفع ومضمار السرعة'
                  : '40m Sprint Lane & Calibrated Bays'}
              </p>
            </div>
          </Link>

          <Link
            href="/media"
            data-reveal-card
            className="group relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-[var(--border-hairline)] md:aspect-auto md:col-span-5"
          >
            <Image
              src={SITE_IMAGES.recovery}
              alt={
                locale === 'ar'
                  ? 'جناح الاستشفاء البارد والساونا في كوتشاك'
                  : 'Coachak basalt cold plunge pools and cedar infrared sauna'
              }
              fill
              sizes="(max-width: 768px) 100vw, 42vw"
              referrerPolicy="no-referrer"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
            <div className="absolute inset-x-5 bottom-5 sm:inset-x-8 sm:bottom-8 text-white">
              <p className="text-xs font-medium text-[#C6FF3D]">02 · RECOVERY SUITE</p>
              <p className="mt-1 font-display-heading text-xl sm:text-2xl font-bold">
                {locale === 'ar' ? 'حمامات البازلت الباردة والساونا' : '4°C Plunge & Cedar Sauna'}
              </p>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
