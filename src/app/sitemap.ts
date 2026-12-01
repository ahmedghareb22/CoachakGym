import type { MetadataRoute } from 'next';
import { getSiteUrl, siteConfig } from '@/data/site.config';
import { getCachedPublicProducts } from '@/db/queries/products';

const STATIC_ROUTES = ['', '/about', '/shop', '/locations', '/plans', '/media', '/contact'];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = getSiteUrl();
  const entries: MetadataRoute.Sitemap = [];
  const activeProducts = await getCachedPublicProducts();

  for (const route of STATIC_ROUTES) {
    for (const locale of siteConfig.locales) {
      entries.push({
        url: `${baseUrl}/${locale}${route}`,
        lastModified: new Date(),
        changeFrequency: route === '' ? 'weekly' : 'monthly',
        priority: route === '' ? 1 : 0.8,
        alternates: {
          languages: {
            en: `${baseUrl}/en${route}`,
            ar: `${baseUrl}/ar${route}`,
          },
        },
      });
    }
  }

  for (const product of activeProducts) {
    for (const locale of siteConfig.locales) {
      const path = `/shop/${product.slug}`;
      entries.push({
        url: `${baseUrl}/${locale}${path}`,
        lastModified: new Date(),
        changeFrequency: 'weekly',
        priority: 0.75,
        alternates: {
          languages: {
            en: `${baseUrl}/en${path}`,
            ar: `${baseUrl}/ar${path}`,
          },
        },
      });
    }
  }

  return entries;
}
