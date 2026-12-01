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
            start: 'top 15%',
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
    <section id="classes-scroller" ref={sectionRef} className="overflow-hidden py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-widest uppercase text-[var(--accent-text)]">
              {t('classesEyebrow')}
            </p>
            <h2 className="font-display-heading mt-3 text-4xl font-bold uppercase tracking-tight text-[var(--text-primary)] sm:text-5xl">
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
          className="mt-10 flex gap-6 overflow-x-auto pb-4 lg:overflow-visible"
        >
          {gymClasses.map((cls, idx) => (
            <article
              key={cls.id}
              className="flex w-80 shrink-0 flex-col justify-between rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 sm:w-96"
            >
              <div>
                <div className="flex items-center justify-between text-xs font-semibold text-[var(--text-muted)]">
                  <span className="uppercase">{cls.discipline}</span>
                  <span className="font-mono tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="mt-4 text-xl font-bold text-[var(--text-primary)]">
                  {pickLocalized(cls.title, locale)}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {pickLocalized(cls.description, locale)}
                </p>
              </div>

              <div className="mt-6 flex items-center gap-3 border-t border-[var(--border-hairline)] pt-4 text-xs font-medium text-[var(--text-muted)] tabular-nums">
                <span>{cls.durationMinutes} min</span>
                <span aria-hidden="true">·</span>
                <span>{cls.caloriesEstimate} kcal</span>
                <span aria-hidden="true">·</span>
                <span className="uppercase text-[var(--accent-text)]">{cls.intensity}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
