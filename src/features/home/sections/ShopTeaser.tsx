'use client';

import { ArrowUpRight } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import { Reveal } from '@/components/motion/Reveal';
import { Button } from '@/components/ui/Button';
import { ProductCard } from '@/features/shop/components/ProductCard';
import type { Product } from '@/types';

interface ShopTeaserProps {
  featuredProducts: Product[];
}

export function ShopTeaser({ featuredProducts }: ShopTeaserProps) {
  const t = useTranslations('home');
  const featured = featuredProducts.slice(0, 3);

  return (
    <section
      id="shop-teaser"
      className="border-t border-[var(--border-hairline)] py-20 sm:py-28 lg:py-40"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-6">
          <Reveal className="min-w-0 flex-1 basis-full sm:basis-[26rem]">
            <p className="text-xs font-semibold tracking-widest uppercase text-[var(--accent-text)]">
              {t('shopEyebrow')}
            </p>
            <h2
              data-heading
              className="font-display-heading mt-3 text-[clamp(2.1rem,5vw,4.5rem)] leading-[0.95] font-bold uppercase tracking-tight text-balance text-[var(--text-primary)]"
            >
              {t('shopTitle')}
            </h2>
          </Reveal>

          <Link href="/shop">
            <Button variant="outline">
              <span>{t('shopCta')}</span>
              <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" />
            </Button>
          </Link>
        </div>

        <div className="mt-10 sm:mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {featured.map((product) => (
            <div key={product.id} data-reveal-card>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
