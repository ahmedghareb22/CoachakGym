'use client';

import { useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowUpRight } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import { SITE_IMAGES } from '@/data/assets';
import { Button } from '@/components/ui/Button';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { SplitText } from '@/components/motion/SplitText';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import type { Locale } from '@/types';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function Hero() {
  const t = useTranslations('hero');
  const locale = useLocale() as Locale;
  const rootRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  // Scroll-scrubbed depth: the photo zooms and drifts while the copy lifts away.
  useGSAP(
    () => {
      if (reduced || !rootRef.current) return;
      const scrub = { trigger: rootRef.current, start: 'top top', end: 'bottom top', scrub: true };
      gsap.to(bgRef.current, { scale: 1.3, yPercent: 14, ease: 'none', scrollTrigger: scrub });
      gsap.to(copyRef.current, { yPercent: -18, opacity: 0.2, ease: 'none', scrollTrigger: scrub });
    },
    { scope: rootRef, dependencies: [reduced] }
  );

  const stats = [
    { value: t('stat1Value'), label: t('stat1Label') },
    { value: t('stat2Value'), label: t('stat2Label') },
    { value: t('stat3Value'), label: t('stat3Label') },
    { value: t('stat4Value'), label: t('stat4Label') },
  ];

  return (
    <section
      ref={rootRef}
      id="hero"
      className="relative isolate flex min-h-[calc(100svh-4rem)] flex-col justify-between overflow-hidden bg-black text-white"
    >
      <div ref={bgRef} className="absolute inset-0 -z-20 will-change-transform">
        <Image
          src={SITE_IMAGES.hero}
          alt={
            locale === 'ar'
              ? 'صالة تدريب كوتشاك الرئيسية بمنصات رفع الأثقال الأولمبية'
              : 'Coachak flagship athletic club interior with calibrated Olympic lifting racks'
          }
          fill
          priority
          sizes="100vw"
          referrerPolicy="no-referrer"
          className="object-cover brightness-[.80]"
        />
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/70 via-black/25 to-transparent rtl:bg-gradient-to-l" />
      <div className="absolute inset-y-0 end-0 -z-10 hidden w-1/2 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,.45),transparent_70%)] lg:block" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[var(--bg-canvas)] via-black/30 to-black/45" />

      <div
        ref={copyRef}
        className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between px-4 pt-16 pb-6 sm:px-6 sm:pt-14 sm:pb-10 lg:px-8"
      >
        <div className="my-auto grid items-center gap-6 py-2 sm:py-4 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="text-xs font-semibold tracking-widest uppercase text-[var(--accent-primary)] sm:text-sm">
              {t('eyebrow')}
            </p>
            <SplitText
              as="h1"
              text={t('headline')}
              className="font-display-heading mt-3 sm:mt-4 text-[clamp(2.35rem,6.2vw,5.5rem)] leading-[0.95] font-extrabold tracking-tight uppercase"
            />
            <p className="mt-4 sm:mt-5 max-w-xl text-sm sm:text-base lg:text-lg leading-relaxed text-white/85">
              {t('subheadline')}
            </p>
            <div className="mt-6 sm:mt-7 flex flex-wrap items-center gap-3 sm:gap-4">
              <MagneticButton>
                <Link href="/plans">
                  <Button size="lg" className="px-6 sm:px-8">
                    <span>{t('primaryCta')}</span>
                    <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" />
                  </Button>
                </Link>
              </MagneticButton>
              <Link href="/shop">
                <Button variant="outline" size="lg" className="border-white/40 px-6 text-white sm:px-8">
                  {t('secondaryCta')}
                </Button>
              </Link>
            </div>
          </div>
          <div
            data-dumbbell-anchor
            aria-hidden="true"
            className="hidden min-h-[38vh] lg:col-span-4 lg:block"
          />
        </div>

        <div className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/15 bg-white/10 backdrop-blur-md md:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-black/40 p-4 sm:p-5">
              <p className="font-display-heading text-3xl font-bold tabular-nums sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1.5 text-xs text-white/75 sm:text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
