import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Barlow_Condensed, Cairo, JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import { NextIntlClientProvider, hasLocale } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { ThemeProvider } from 'next-themes';
import { routing } from '@/i18n/routing';
import { siteConfig, getSiteUrl } from '@/data/site.config';
import { buildOrganizationJsonLd } from '@/lib/seo';
import { pickLocalized } from '@/lib/utils';
import type { Locale } from '@/types';
import { JsonLd } from '@/components/seo/JsonLd';
import { SmoothScroll } from '@/components/motion/SmoothScroll';
import { CustomCursor } from '@/components/motion/CustomCursor';
import { StorefrontChrome } from '@/components/layout/StorefrontChrome';
import '@/styles/globals.css';

const displayFont = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-display',
  display: 'swap',
});

const bodyFont = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

const monoFont = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['500', '700'],
  variable: '--font-mono',
  display: 'swap',
});

const arabicFont = Cairo({
  subsets: ['arabic', 'latin'],
  weight: ['400', '600', '700', '800'],
  variable: '--font-arabic',
  display: 'swap',
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = rawLocale === 'ar' ? 'ar' : 'en';
  const baseUrl = getSiteUrl();

  return {
    metadataBase: new URL(baseUrl),
    title: {
      default: `${siteConfig.name} — ${pickLocalized(siteConfig.tagline, locale)}`,
      template: `%s | ${siteConfig.name}`,
    },
    description: pickLocalized(siteConfig.description, locale),
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();
  const typedLocale = locale as Locale;
  const dir = typedLocale === 'ar' ? 'rtl' : 'ltr';

  return (
    <html
      lang={typedLocale}
      dir={dir}
      suppressHydrationWarning
      className={`${displayFont.variable} ${bodyFont.variable} ${monoFont.variable} ${arabicFont.variable}`}
    >
      <body className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)] antialiased">
        <JsonLd data={buildOrganizationJsonLd(typedLocale)} />
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <NextIntlClientProvider locale={typedLocale} messages={messages}>
            <SmoothScroll />
            <CustomCursor />
            <StorefrontChrome>{children}</StorefrontChrome>
          </NextIntlClientProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
