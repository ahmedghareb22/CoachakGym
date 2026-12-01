import type { Metadata } from 'next';
import { getSiteUrl, siteConfig } from '@/data/site.config';
import { pickLocalized } from '@/lib/utils';
import type { Branch, FaqItem, Locale, Product } from '@/types';

interface BuildPageMetadataInput {
  locale: Locale;
  path: string;
  title: string;
  description: string;
  keywords?: string[];
  noTemplate?: boolean;
}

export function buildPageMetadata({
  locale,
  path,
  title,
  description,
  keywords = [],
  noTemplate = false,
}: BuildPageMetadataInput): Metadata {
  const baseUrl = getSiteUrl();
  const cleanPath = path === '/' ? '' : path;
  const canonicalUrl = `${baseUrl}/${locale}${cleanPath}`;
  const fullTitle = noTemplate ? title : `${title} | ${siteConfig.name}`;

  return {
    title: noTemplate ? { absolute: title } : title,
    description,
    keywords,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        en: `${baseUrl}/en${cleanPath}`,
        ar: `${baseUrl}/ar${cleanPath}`,
        'x-default': `${baseUrl}/en${cleanPath}`,
      },
    },
    openGraph: {
      type: 'website',
      url: canonicalUrl,
      title: fullTitle,
      description,
      siteName: siteConfig.name,
      locale: locale === 'ar' ? 'ar_AE' : 'en_US',
      alternateLocale: locale === 'ar' ? ['en_US'] : ['ar_AE'],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
    },
  };
}

export function buildOrganizationJsonLd(locale: Locale) {
  const baseUrl = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${baseUrl}/#organization`,
        name: siteConfig.name,
        legalName: siteConfig.legalName,
        url: baseUrl,
        email: siteConfig.email,
        telephone: siteConfig.phone,
        sameAs: Object.values(siteConfig.socials),
      },
      {
        '@type': 'WebSite',
        '@id': `${baseUrl}/#website`,
        url: baseUrl,
        name: siteConfig.name,
        description: pickLocalized(siteConfig.description, locale),
        inLanguage: locale === 'ar' ? 'ar' : 'en',
        publisher: {
          '@id': `${baseUrl}/#organization`,
        },
      },
    ],
  };
}

export function buildHealthClubJsonLd(locale: Locale, branchList: Branch[]) {
  const baseUrl = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@graph': branchList.map((branch) => ({
      '@type': ['HealthClub', 'SportsActivityLocation', 'LocalBusiness'],
      '@id': `${baseUrl}/${locale}/locations#${branch.slug}`,
      name: pickLocalized(branch.name, locale),
      url: `${baseUrl}/${locale}/locations`,
      telephone: branch.phone,
      email: siteConfig.email,
      priceRange: '$$$',
      address: {
        '@type': 'PostalAddress',
        streetAddress: pickLocalized(branch.address, locale),
        addressLocality: branch.city,
        addressCountry: branch.country,
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: branch.coordinates.lat,
        longitude: branch.coordinates.lng,
      },
      openingHours: branch.openingHoursSpec,
      sameAs: Object.values(siteConfig.socials),
    })),
  };
}

export function buildProductJsonLd(locale: Locale, product: Product) {
  const baseUrl = getSiteUrl();
  const productUrl = `${baseUrl}/${locale}/shop/${product.slug}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: pickLocalized(product.name, locale),
    description: pickLocalized(product.description, locale),
    sku: product.id,
    brand: {
      '@type': 'Brand',
      name: siteConfig.name,
    },
    image: `${productUrl}/opengraph-image`,
    offers: {
      '@type': 'Offer',
      url: productUrl,
      priceCurrency: product.currency,
      price: product.price,
      availability: product.inStock
        ? 'https://schema.org/InStock'
        : 'https://schema.org/OutOfStock',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: product.rating,
      reviewCount: product.reviewCount,
    },
  };
}

export function buildItemListJsonLd(locale: Locale, productList: Product[]) {
  const baseUrl = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: locale === 'ar' ? `متجر ${siteConfig.name}` : `${siteConfig.name} Gear Store`,
    itemListElement: productList.map((product, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      url: `${baseUrl}/${locale}/shop/${product.slug}`,
      name: pickLocalized(product.name, locale),
    })),
  };
}

export function buildFaqJsonLd(locale: Locale, items: FaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: pickLocalized(item.question, locale),
      acceptedAnswer: {
        '@type': 'Answer',
        text: pickLocalized(item.answer, locale),
      },
    })),
  };
}

export function buildBreadcrumbJsonLd(
  locale: Locale,
  crumbs: Array<{ name: string; path: string }>
) {
  const baseUrl = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((crumb, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: crumb.name,
      item: `${baseUrl}/${locale}${crumb.path === '/' ? '' : crumb.path}`,
    })),
  };
}
