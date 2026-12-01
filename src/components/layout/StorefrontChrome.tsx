'use client';

import type { ReactNode } from 'react';
import { usePathname } from '@/i18n/routing';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { StickyShopPill } from '@/components/layout/StickyShopPill';
import { CartDrawer } from '@/features/cart/CartDrawer';
import { IntervalTimer } from '@/features/tools/IntervalTimer';
import { PageTransition } from '@/components/motion/PageTransition';

export function StorefrontChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isAdminRoute = pathname === '/admin' || pathname.startsWith('/admin/');

  if (isAdminRoute) {
    return <>{children}</>;
  }

  return (
    <>
      <div className="relative flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">
          <PageTransition>{children}</PageTransition>
        </main>
        <Footer />
      </div>
      <CartDrawer />
      <StickyShopPill />
      <IntervalTimer />
    </>
  );
}
