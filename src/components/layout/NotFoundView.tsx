'use client';

import Image from 'next/image';
import { ArrowLeft, ArrowUpRight, Compass, Dumbbell, MapPin, ShoppingBag } from 'lucide-react';
import { motion } from 'motion/react';
import { useLocale, useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import { SITE_IMAGES } from '@/data/assets';
import { Button } from '@/components/ui/Button';
import { GlowCard } from '@/components/ui/GlowCard';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { DESIGN_TOKENS } from '@/lib/constants';
import type { Locale } from '@/types';

export function NotFoundView() {
  const t = useTranslations('notFound');
  const locale = useLocale() as Locale;
  const prefersReducedMotion = useReducedMotion();

  const destinations = [
    {
      href: '/plans',
      title: t('linkPlansTitle'),
      desc: t('linkPlansDesc'),
      icon: Dumbbell,
    },
    {
      href: '/shop',
      title: t('linkShopTitle'),
      desc: t('linkShopDesc'),
      icon: ShoppingBag,
    },
    {
      href: '/locations',
      title: t('linkLocationsTitle'),
      desc: t('linkLocationsDesc'),
      icon: MapPin,
    },
  ] as const;

  return (
    <section className="relative isolate overflow-hidden py-14 sm:py-20 lg:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 end-0 -z-10 h-[32rem] w-[32rem] rounded-full opacity-25 blur-3xl"
        style={{
          background: 'radial-gradient(circle, var(--accent-glow), transparent 68%)',
        }}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: DESIGN_TOKENS.easings.expoOut }}
            className="lg:col-span-7"
          >
            <p className="font-mono text-xs font-semibold tracking-widest uppercase text-[var(--accent-text)] sm:text-sm">
              {t('eyebrow')}
            </p>

            <h1 className="font-display-heading mt-3 text-[clamp(2.4rem,6vw,4.75rem)] leading-[0.95] font-extrabold uppercase tracking-tight text-balance text-[var(--text-primary)]">
              {t('title')}
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {t('copy')}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
              <Link href="/">
                <Button size="lg" className="px-6 sm:px-8">
                  <ArrowLeft className="h-4 w-4 rtl:-scale-x-100" />
                  <span>{t('cta')}</span>
                </Button>
              </Link>
              <Link href="/shop">
                <Button variant="outline" size="lg" className="px-6 sm:px-8">
                  <span>{t('secondaryCta')}</span>
                  <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" />
                </Button>
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.08, ease: DESIGN_TOKENS.easings.expoOut }}
            className="lg:col-span-5"
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-[var(--border-hairline)] bg-[var(--bg-surface)] sm:aspect-[16/10] lg:aspect-[4/5]">
              <Image
                src={SITE_IMAGES.strength}
                alt={
                  locale === 'ar'
                    ? 'صالة تدريب كوتشاك المعمارية'
                    : 'Coachak architectural training floor'
                }
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                referrerPolicy="no-referrer"
                className="object-cover brightness-[0.68]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/25" />

              <div className="relative flex h-full flex-col justify-between p-6 text-white sm:p-8">
                <div className="flex items-center justify-between text-xs font-medium tracking-wider uppercase text-white/75">
                  <span className="inline-flex items-center gap-2">
                    <Compass className="h-4 w-4 text-[var(--accent-primary)]" />
                    <span>Coachak</span>
                  </span>
                  <span className="font-mono tabular-nums text-[var(--accent-primary)]">HTTP 404</span>
                </div>

                <div>
                  <p className="font-display-heading text-[clamp(4.5rem,12vw,8rem)] leading-[0.85] font-extrabold tracking-tighter text-white/90 tabular-nums select-none">
                    404
                  </p>
                  <p className="mt-3 text-xs font-medium tracking-wide text-white/75 sm:text-sm">
                    {locale === 'ar'
                      ? 'وسط المدينة · ويست سايد · المارينا'
                      : 'Downtown · Westside · Marina'}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.16, ease: DESIGN_TOKENS.easings.expoOut }}
          className="mt-14 border-t border-[var(--border-hairline)] pt-10"
        >
          <p className="text-xs font-semibold tracking-widest uppercase text-[var(--text-muted)]">
            {t('quickTitle')}
          </p>

          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {destinations.map((item) => {
              const Icon = item.icon;
              return (
                <Link key={item.href} href={item.href} className="block">
                  <GlowCard className="flex h-full flex-col justify-between p-6 transition-colors hover:border-[var(--accent-primary)]">
                    <div className="flex items-center justify-between gap-3">
                      <Icon className="h-5 w-5 text-[var(--accent-text)]" />
                      <ArrowUpRight className="h-4 w-4 text-[var(--text-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:-scale-x-100" />
                    </div>
                    <div className="mt-6">
                      <h2 className="font-display-heading text-xl font-bold uppercase text-[var(--text-primary)] sm:text-2xl">
                        {item.title}
                      </h2>
                      <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                        {item.desc}
                      </p>
                    </div>
                  </GlowCard>
                </Link>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
