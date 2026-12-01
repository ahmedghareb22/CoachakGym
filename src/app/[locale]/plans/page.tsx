import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { buildBreadcrumbJsonLd, buildPageMetadata } from '@/lib/seo';
import type { Locale } from '@/types';
import { JsonLd } from '@/components/seo/JsonLd';
import { PlansShowcase } from '@/features/plans/PlansShowcase';
import { ScheduleTimetable } from '@/features/schedule/ScheduleTimetable';
import { CapacityIndicator } from '@/features/tools/CapacityIndicator';
import { FindYourPlanQuiz } from '@/features/tools/FindYourPlanQuiz';
import { Calculators } from '@/features/tools/Calculators';
import { MuscleExplorer } from '@/features/tools/MuscleExplorer';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = rawLocale === 'ar' ? 'ar' : 'en';
  const t = await getTranslations({ locale, namespace: 'plans' });

  return buildPageMetadata({
    locale,
    path: '/plans',
    title: t('title'),
    description: t('subtitle'),
    keywords: ['gym membership pricing', 'class timetable', '1RM calculator', 'fitness quiz'],
  });
}

export default async function PlansPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale: Locale = rawLocale === 'ar' ? 'ar' : 'en';
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'plans' });
  const tNav = await getTranslations({ locale, namespace: 'nav' });

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd(locale, [
          { name: 'Home', path: '/' },
          { name: tNav('plans'), path: '/plans' },
        ])}
      />
      <div className="mx-auto max-w-7xl space-y-24 px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <header className="border-b border-[var(--border-hairline)] pb-8">
          <h1 className="font-display-heading text-4xl font-extrabold uppercase tracking-tight text-[var(--text-primary)] sm:text-6xl">
            {t('title')}
          </h1>
          <p className="mt-3 max-w-2xl text-base text-[var(--text-secondary)]">{t('subtitle')}</p>
        </header>

        <PlansShowcase />
        <FindYourPlanQuiz />
        <CapacityIndicator />
        <ScheduleTimetable />

        <section className="space-y-8">
          <h2 className="font-display-heading text-3xl font-bold uppercase text-[var(--text-primary)]">
            {t('toolsTitle')}
          </h2>
          <div className="grid gap-8 lg:grid-cols-2">
            <Calculators />
            <MuscleExplorer />
          </div>
        </section>
      </div>
    </>
  );
}
