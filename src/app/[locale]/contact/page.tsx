import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { branches } from '@/data/branches';
import { buildBreadcrumbJsonLd, buildHealthClubJsonLd, buildPageMetadata } from '@/lib/seo';
import type { Locale } from '@/types';
import { JsonLd } from '@/components/seo/JsonLd';
import { ContactShowcase } from '@/features/contact/ContactShowcase';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = rawLocale === 'ar' ? 'ar' : 'en';
  const t = await getTranslations({ locale, namespace: 'contact' });

  return buildPageMetadata({
    locale,
    path: '/contact',
    title: t('title'),
    description: t('subtitle'),
    keywords: ['contact Coachak', 'free gym trial', 'corporate wellness'],
  });
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale: Locale = rawLocale === 'ar' ? 'ar' : 'en';
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'contact' });
  const tNav = await getTranslations({ locale, namespace: 'nav' });

  return (
    <>
      <JsonLd data={buildHealthClubJsonLd(locale, branches)} />
      <JsonLd
        data={buildBreadcrumbJsonLd(locale, [
          { name: 'Home', path: '/' },
          { name: tNav('contact'), path: '/contact' },
        ])}
      />
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <header className="mb-12 border-b border-[var(--border-hairline)] pb-8">
          <h1 className="font-display-heading text-4xl font-extrabold uppercase tracking-tight text-[var(--text-primary)] sm:text-6xl">
            {t('title')}
          </h1>
          <p className="mt-3 max-w-2xl text-base text-[var(--text-secondary)]">{t('subtitle')}</p>
        </header>
        <ContactShowcase />
      </div>
    </>
  );
}
