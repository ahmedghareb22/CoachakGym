'use client';

import { useMemo } from 'react';
import { Heart, Search } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { products } from '@/data/products';
import { useShopStore, type SortOption } from '@/features/shop/store/shop.store';
import { pickLocalized } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { ProductCard } from './ProductCard';
import type { Locale, ProductCategory } from '@/types';

const CATEGORIES: Array<ProductCategory | 'all'> = [
  'all',
  'dumbbells',
  'apparel',
  'belts',
  'shakers',
  'bands',
  'gloves',
  'mats',
  'accessories',
];

export function ShopCatalog() {
  const locale = useLocale() as Locale;
  const t = useTranslations('shop');

  const selectedCategory = useShopStore((s) => s.selectedCategory);
  const searchQuery = useShopStore((s) => s.searchQuery);
  const sortBy = useShopStore((s) => s.sortBy);
  const wishlistOnly = useShopStore((s) => s.wishlistOnly);
  const wishlistIds = useShopStore((s) => s.wishlistIds);
  const setCategory = useShopStore((s) => s.setCategory);
  const setSearchQuery = useShopStore((s) => s.setSearchQuery);
  const setSortBy = useShopStore((s) => s.setSortBy);
  const setWishlistOnly = useShopStore((s) => s.setWishlistOnly);
  const resetFilters = useShopStore((s) => s.resetFilters);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = products.filter((p) => {
      if (selectedCategory !== 'all' && p.category !== selectedCategory) return false;
      if (wishlistOnly && !wishlistIds.includes(p.id)) return false;
      if (q) {
        const hay = `${p.name.en} ${p.name.ar} ${p.subtitle.en} ${p.subtitle.ar} ${p.category}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return [...list].sort((a, b) => Number(b.featured) - Number(a.featured));
  }, [selectedCategory, searchQuery, sortBy, wishlistOnly, wishlistIds]);

  return (
    <div className="space-y-8">
      {/* Filter & Search Toolbar */}
      <div className="flex flex-col gap-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 sm:p-5">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="pointer-events-none absolute top-1/2 start-3.5 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('searchPlaceholder')}
              aria-label={t('searchPlaceholder')}
              className="h-10 w-full rounded-md border border-[var(--border-strong)] bg-[var(--bg-canvas)] ps-10 pe-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setWishlistOnly(!wishlistOnly)}
              aria-pressed={wishlistOnly}
              className={`inline-flex h-10 items-center gap-2 rounded-md border px-3.5 text-xs font-semibold transition-colors cursor-pointer ${
                wishlistOnly
                  ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-[var(--accent-ink)]'
                  : 'border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--text-primary)]'
              }`}
            >
              <Heart className="h-3.5 w-3.5" />
              <span>
                {t('wishlistOnly')} ({wishlistIds.length})
              </span>
            </button>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              aria-label="Sort products"
              className="h-10 rounded-md border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 text-xs font-semibold text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
            >
              <option value="featured">{t('sortFeatured')}</option>
              <option value="price-asc">{t('sortPriceLow')}</option>
              <option value="price-desc">{t('sortPriceHigh')}</option>
            </select>
          </div>
        </div>

        {/* Category Buttons */}
        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Product categories">
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            const label = cat === 'all' ? t('allCategories') : t(`categories.${cat}`);
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(cat)}
                className={`rounded-md px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'bg-[var(--accent-primary)] text-[var(--accent-ink)]'
                    : 'bg-[var(--bg-surface-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Grid */}
      {filteredProducts.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] py-16 text-center">
          <p className="text-sm text-[var(--text-secondary)]">{t('noResults')}</p>
          <Button variant="outline" onClick={resetFilters}>
            {t('resetFilters')}
          </Button>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
