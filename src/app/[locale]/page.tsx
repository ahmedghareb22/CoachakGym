import { ScrollEffects } from '@/components/motion/ScrollEffects';
import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { branches } from '@/data/branches';
import { siteConfig } from '@/data/site.config';
import { getCachedPublicProducts } from '@/db/queries/products';
import { buildHealthClubJsonLd, buildPageMetadata } from '@/lib/seo';
import { pickLocalized } from '@/lib/utils';
import type { Locale } from '@/types';
import { JsonLd } from '@/components/seo/JsonLd';
import { Preloader } from '@/components/motion/Preloader';
import { DumbbellCanvasLoader } from '@/three/DumbbellCanvasLoader';
import { Hero } from '@/features/home/sections/Hero';
import { MarqueeSection } from '@/features/home/sections/MarqueeSection';
import { AboutPreview } from '@/features/home/sections/AboutPreview';
import { WhyUs } from '@/features/home/sections/WhyUs';
import { ClassesScroller } from '@/features/home/sections/ClassesScroller';
import { PlansPreview } from '@/features/home/sections/PlansPreview';
import { TrainersCarousel } from '@/features/home/sections/TrainersCarousel';
import { Testimonials } from '@/features/home/sections/Testimonials';
import { MediaTeaser } from '@/features/home/sections/MediaTeaser';
import { ShopTeaser } from '@/features/home/sections/ShopTeaser';
import { FinalCta } from '@/features/home/sections/FinalCta';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = rawLocale === 'ar' ? 'ar' : 'en';

  return buildPageMetadata({
    locale,
    path: '/',
    title: `${siteConfig.name} — ${pickLocalized(siteConfig.tagline, locale)}`,
    description: pickLocalized(siteConfig.description, locale),
    keywords: ['strength club', 'Olympic lifting', 'recovery sauna', 'gym gear', siteConfig.name],
    noTemplate: true,
  });
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  const locale: Locale = rawLocale === 'ar' ? 'ar' : 'en';
  setRequestLocale(locale);

  const allProducts = await getCachedPublicProducts();
  const featuredProducts = allProducts.filter((p) => p.featured).slice(0, 3);
  const teaserProducts = featuredProducts.length > 0 ? featuredProducts : allProducts.slice(0, 3);

  return (
    <>
      <JsonLd data={buildHealthClubJsonLd(locale, branches)} />
      <Preloader />
      <DumbbellCanvasLoader />
      <div className="relative z-20">
        <ScrollEffects />
        <Hero />
        <MarqueeSection />
        <AboutPreview />
        <WhyUs />
        <ClassesScroller />
        <PlansPreview />
        <TrainersCarousel />
        <Testimonials />
        <MediaTeaser />
        <ShopTeaser featuredProducts={teaserProducts} />
        <FinalCta />
      </div>
    </>
  );
}
