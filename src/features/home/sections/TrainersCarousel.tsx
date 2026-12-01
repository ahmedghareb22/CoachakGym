'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { SITE_IMAGES } from '@/data/assets';
import { trainers } from '@/data/trainers';
import { pickLocalized } from '@/lib/utils';
import type { Locale } from '@/types';

export function TrainersCarousel() {
  const locale = useLocale() as Locale;
  const t = useTranslations('home');
  const railRef = useRef<HTMLDivElement>(null);

  const scrollByAmount = (direction: 'prev' | 'next') => {
    const rail = railRef.current;
    if (!rail) return;
    const step = 360;
    const isRtl = locale === 'ar';
    const delta = direction === 'next' ? step : -step;
    rail.scrollBy({
      left: isRtl ? -delta : delta,
      behavior: 'smooth',
    });
  };

  return (
    <section id="trainers-carousel" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-widest uppercase text-[var(--accent-text)]">
              {t('trainersEyebrow')}
            </p>
            <h2 className="font-display-heading mt-3 text-4xl font-bold uppercase tracking-tight text-[var(--text-primary)] sm:text-5xl">
              {t('trainersTitle')}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollByAmount('prev')}
              aria-label="Previous coaches"
              className="flex h-10 w-10 items-center justify-center rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-surface-elevated)] cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5 rtl:rotate-180" />
            </button>
            <button
              type="button"
              onClick={() => scrollByAmount('next')}
              aria-label="Next coaches"
              className="flex h-10 w-10 items-center justify-center rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-surface-elevated)] cursor-pointer"
            >
              <ChevronRight className="h-5 w-5 rtl:rotate-180" />
            </button>
          </div>
        </div>

        <div
          ref={railRef}
          className="mt-10 flex gap-6 overflow-x-auto pb-4 scroll-smooth"
        >
          {trainers.map((trainer) => (
            <article
              key={trainer.id}
              className="w-80 shrink-0 overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#141418]">
                {trainer.usePortraitPhoto ? (
                  <Image
                    src={SITE_IMAGES[trainer.photoKey ?? 'trainer']}
                    alt={pickLocalized(trainer.name, locale)}
                    fill
                    sizes="320px"
                    referrerPolicy="no-referrer"
                    className="object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col justify-between p-6">
                    <span className="font-mono text-xs text-[#A1A1AA]">
                      {trainer.experienceYears}Y EXPERIENCE
                    </span>
                    <span
                      className="font-display-heading text-7xl font-extrabold tracking-tighter"
                      style={{ color: trainer.accentHue }}
                    >
                      {trainer.initials}
                    </span>
                    <div className="text-xs font-medium text-[#D4D4D8]">
                      {trainer.certifications.join(' · ')}
                    </div>
                  </div>
                )}
              </div>

              <div className="p-6">
                <p className="text-xs font-medium text-[var(--accent-text)]">
                  {pickLocalized(trainer.role, locale)}
                </p>
                <h3 className="mt-1 text-xl font-bold text-[var(--text-primary)]">
                  {pickLocalized(trainer.name, locale)}
                </h3>
                <p className="mt-2 text-xs text-[var(--text-muted)]">
                  {pickLocalized(trainer.specialty, locale)} · {trainer.certifications.join(' / ')}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {pickLocalized(trainer.bio, locale)}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
