import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { getCachedPublicProducts } from '@/db/queries/products';
import { buildBreadcrumbJsonLd, buildItemListJsonLd, buildPageMetadata } from '@/lib/seo';
import type { Locale } from '@/types';
import { JsonLd } from '@/components/seo/JsonLd';
import { ShopCatalog } from '@/features/shop/components/ShopCatalog';

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = rawLocale === 'ar' ? 'ar' : 'en';
  const t = await getTranslations({ locale, namespace: 'shop' });

  return buildPageMetadata({
    locale,
    path: '/shop',
    title: t('title'),
    description: t('subtitle'),
    keywords: ['calibrated dumbbells', 'leather lifting belt', 'training apparel', 'gym store'],
  });
}

export default async function ShopPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale: Locale = rawLocale === 'ar' ? 'ar' : 'en';
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'shop' });
  const tNav = await getTranslations({ locale, namespace: 'nav' });
  const activeProducts = await getCachedPublicProducts();

  return (
    <>
      <JsonLd data={buildItemListJsonLd(locale, activeProducts)} />
      <JsonLd
        data={buildBreadcrumbJsonLd(locale, [
          { name: 'Home', path: '/' },
          { name: tNav('shop'), path: '/shop' },
        ])}
      />
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <header className="mb-10 border-b border-[var(--border-hairline)] pb-8">
          <h1 className="font-display-heading text-4xl font-extrabold uppercase tracking-tight text-[var(--text-primary)] sm:text-6xl">
            {t('title')}
          </h1>
          <p className="mt-3 max-w-2xl text-base text-[var(--text-secondary)]">{t('subtitle')}</p>
        </header>
        <ShopCatalog products={activeProducts} />
      </div>
    </>
  );
}
