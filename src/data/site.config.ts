import type { SiteConfig } from '@/types';

export const siteConfig: SiteConfig = {
  name: 'Coachak',
  tagline: {
    en: 'Precision Strength & Recovery Club',
    ar: 'نادي القوة والتعافي بدقة احترافية',
  },
  description: {
    en: 'Architectural strength floors, Olympic conditioning, contrast recovery suites, and precision training equipment crafted for dedicated athletes.',
    ar: 'صالات تدريب بتصميم معماري حديث، برامج قوة ولياقة أولمبية، أجنحة استشفاء متكاملة، ومعدات تدريب دقيقة للرياضيين الطموحين.',
  },
  legalName: 'Coachak Athletic Holdings LLC',
  email: 'concierge@coachak.club',
  phone: '+1 (310) 555-0194',
  whatsapp: '13105550194',
  accentHex: '#C6FF3D',
  currency: 'USD',
  socials: {
    instagram: 'https://instagram.com/coachakclub',
    youtube: 'https://youtube.com/@coachakclub',
    x: 'https://x.com/coachakclub',
    tiktok: 'https://tiktok.com/@coachakclub',
  },
  defaultLocale: 'en',
  locales: ['en', 'ar'] as const,
};

export function getSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL || process.env.APP_URL;
  if (configured && configured.startsWith('http')) {
    return configured.replace(/\/+$/, '');
  }
  return 'http://localhost:3000';
}
