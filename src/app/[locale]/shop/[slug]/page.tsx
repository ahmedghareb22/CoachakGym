import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { getCachedProductBySlug, getCachedPublicProducts } from '@/db/queries/products';
import { routing } from '@/i18n/routing';
import { buildBreadcrumbJsonLd, buildPageMetadata, buildProductJsonLd } from '@/lib/seo';
import { pickLocalized } from '@/lib/utils';
import type { Locale } from '@/types';
import { JsonLd } from '@/components/seo/JsonLd';
import { ProductDetailView } from '@/features/shop/components/ProductDetailView';

export const revalidate = 60;

export async function generateStaticParams() {
  const activeProducts = await getCachedPublicProducts();
  return routing.locales.flatMap((locale) =>
    activeProducts.map((product) => ({
      locale,
      slug: product.slug,
    }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale, slug } = await params;
  const locale: Locale = rawLocale === 'ar' ? 'ar' : 'en';
  const product = await getCachedProductBySlug(slug);

  if (!product) {
    return buildPageMetadata({
      locale,
      path: `/shop/${slug}`,
      title: 'Product Not Found',
      description: 'Requested gear item was not found.',
    });
  }

  return buildPageMetadata({
    locale,
    path: `/shop/${product.slug}`,
    title: pickLocalized(product.name, locale),
    description: pickLocalized(product.description, locale),
    keywords: [product.category, pickLocalized(product.name, locale)],
  });
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: rawLocale, slug } = await params;
  const locale: Locale = rawLocale === 'ar' ? 'ar' : 'en';
  setRequestLocale(locale);

  const [product, allProducts] = await Promise.all([
    getCachedProductBySlug(slug),
    getCachedPublicProducts(),
  ]);

  if (!product) {
    notFound();
  }

  const tNav = await getTranslations({ locale, namespace: 'nav' });

  return (
    <>
      <JsonLd data={buildProductJsonLd(locale, product)} />
      <JsonLd
        data={buildBreadcrumbJsonLd(locale, [
          { name: 'Home', path: '/' },
          { name: tNav('shop'), path: '/shop' },
          { name: pickLocalized(product.name, locale), path: `/shop/${product.slug}` },
        ])}
      />
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <ProductDetailView product={product} relatedProducts={allProducts} />
      </div>
    </>
  );
}
