'use client';

import { useState, type ReactNode } from 'react';
import {
  AlertTriangle,
  ExternalLink,
  LayoutDashboard,
  LogOut,
  Menu,
  Package,
  Settings,
  ShoppingCart,
  X,
} from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Link, usePathname, useRouter } from '@/i18n/routing';
import { siteConfig } from '@/data/site.config';
import { logoutAdminAction } from '@/features/admin/actions';
import { LanguageSwitcher } from '@/components/layout/LanguageSwitcher';
import { ThemeToggle } from '@/components/layout/ThemeToggle';

interface AdminShellProps {
  children: ReactNode;
  dbConnected: boolean;
}

const NAV_LINKS = [
  { key: 'overview', href: '/admin', icon: LayoutDashboard },
  { key: 'orders', href: '/admin/orders', icon: ShoppingCart },
  { key: 'products', href: '/admin/products', icon: Package },
  { key: 'settings', href: '/admin/settings', icon: Settings },
] as const;

export function AdminShell({ children, dbConnected }: AdminShellProps) {
  const t = useTranslations('admin');
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = async () => {
    setLoggingOut(true);
    await logoutAdminAction();
    router.push('/admin/login');
    router.refresh();
  };

  const renderNavLinks = (onNavigate?: () => void) => (
    <nav className="flex flex-col gap-1" aria-label="Admin navigation">
      {NAV_LINKS.map((item) => {
        const Icon = item.icon;
        const active =
          item.href === '/admin'
            ? pathname === '/admin'
            : pathname === item.href || pathname.startsWith(`${item.href}/`);
        return (
          <Link
            key={item.key}
            href={item.href}
            onClick={onNavigate}
            className={`flex items-center gap-3 rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors whitespace-nowrap ${
              active
                ? 'bg-[var(--accent-primary)] text-[var(--accent-ink)] font-semibold'
                : 'text-[var(--text-secondary)] hover:bg-[var(--bg-surface-elevated)] hover:text-[var(--text-primary)]'
            }`}
          >
            <Icon className="h-4 w-4 shrink-0" />
            <span>{t(`nav.${item.key}`)}</span>
          </Link>
        );
      })}
    </nav>
  );

  return (
    <div className="flex min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col justify-between border-e border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 lg:flex">
        <div className="space-y-6">
          <div className="border-b border-[var(--border-hairline)] pb-4">
            <Link
              href="/admin"
              className="font-display-heading block text-2xl font-extrabold uppercase tracking-tight text-[var(--text-primary)]"
            >
              {siteConfig.name}
            </Link>
            <p className="mt-0.5 text-xs text-[var(--text-muted)]">{t('brandLabel')}</p>
          </div>
          {renderNavLinks()}
        </div>

        <div className="space-y-2 border-t border-[var(--border-hairline)] pt-4">
          <Link
            href="/shop"
            className="flex items-center justify-between rounded-lg px-3 py-2 text-xs font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-surface-elevated)] hover:text-[var(--text-primary)]"
          >
            <span>{t('viewSite')}</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            disabled={loggingOut}
            className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-red-500 hover:bg-red-500/10 cursor-pointer"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>{t('logout')}</span>
          </button>
        </div>
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="fixed inset-0 bg-black/60" onClick={() => setMobileOpen(false)} />
          <aside className="relative z-10 flex w-64 flex-col justify-between bg-[var(--bg-surface)] p-5 shadow-xl">
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-4">
                <span className="font-display-heading text-xl font-extrabold uppercase">
                  {siteConfig.name}
                </span>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                  className="p-1.5 text-[var(--text-secondary)]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              {renderNavLinks(() => setMobileOpen(false))}
            </div>
            <button
              type="button"
              onClick={handleLogout}
              className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-red-500"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>{t('logout')}</span>
            </button>
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)]/95 px-4 backdrop-blur sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation"
              className="flex h-9 w-9 items-center justify-center rounded-md border border-[var(--border-hairline)] lg:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>
            <span className="text-xs font-medium text-[var(--text-muted)]">
              {siteConfig.name} / {t('brandLabel')}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <LanguageSwitcher />
            <ThemeToggle />
          </div>
        </header>

        <main className="mx-auto w-full max-w-6xl flex-1 space-y-6 p-4 sm:p-6 lg:p-8">
          {!dbConnected && (
            <div className="flex items-start gap-3 rounded-xl border border-amber-500/40 bg-amber-500/10 p-4 text-xs">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
              <div>
                <p className="font-semibold text-[var(--text-primary)]">{t('dbBannerTitle')}</p>
                <p className="mt-0.5 text-[var(--text-secondary)]">{t('dbBannerBody')}</p>
              </div>
            </div>
          )}
          {children}
        </main>
      </div>
    </div>
  );
}
