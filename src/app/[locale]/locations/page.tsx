import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { branches } from '@/data/branches';
import { buildBreadcrumbJsonLd, buildHealthClubJsonLd, buildPageMetadata } from '@/lib/seo';
import type { Locale } from '@/types';
import { JsonLd } from '@/components/seo/JsonLd';
import { LocationsExplorer } from '@/features/locations/LocationsExplorer';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = rawLocale === 'ar' ? 'ar' : 'en';
  const t = await getTranslations({ locale, namespace: 'locations' });

  return buildPageMetadata({
    locale,
    path: '/locations',
    title: t('title'),
    description: t('subtitle'),
    keywords: ['Los Angeles gym', 'Downtown club', 'Santa Monica fitness', 'Marina recovery'],
  });
}

export default async function LocationsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale: Locale = rawLocale === 'ar' ? 'ar' : 'en';
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'locations' });
  const tNav = await getTranslations({ locale, namespace: 'nav' });

  return (
    <>
      <JsonLd data={buildHealthClubJsonLd(locale, branches)} />
      <JsonLd
        data={buildBreadcrumbJsonLd(locale, [
          { name: 'Home', path: '/' },
          { name: tNav('locations'), path: '/locations' },
        ])}
      />
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <header className="mb-12 border-b border-[var(--border-hairline)] pb-8">
          <h1 className="font-display-heading text-4xl font-extrabold uppercase tracking-tight text-[var(--text-primary)] sm:text-6xl">
            {t('title')}
          </h1>
          <p className="mt-3 max-w-2xl text-base text-[var(--text-secondary)]">{t('subtitle')}</p>
        </header>
        <LocationsExplorer />
      </div>
    </>
  );
}
