'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowUpRight } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import { gymClasses } from '@/data/classes';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { pickLocalized } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { GlowCard } from '@/components/ui/GlowCard';
import type { Locale } from '@/types';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function ClassesScroller() {
  const locale = useLocale() as Locale;
  const t = useTranslations('home');
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useGSAP(
    () => {
      const section = sectionRef.current;
      const track = trackRef.current;
      if (!section || !track || prefersReducedMotion) return;

      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px)', () => {
        const scrollDistance = track.scrollWidth - track.clientWidth;
        if (scrollDistance <= 0) return;

        const dirMultiplier = locale === 'ar' ? 1 : -1;
        gsap.to(track, {
          x: scrollDistance * dirMultiplier,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: () => `+=${Math.min(scrollDistance + 220, 1200)}`,
            pin: true,
            scrub: 0.7,
            invalidateOnRefresh: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [locale, prefersReducedMotion] }
  );

  return (
    <section
      id="classes-scroller"
      ref={sectionRef}
      className="overflow-hidden py-24 lg:flex lg:h-screen lg:items-center lg:py-0"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-6">
          <div className="min-w-0 flex-1 basis-[26rem]">
            <p className="text-xs font-semibold tracking-widest uppercase text-[var(--accent-text)]">
              {t('classesEyebrow')}
            </p>
            <h2
              className="font-display-heading mt-3 text-[clamp(2.1rem,5vw,4.5rem)] leading-[0.95] font-bold uppercase tracking-tight text-balance text-[var(--text-primary)]"
              data-heading
            >
              {t('classesTitle')}
            </h2>
          </div>

          <Link href="/plans#schedule">
            <Button variant="outline">
              <span>{t('classesCta')}</span>
              <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" />
            </Button>
          </Link>
        </div>

        <div
          ref={trackRef}
          className="no-scrollbar mt-10 flex gap-8 overflow-x-auto pb-6 lg:overflow-visible"
        >
          {gymClasses.map((cls, idx) => (
            <GlowCard
              key={cls.id}
              className="flex min-h-[24rem] w-[19rem] shrink-0 flex-col justify-between p-8 sm:w-[26rem] sm:p-10"
            >
              <span className="outline-num font-display-heading pointer-events-none absolute -end-2 -top-6 text-[11rem] leading-none font-extrabold select-none">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <div className="relative">
                <span className="inline-block rounded-full border border-[var(--accent-primary)] px-3 py-1 text-xs font-semibold uppercase text-[var(--accent-text)]">
                  {cls.discipline}
                </span>
                <h3 className="font-display-heading mt-16 text-3xl font-bold leading-tight text-[var(--text-primary)] sm:text-4xl">
                  {pickLocalized(cls.title, locale)}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
                  {pickLocalized(cls.description, locale)}
                </p>
              </div>
              <div className="relative mt-8 flex items-center gap-3 border-t border-[var(--border-hairline)] pt-5 text-sm font-medium text-[var(--text-muted)] tabular-nums">
                <span>{cls.durationMinutes} min</span>
                <span aria-hidden="true">·</span>
                <span>{cls.caloriesEstimate} kcal</span>
                <span aria-hidden="true">·</span>
                <span className="uppercase text-[var(--accent-text)]">{cls.intensity}</span>
              </div>
            </GlowCard>
          ))}
        </div>
      </div>
    </section>
  );
}
