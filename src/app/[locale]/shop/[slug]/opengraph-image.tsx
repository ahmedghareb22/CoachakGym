import { ImageResponse } from 'next/og';
import { getCachedProductBySlug } from '@/db/queries/products';
import { siteConfig } from '@/data/site.config';
import { pickLocalized } from '@/lib/utils';
import type { Locale } from '@/types';

export const runtime = 'nodejs';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function ProductOpenGraphImage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: rawLocale, slug } = await params;
  const locale: Locale = rawLocale === 'ar' ? 'ar' : 'en';
  const product = await getCachedProductBySlug(slug);

  const title = product ? pickLocalized(product.name, locale) : siteConfig.name;
  const subtitle = product ? pickLocalized(product.subtitle, locale) : siteConfig.tagline.en;
  const priceText = product ? `$${product.price}` : '';

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#0A0A0B',
          color: '#F5F5F4',
          padding: '64px',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: '24px',
            letterSpacing: '0.16em',
            color: '#C6FF3D',
            textTransform: 'uppercase',
          }}
        >
          <span>{siteConfig.name} STORE</span>
          <span>{priceText}</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ fontSize: '64px', fontWeight: 800, lineHeight: 1.02 }}>{title}</div>
          <div style={{ fontSize: '28px', color: '#A1A1AA' }}>{subtitle}</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
