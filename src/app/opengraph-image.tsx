import { ImageResponse } from 'next/og';
import { siteConfig } from '@/data/site.config';

export const runtime = 'edge';
export const alt = `${siteConfig.name} — ${siteConfig.tagline.en}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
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
            alignItems: 'center',
            fontSize: '22px',
            letterSpacing: '0.18em',
            color: '#C6FF3D',
            textTransform: 'uppercase',
          }}
        >
          <span>{siteConfig.name}</span>
          <span>LOS ANGELES</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div
            style={{
              fontSize: '74px',
              fontWeight: 800,
              lineHeight: 0.95,
              textTransform: 'uppercase',
            }}
          >
            {siteConfig.tagline.en}
          </div>
          <div style={{ fontSize: '26px', color: '#A1A1AA', maxWidth: '880px' }}>
            {siteConfig.description.en}
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
