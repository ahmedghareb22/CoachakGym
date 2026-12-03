'use client';

import { useSyncExternalStore } from 'react';
import { Menu, ShoppingBag } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import { primaryNavItems } from '@/data/nav';
import { siteConfig } from '@/data/site.config';
import { pickLocalized } from '@/lib/utils';
import { useCartStore } from '@/features/cart/cart.store';
import { useUiStore } from '@/lib/ui.store';
import type { Locale } from '@/types';
import { Button } from '@/components/ui/Button';
import { ThemeToggle } from './ThemeToggle';
import { LanguageSwitcher } from './LanguageSwitcher';
import { MobileMenu } from './MobileMenu';

const emptySubscribe = () => () => {};

export function Navbar() {
  const locale = useLocale() as Locale;
  const t = useTranslations('nav');
  const tCommon = useTranslations('common');
  const items = useCartStore((s) => s.items);
  const setCartOpen = useCartStore((s) => s.setOpen);
  const mobileMenuOpen = useUiStore((s) => s.mobileMenuOpen);
  const setMobileMenuOpen = useUiStore((s) => s.setMobileMenuOpen);

  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const totalCount = mounted ? items.reduce((sum, item) => sum + item.quantity, 0) : 0;

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)]/92 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:gap-5 sm:px-6 lg:gap-8 lg:px-8">
          {/* Zone 1: Single clean wordmark */}
          <Link
            href="/"
            className="font-display-heading text-xl sm:text-2xl font-extrabold tracking-tight uppercase text-[var(--text-primary)] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
          >
            {siteConfig.name}
          </Link>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav className="hidden md:flex items-center gap-4 lg:gap-7" aria-label="Primary navigation">
            {primaryNavItems.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                className="text-xs lg:text-sm font-medium text-[var(--text-secondary)] underline-offset-4 transition-colors hover:text-[var(--text-primary)] hover:underline whitespace-nowrap shrink-0"
              >
                {pickLocalized(item.label, locale)}
              </Link>
            ))}
          </nav>

          {/* Zone 3: Utility triggers + 1 primary CTA */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <LanguageSwitcher />
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label={`${t('cart')} (${totalCount})`}
              className="relative flex h-10 items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-surface-elevated)] cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
            >
              <ShoppingBag className="h-4 w-4" />
              <span className="font-mono tabular-nums">{totalCount}</span>
            </button>

            <Link href="/plans" className="hidden sm:inline-block shrink-0">
              <Button size="sm">{tCommon('joinNow')}</Button>
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label={t('menu')}
              className="flex h-10 w-10 items-center justify-center rounded-md border border-[var(--border-hairline)] text-[var(--text-primary)] md:hidden cursor-pointer shrink-0"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />
    </>
  );
}
