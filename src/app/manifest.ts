import type { MetadataRoute } from 'next';
import { siteConfig } from '@/data/site.config';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${siteConfig.name} — ${siteConfig.tagline.en}`,
    short_name: siteConfig.name,
    description: siteConfig.description.en,
    start_url: '/en',
    display: 'standalone',
    background_color: '#0A0A0B',
    theme_color: siteConfig.accentHex,
    icons: [
      {
        src: '/opengraph-image',
        sizes: '1200x630',
        type: 'image/png',
      },
    ],
  };
}
