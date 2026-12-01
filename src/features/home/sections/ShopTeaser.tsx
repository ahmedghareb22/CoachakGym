'use client';

import { ArrowUpRight } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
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
      className="border-t border-[var(--border-hairline)] bg-[var(--bg-surface-elevated)]/40 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-widest uppercase text-[var(--accent-text)]">
              {t('shopEyebrow')}
            </p>
            <h2 className="font-display-heading mt-3 text-4xl font-bold uppercase tracking-tight text-[var(--text-primary)] sm:text-5xl">
              {t('shopTitle')}
            </h2>
          </div>

          <Link href="/shop">
            <Button variant="outline">
              <span>{t('shopCta')}</span>
              <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" />
            </Button>
          </Link>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
