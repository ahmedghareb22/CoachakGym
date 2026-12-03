'use client';

import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import { footerNavItems } from '@/data/nav';
import { siteConfig } from '@/data/site.config';
import { pickLocalized } from '@/lib/utils';
import type { Locale } from '@/types';
import { Button } from '@/components/ui/Button';

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

export function MobileMenu({ open, onClose }: MobileMenuProps) {
  const locale = useLocale() as Locale;
  const t = useTranslations('common');

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-[var(--bg-canvas)] p-5 sm:p-6 md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-4">
            <span className="font-display-heading text-2xl font-extrabold uppercase tracking-tight text-[var(--text-primary)]">
              {siteConfig.name}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label={t('close')}
              className="flex h-11 w-11 items-center justify-center rounded-md border border-[var(--border-hairline)] text-[var(--text-primary)]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav className="flex flex-1 flex-col justify-center gap-4 py-6" aria-label="Mobile menu">
            {footerNavItems.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                onClick={onClose}
                className="font-display-heading text-2xl font-bold uppercase tracking-tight text-[var(--text-primary)] transition-colors hover:text-[var(--accent-text)] sm:text-3xl"
              >
                {pickLocalized(item.label, locale)}
              </Link>
            ))}
          </nav>

          <div className="flex flex-col gap-3 border-t border-[var(--border-hairline)] pt-5">
            <Link href="/plans" onClick={onClose}>
              <Button className="w-full" size="lg">
                {t('joinNow')}
              </Button>
            </Link>
            <Link href="/shop" onClick={onClose}>
              <Button className="w-full" variant="outline" size="lg">
                {t('visitShop')}
              </Button>
            </Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
