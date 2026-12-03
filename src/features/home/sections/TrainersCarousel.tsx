'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { SITE_IMAGES } from '@/data/assets';
import { trainers } from '@/data/trainers';
import { Reveal } from '@/components/motion/Reveal';
import { GlowCard } from '@/components/ui/GlowCard';
import { pickLocalized } from '@/lib/utils';
import type { Locale } from '@/types';

export function TrainersCarousel() {
  const locale = useLocale() as Locale;
  const t = useTranslations('home');
  const railRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const isRtl = locale === 'ar';

  const handleScroll = () => {
    const rail = railRef.current;
    if (!rail) return;
    const max = rail.scrollWidth - rail.clientWidth;
    setProgress(max > 0 ? Math.min(1, Math.abs(rail.scrollLeft) / max) : 0);
  };

  const animateTo = (target: number) => {
    const rail = railRef.current;
    if (!rail) return;
    const from = rail.scrollLeft;
    const start = performance.now();
    const duration = 650;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      rail.scrollLeft = from + (target - from) * (1 - Math.pow(1 - t, 4));
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  const scrollByAmount = (direction: 'prev' | 'next') => {
    const rail = railRef.current;
    if (!rail) return;
    const card = rail.firstElementChild as HTMLElement | null;
    const step = (card?.offsetWidth ?? 416) + 32;
    const sign = (direction === 'next' ? 1 : -1) * (isRtl ? -1 : 1);
    animateTo(rail.scrollLeft + sign * step);
  };

  const drag = useRef({ active: false, startX: 0, startLeft: 0 });

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse') return;
    const rail = railRef.current;
    if (!rail) return;
    drag.current = { active: true, startX: event.clientX, startLeft: rail.scrollLeft };
  };

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const rail = railRef.current;
    if (!drag.current.active || !rail) return;
    rail.scrollLeft = drag.current.startLeft - (event.clientX - drag.current.startX);
  };

  const endDrag = () => {
    drag.current.active = false;
  };

  const arrowClass =
    'flex h-11 w-11 sm:h-14 sm:w-14 cursor-pointer items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:bg-[var(--accent-primary)] hover:text-black';

  return (
    <section id="trainers-carousel" className="overflow-hidden py-20 sm:py-32 lg:py-40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="text-xs font-semibold tracking-widest uppercase text-[var(--accent-text)]">
            {t('trainersEyebrow')}
          </p>
          <h2
            data-heading
            className="font-display-heading mt-3 text-[clamp(2.1rem,5vw,4.5rem)] leading-[0.95] font-bold uppercase tracking-tight text-balance text-[var(--text-primary)]"
          >
            {t('trainersTitle')}
          </h2>
        </Reveal>

        <div
          ref={railRef}
          onScroll={handleScroll}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerLeave={endDrag}
          className="no-scrollbar -mx-4 mt-10 sm:mt-12 flex cursor-grab snap-x snap-mandatory gap-5 overflow-x-auto active:cursor-grabbing px-4 pb-6 sm:-mx-6 sm:gap-7 sm:px-6 lg:snap-none lg:gap-8"
        >
          {trainers.map((trainer) => (
            <GlowCard
              key={trainer.id}
              data-reveal-card
              className="w-[17.5rem] shrink-0 snap-start select-none sm:w-[22rem] lg:w-[26rem]"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#141418]">
                {trainer.usePortraitPhoto ? (
                  <Image
                    src={SITE_IMAGES[trainer.photoKey ?? 'trainer']}
                    alt={pickLocalized(trainer.name, locale)}
                    fill
                    sizes="(min-width: 1024px) 416px, (min-width: 640px) 352px, 280px"
                    referrerPolicy="no-referrer"
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col justify-between p-6 sm:p-8">
                    <span className="font-mono text-xs text-[#A1A1AA]">
                      {trainer.experienceYears}Y EXPERIENCE
                    </span>
                    <span
                      className="font-display-heading text-8xl sm:text-9xl font-extrabold tracking-tighter"
                      style={{ color: trainer.accentHue }}
                    >
                      {trainer.initials}
                    </span>
                    <div className="text-xs font-medium text-[#D4D4D8]">
                      {trainer.certifications.join(' · ')}
                    </div>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 text-white">
                  <p className="text-xs font-semibold uppercase text-[var(--accent-primary)]">
                    {pickLocalized(trainer.role, locale)}
                  </p>
                  <h3 className="font-display-heading mt-1 text-2xl sm:text-3xl font-bold">
                    {pickLocalized(trainer.name, locale)}
                  </h3>
                </div>
              </div>
              <div className="p-6 sm:p-8">
                <p className="text-xs font-medium text-[var(--text-muted)]">
                  {pickLocalized(trainer.specialty, locale)} · {trainer.certifications.join(' / ')}
                </p>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                  {pickLocalized(trainer.bio, locale)}
                </p>
              </div>
            </GlowCard>
          ))}
        </div>

        <div className="relative z-10 mt-6 flex items-center gap-6">
          <div
            className="h-[3px] flex-1 overflow-hidden rounded-full bg-[var(--border-hairline)]"
            aria-hidden="true"
          >
            <div
              className="h-full origin-left rounded-full bg-[var(--accent-primary)] transition-[width] duration-300 rtl:origin-right"
              style={{ width: `${Math.max(0.12, progress) * 100}%` }}
            />
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => scrollByAmount('prev')}
              aria-label="Previous coaches"
              className={arrowClass}
            >
              <ArrowLeft className="h-5 w-5 rtl:-scale-x-100" />
            </button>
            <button
              type="button"
              onClick={() => scrollByAmount('next')}
              aria-label="Next coaches"
              className={arrowClass}
            >
              <ArrowRight className="h-5 w-5 rtl:-scale-x-100" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
