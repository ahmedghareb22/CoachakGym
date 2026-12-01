'use client';

import { useState } from 'react';
import { Lock } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Link, useRouter } from '@/i18n/routing';
import { siteConfig } from '@/data/site.config';
import { claimAdminPasswordAction, loginAdminAction } from '@/features/admin/actions';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { LanguageSwitcher } from '@/components/layout/LanguageSwitcher';
import { ThemeToggle } from '@/components/layout/ThemeToggle';

interface AdminLoginFormProps {
  setupRequired: boolean;
}

export function AdminLoginForm({ setupRequired }: AdminLoginFormProps) {
  const t = useTranslations('admin.login');
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const result = setupRequired
        ? await claimAdminPasswordAction(password)
        : await loginAdminAction(password);

      if (!result.ok) {
        setError(result.error ?? 'Authentication failed.');
        return;
      }

      router.push('/admin');
      router.refresh();
    } catch {
      setError('Request failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[var(--bg-canvas)] px-4 py-12">
      <div className="mb-6 flex items-center gap-2">
        <LanguageSwitcher />
        <ThemeToggle />
      </div>

      <div className="w-full max-w-md rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 sm:p-8">
        <div className="flex items-center gap-2.5 text-[var(--accent-text)]">
          <Lock className="h-5 w-5" />
          <span className="font-display-heading text-lg font-bold uppercase tracking-wider">
            {siteConfig.name}
          </span>
        </div>

        <h1 className="mt-4 text-2xl font-bold text-[var(--text-primary)]">
          {setupRequired ? t('claimTitle') : t('title')}
        </h1>
        <p className="mt-2 text-sm text-[var(--text-secondary)]">
          {setupRequired ? t('claimSubtitle') : t('subtitle')}
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <Input
            type="password"
            label={t('passwordLabel')}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            autoFocus
          />

          {error && (
            <p
              role="alert"
              className="rounded-lg border border-red-500/40 bg-red-500/10 px-3 py-2 text-xs font-medium text-red-500"
            >
              {error}
            </p>
          )}

          <Button type="submit" size="lg" className="w-full" disabled={loading}>
            {loading ? t('signingIn') : setupRequired ? t('claimButton') : t('submit')}
          </Button>
        </form>

        <div className="mt-6 border-t border-[var(--border-hairline)] pt-4 text-center">
          <Link
            href="/"
            className="text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)]"
          >
            {t('backToSite')}
          </Link>
        </div>
      </div>
    </div>
  );
}
