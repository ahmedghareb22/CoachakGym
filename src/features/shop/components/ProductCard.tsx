'use client';

import { useState } from 'react';
import { Heart, Plus } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import { useCartStore } from '@/features/cart/cart.store';
import { useShopStore } from '@/features/shop/store/shop.store';
import { formatCurrency } from '@/lib/formatters';
import { pickLocalized } from '@/lib/utils';
import type { Locale, Product } from '@/types';
import { ProductVisual } from './ProductVisual';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const locale = useLocale() as Locale;
  const t = useTranslations('common');
  const addItem = useCartStore((s) => s.addItem);
  const wishlistIds = useShopStore((s) => s.wishlistIds);
  const toggleWishlist = useShopStore((s) => s.toggleWishlist);
  const [hovered, setHovered] = useState(false);

  const isSaved = wishlistIds.includes(product.id);
  const productName = pickLocalized(product.name, locale);
  const defaultColor = pickLocalized(product.colors[0].name, locale);

  const primaryImage = product.images?.[0];
  const secondaryImage = product.images?.[1] ?? primaryImage;

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      price: product.price,
      size: product.sizes[0] ?? 'Standard',
      color: defaultColor,
      visualKind: product.visualKind,
      imageUrl: primaryImage,
    });
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  return (
    <article
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group flex flex-col justify-between rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 transition-transform duration-200 hover:-translate-y-0.5"
    >
      <Link href={`/shop/${product.slug}`} className="block">
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-[#141418]">
          <ProductVisual
            kind={hovered ? product.secondaryVisualKind : product.visualKind}
            imageUrl={hovered ? secondaryImage : primaryImage}
            alt={pickLocalized(product.imageAlt, locale)}
            className="transition-transform duration-300 group-hover:scale-[1.03]"
          />
          <button
            type="button"
            onClick={handleWishlist}
            aria-label={isSaved ? 'Remove from saved' : 'Save item'}
            className="absolute top-3 end-3 flex h-9 w-9 items-center justify-center rounded-md bg-black/65 text-white transition-colors hover:bg-black cursor-pointer"
          >
            <Heart className={`h-4 w-4 ${isSaved ? 'fill-[#C6FF3D] text-[#C6FF3D]' : ''}`} />
          </button>
        </div>

        <div className="mt-4">
          <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
            <span className="uppercase">{product.category}</span>
            {product.badge && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-[var(--accent-text)]">
                  {pickLocalized(product.badge, locale)}
                </span>
              </>
            )}
          </div>
          <h3 className="mt-1.5 text-base font-semibold text-[var(--text-primary)] line-clamp-1">
            {productName}
          </h3>
          <p className="mt-1 text-xs text-[var(--text-secondary)] line-clamp-1">
            {pickLocalized(product.subtitle, locale)}
          </p>
        </div>
      </Link>

      <div className="mt-4 flex items-center justify-between border-t border-[var(--border-hairline)] pt-3">
        <div className="flex items-baseline gap-2">
          <span className="font-mono text-sm font-bold tabular-nums text-[var(--text-primary)]">
            {formatCurrency(product.price, locale)}
          </span>
          {product.compareAtPrice && (
            <span className="font-mono text-xs line-through tabular-nums text-[var(--text-muted)]">
              {formatCurrency(product.compareAtPrice, locale)}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={handleQuickAdd}
          className="inline-flex h-8 items-center gap-1 rounded-md bg-[var(--bg-surface-elevated)] px-3 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--accent-primary)] hover:text-[var(--accent-ink)] cursor-pointer whitespace-nowrap"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>{t('quickAdd')}</span>
        </button>
      </div>
    </article>
  );
}
