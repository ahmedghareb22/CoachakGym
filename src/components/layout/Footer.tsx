'use client';

import { useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import { footerNavItems } from '@/data/nav';
import { siteConfig } from '@/data/site.config';
import { pickLocalized } from '@/lib/utils';
import type { Locale } from '@/types';
import { Button } from '@/components/ui/Button';

export function Footer() {
  const locale = useLocale() as Locale;
  const t = useTranslations('footer');
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'done' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus('loading');
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      if (!res.ok) throw new Error('Failed');
      setStatus('done');
      setEmail('');
    } catch {
      setStatus('error');
    }
  };

  return (
    <footer className="border-t border-[var(--border-hairline)] bg-[var(--bg-surface)]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link
              href="/"
              className="font-display-heading text-3xl font-extrabold uppercase tracking-tight text-[var(--text-primary)]"
            >
              {siteConfig.name}
            </Link>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
              {pickLocalized(siteConfig.description, locale)}
            </p>
            <div className="mt-5 flex flex-wrap gap-4 text-xs font-medium text-[var(--text-muted)]">
              <a href={`mailto:${siteConfig.email}`} className="hover:text-[var(--text-primary)]">
                {siteConfig.email}
              </a>
              <span aria-hidden="true">·</span>
              <a href={`tel:${siteConfig.phone}`} className="hover:text-[var(--text-primary)] tabular-nums" dir="ltr">
                {siteConfig.phone}
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6 lg:col-span-3">
            <div className="flex flex-col gap-2.5">
              {footerNavItems.slice(0, 3).map((item) => (
                <Link
                  key={item.key}
                  href={item.href}
                  className="text-sm text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
                >
                  {pickLocalized(item.label, locale)}
                </Link>
              ))}
            </div>
            <div className="flex flex-col gap-2.5">
              {footerNavItems.slice(3).map((item) => (
                <Link
                  key={item.key}
                  href={item.href}
                  className="text-sm text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
                >
                  {pickLocalized(item.label, locale)}
                </Link>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4">
            <p className="text-sm font-semibold text-[var(--text-primary)]">{t('newsletterTitle')}</p>
            <form onSubmit={handleSubmit} className="mt-3 flex flex-col gap-2 sm:flex-row">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t('newsletterPlaceholder')}
                aria-label={t('newsletterPlaceholder')}
                className="h-11 min-w-0 flex-1 rounded-md border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
              />
              <Button type="submit" disabled={status === 'loading'} className="w-full sm:w-auto">
                {status === 'done' ? t('newsletterDone') : t('newsletterSubmit')}
              </Button>
            </form>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[var(--border-hairline)] pt-6 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {siteConfig.legalName}. {t('rights')}
          </p>
          <div className="flex items-center gap-5">
            <Link href="/about#rules" className="hover:text-[var(--text-primary)]">
              {t('privacy')}
            </Link>
            <Link href="/plans" className="hover:text-[var(--text-primary)]">
              {t('terms')}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
