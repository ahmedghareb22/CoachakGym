'use client';

import { useState } from 'react';
import { Heart, Minus, Plus, Star } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { useCartStore } from '@/features/cart/cart.store';
import { useShopStore } from '@/features/shop/store/shop.store';
import { formatCurrency } from '@/lib/formatters';
import { pickLocalized } from '@/lib/utils';
import type { Locale, Product } from '@/types';
import { Button } from '@/components/ui/Button';
import { ProductVisual } from './ProductVisual';
import { ProductCard } from './ProductCard';

interface ProductDetailViewProps {
  product: Product;
  relatedProducts: Product[];
}

export function ProductDetailView({ product, relatedProducts }: ProductDetailViewProps) {
  const locale = useLocale() as Locale;
  const t = useTranslations('shop');
  const tCommon = useTranslations('common');

  const addItem = useCartStore((s) => s.addItem);
  const wishlistIds = useShopStore((s) => s.wishlistIds);
  const toggleWishlist = useShopStore((s) => s.toggleWishlist);

  const [activeGalleryIdx, setActiveGalleryIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] ?? 'Standard');
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);

  const isSaved = wishlistIds.includes(product.id);
  const related = relatedProducts.filter((p) => p.id !== product.id).slice(0, 3);
  const customImages = product.images ?? [];
  const gallerySlots =
    customImages.length > 0
      ? customImages.map((url) => ({ kind: product.visualKind, imageUrl: url }))
      : [
          { kind: product.visualKind, imageUrl: undefined },
          { kind: product.secondaryVisualKind, imageUrl: undefined },
        ];
  const activeSlot = gallerySlots[activeGalleryIdx] ?? gallerySlots[0];
  const selectedColorName = pickLocalized(
    (product.colors[selectedColorIdx] ?? product.colors[0]).name,
    locale
  );

  const handleAdd = () => {
    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      price: product.price,
      size: selectedSize,
      color: selectedColorName,
      quantity,
      visualKind: product.visualKind,
      imageUrl: customImages[0],
    });
  };

  return (
    <div className="space-y-20">
      <div className="grid gap-10 lg:grid-cols-12">
        {/* Gallery */}
        <div className="space-y-4 lg:col-span-7">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[#141418]">
            <ProductVisual
              kind={activeSlot.kind}
              imageUrl={activeSlot.imageUrl}
              alt={pickLocalized(product.imageAlt, locale)}
              priority
            />
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            {gallerySlots.map((slot, idx) => (
              <button
                key={`${slot.kind}-${slot.imageUrl ?? idx}`}
                type="button"
                onClick={() => setActiveGalleryIdx(idx)}
                className={`relative aspect-[4/3] overflow-hidden rounded-lg border transition-colors cursor-pointer ${
                  activeGalleryIdx === idx
                    ? 'border-[var(--accent-primary)]'
                    : 'border-[var(--border-hairline)] opacity-75 hover:opacity-100'
                }`}
              >
                <ProductVisual
                  kind={slot.kind}
                  imageUrl={slot.imageUrl}
                  alt={pickLocalized(product.name, locale)}
                />
              </button>
            ))}
          </div>
        </div>

        {/* Purchase Module */}
        <div className="lg:col-span-5">
          <div className="space-y-6 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-8 lg:sticky lg:top-24">
            <div>
              <div className="flex items-center justify-between text-xs font-medium text-[var(--text-muted)]">
                <span className="uppercase">{product.category}</span>
                <span className="inline-flex items-center gap-1 tabular-nums text-[var(--text-primary)]">
                  <Star className="h-3.5 w-3.5 fill-[var(--accent-primary)] text-[var(--accent-primary)]" />
                  {product.rating.toFixed(1)} · {product.reviewCount} {t('reviews')}
                </span>
              </div>

              <h1 className="font-display-heading mt-3 text-3xl font-extrabold uppercase tracking-tight text-[var(--text-primary)] sm:text-4xl">
                {pickLocalized(product.name, locale)}
              </h1>

              <div className="mt-4 flex items-baseline gap-3">
                <span className="font-mono text-2xl font-bold tabular-nums text-[var(--text-primary)]">
                  {formatCurrency(product.price, locale)}
                </span>
                {product.compareAtPrice && (
                  <span className="font-mono text-sm line-through tabular-nums text-[var(--text-muted)]">
                    {formatCurrency(product.compareAtPrice, locale)}
                  </span>
                )}
              </div>

              <p className="mt-2 text-xs font-semibold text-[var(--accent-text)]">{t('inStock')}</p>
            </div>

            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              {pickLocalized(product.description, locale)}
            </p>

            {/* Size / Weight Selector */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-[var(--text-muted)]">
                {t('sizeLabel')}
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`rounded-md border px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                      selectedSize === size
                        ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-[var(--accent-ink)]'
                        : 'border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--text-primary)]'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Color Selector */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-[var(--text-muted)]">
                {t('colorLabel')}: <span className="text-[var(--text-primary)]">{selectedColorName}</span>
              </p>
              <div className="mt-2.5 flex gap-2.5">
                {product.colors.map((col, idx) => (
                  <button
                    key={col.hex}
                    type="button"
                    onClick={() => setSelectedColorIdx(idx)}
                    aria-label={pickLocalized(col.name, locale)}
                    style={{ backgroundColor: col.hex }}
                    className={`h-8 w-8 rounded-full border-2 cursor-pointer ${
                      selectedColorIdx === idx
                        ? 'border-[var(--accent-primary)] scale-110'
                        : 'border-[var(--border-strong)]'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Quantity & Add to Cart */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <div className="inline-flex h-12 items-center rounded-md border border-[var(--border-strong)] bg-[var(--bg-canvas)]">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="flex h-full w-10 items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-10 text-center font-mono text-sm font-bold tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="flex h-full w-10 items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <Button onClick={handleAdd} size="lg" className="min-w-[10.5rem] flex-1 px-5 sm:px-8">
                {tCommon('addToCart')}
              </Button>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-label="Toggle wishlist"
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md border border-[var(--border-strong)] text-[var(--text-primary)] hover:bg-[var(--bg-surface-elevated)] cursor-pointer"
              >
                <Heart className={`h-5 w-5 ${isSaved ? 'fill-[var(--accent-primary)] text-[var(--accent-primary)]' : ''}`} />
              </button>
            </div>

            {/* Technical Specs */}
            <div className="border-t border-[var(--border-hairline)] pt-5">
              <h2 className="text-xs font-semibold uppercase tracking-wide text-[var(--text-muted)]">
                {t('specsTitle')}
              </h2>
              <dl className="mt-3 divide-y divide-[var(--border-hairline)] text-sm">
                {product.specs.map((spec) => (
                  <div key={spec.label.en} className="flex items-center justify-between gap-4 py-2.5">
                    <dt className="text-[var(--text-secondary)]">{pickLocalized(spec.label, locale)}</dt>
                    <dd className="text-end font-mono font-medium tabular-nums text-[var(--text-primary)]">
                      {pickLocalized(spec.value, locale)}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      <section className="border-t border-[var(--border-hairline)] pt-14">
        <h2 className="font-display-heading text-3xl font-bold uppercase text-[var(--text-primary)]">
          {t('relatedTitle')}
        </h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>
    </div>
  );
}
