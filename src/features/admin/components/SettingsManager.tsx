'use client';

import { useState } from 'react';
import { BellRing, CheckCircle2, ShieldCheck } from 'lucide-react';
import { useTranslations } from 'next-intl';
import {
  saveAdminSettingsAction,
  sendTestTelegramNotificationAction,
} from '@/features/admin/actions';
import type { EnvStatusItem } from '@/lib/env';
import type { AdminSettings } from '@/types';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

interface SettingsManagerProps {
  initialSettings: AdminSettings;
  envStatus: EnvStatusItem[];
}

export function SettingsManager({ initialSettings, envStatus }: SettingsManagerProps) {
  const t = useTranslations('admin.settings');
  const [telegramEnabled, setTelegramEnabled] = useState(initialSettings.telegramEnabled);
  const [shippingFee, setShippingFee] = useState(String(initialSettings.shippingFee));
  const [adminWhatsapp, setAdminWhatsapp] = useState(initialSettings.adminWhatsapp);
  const [saving, setSaving] = useState(false);
  const [testing, setTesting] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    setToast(null);
    const res = await saveAdminSettingsAction({
      telegramEnabled,
      shippingFee: Number(shippingFee) || 0,
      adminWhatsapp,
    });
    setSaving(false);
    if (!res.ok) {
      setError(res.error ?? 'Failed to save settings.');
      return;
    }
    setToast(t('savedToast'));
  };

  const handleTestTelegram = async () => {
    setTesting(true);
    setError(null);
    setToast(null);
    const res = await sendTestTelegramNotificationAction();
    setTesting(false);
    if (!res.ok) {
      setError(res.error ?? 'Telegram test failed.');
      return;
    }
    setToast(t('testSuccess'));
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display-heading text-3xl font-extrabold uppercase tracking-tight">
          {t('title')}
        </h1>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">{t('subtitle')}</p>
      </div>

      {toast && (
        <div className="flex items-center gap-2 rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-4 py-2.5 text-xs font-medium text-emerald-400">
          <CheckCircle2 className="h-4 w-4" />
          <span>{toast}</span>
        </div>
      )}
      {error && (
        <p className="rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-2.5 text-xs font-medium text-red-500">
          {error}
        </p>
      )}

      <div className="grid gap-6 lg:grid-cols-2">
        <form
          onSubmit={handleSave}
          className="space-y-5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-6"
        >
          <label className="flex cursor-pointer items-start justify-between gap-4 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4">
            <div>
              <p className="text-sm font-bold text-[var(--text-primary)]">{t('telegramToggle')}</p>
              <p className="mt-1 text-xs text-[var(--text-secondary)]">{t('telegramDesc')}</p>
            </div>
            <input
              type="checkbox"
              checked={telegramEnabled}
              onChange={(e) => setTelegramEnabled(e.target.checked)}
              className="mt-1 h-5 w-5 accent-[var(--accent-primary)]"
            />
          </label>

          <Input
            label={t('shippingFee')}
            type="number"
            min="0"
            step="0.5"
            value={shippingFee}
            onChange={(e) => setShippingFee(e.target.value)}
            required
          />

          <Input
            label={t('adminWhatsapp')}
            value={adminWhatsapp}
            onChange={(e) => setAdminWhatsapp(e.target.value)}
            required
          />

          <div className="flex flex-wrap gap-3 pt-2">
            <Button type="submit" disabled={saving}>
              {saving ? t('saving') : t('saveSettings')}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={handleTestTelegram}
              disabled={testing}
            >
              <BellRing className="h-4 w-4" />
              <span>{testing ? t('testing') : t('testTelegram')}</span>
            </Button>
          </div>
        </form>

        <section className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-6">
          <div className="mb-4 flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-[var(--accent-text)]" />
            <h2 className="text-base font-bold">{t('envTitle')}</h2>
          </div>
          <div className="divide-y divide-[var(--border-hairline)]">
            {envStatus.map((item) => (
              <div key={item.key} className="flex items-center justify-between py-2.5 text-xs">
                <div>
                  <p className="font-mono font-semibold text-[var(--text-primary)]">{item.key}</p>
                  <p className="text-[var(--text-muted)]">{item.requiredFor}</p>
                </div>
                <span
                  className={`rounded border px-2 py-0.5 text-[11px] font-semibold ${
                    item.configured
                      ? 'border-emerald-500/30 bg-emerald-500/15 text-emerald-400'
                      : 'border-amber-500/30 bg-amber-500/15 text-amber-400'
                  }`}
                >
                  {item.configured ? t('configured') : t('missing')}
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
