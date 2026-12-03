import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { NextIntlClientProvider, hasLocale } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { ThemeProvider } from 'next-themes';
import '@fontsource/barlow-condensed/600.css';
import '@fontsource/barlow-condensed/700.css';
import '@fontsource/barlow-condensed/800.css';
import '@fontsource/plus-jakarta-sans/400.css';
import '@fontsource/plus-jakarta-sans/500.css';
import '@fontsource/plus-jakarta-sans/600.css';
import '@fontsource/plus-jakarta-sans/700.css';
import '@fontsource/jetbrains-mono/500.css';
import '@fontsource/jetbrains-mono/700.css';
import '@fontsource/cairo/400.css';
import '@fontsource/cairo/600.css';
import '@fontsource/cairo/700.css';
import '@fontsource/cairo/800.css';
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
    <html lang={typedLocale} dir={dir} suppressHydrationWarning>
      <body className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)] antialiased">
        <JsonLd data={buildOrganizationJsonLd(typedLocale)} />
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} storageKey="coachak-theme">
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
