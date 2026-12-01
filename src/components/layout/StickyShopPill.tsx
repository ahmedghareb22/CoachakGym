'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ShoppingBag } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/routing';

export function StickyShopPill() {
  const pathname = usePathname();
  const t = useTranslations('common');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 540);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (pathname.startsWith('/shop')) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.22 }}
          className="fixed bottom-5 end-5 z-30 hidden sm:block"
        >
          <Link
            href="/shop"
            className="inline-flex h-11 items-center gap-2 rounded-md border border-[var(--border-strong)] bg-[var(--accent-primary)] px-4 text-xs font-bold tracking-wide uppercase text-[var(--accent-ink)] shadow-lg transition-transform hover:scale-[1.02] whitespace-nowrap"
          >
            <ShoppingBag className="h-4 w-4" />
            <span>{t('shopNow')}</span>
          </Link>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
