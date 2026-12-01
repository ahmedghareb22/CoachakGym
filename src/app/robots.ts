import type { MetadataRoute } from 'next';
import { getSiteUrl } from '@/data/site.config';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = getSiteUrl();
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/admin', '/en/admin', '/ar/admin'],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
