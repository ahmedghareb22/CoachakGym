'use client';

import { useState } from 'react';
import { Check, CheckCircle2, Minus } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { planAddons, planTiers } from '@/data/plans';
import { branches } from '@/data/branches';
import { formatCurrency } from '@/lib/formatters';
import { pickLocalized } from '@/lib/utils';
import type { Locale, PlanTier } from '@/types';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

const joinSchema = z.object({
  fullName: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(6),
  branchId: z.string().min(2),
});

type JoinValues = z.infer<typeof joinSchema>;

export function PlansShowcase() {
  const locale = useLocale() as Locale;
  const t = useTranslations('plans');

  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');
  const [selectedPlanCode, setSelectedPlanCode] = useState<PlanTier['code']>('pro');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<JoinValues>({
    resolver: zodResolver(joinSchema),
    defaultValues: {
      branchId: branches[0].id,
    },
  });

  const onSubmit = async (values: JoinValues) => {
    setSubmitting(true);
    try {
      const res = await fetch('/api/join', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...values,
          planCode: selectedPlanCode,
          billingCycle,
        }),
      });
      const data = await res.json();
      if (res.ok && data.membershipRef) {
        setSubmittedRef(data.membershipRef);
        reset();
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-20">
      {/* Billing Toggle */}
      <div className="flex justify-center">
        <div
          role="group"
          aria-label="Billing cycle"
          className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1"
        >
          <button
            type="button"
            onClick={() => setBillingCycle('monthly')}
            className={`rounded-md px-5 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              billingCycle === 'monthly'
                ? 'bg-[var(--accent-primary)] text-[var(--accent-ink)]'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            {t('monthly')}
          </button>
          <button
            type="button"
            onClick={() => setBillingCycle('yearly')}
            className={`rounded-md px-5 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              billingCycle === 'yearly'
                ? 'bg-[var(--accent-primary)] text-[var(--accent-ink)]'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            {t('yearly')}
          </button>
        </div>
      </div>

      {/* Pricing Cards */}
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {planTiers.map((tier) => {
          const price = billingCycle === 'yearly' ? tier.yearlyPrice : tier.monthlyPrice;
          const isSelected = selectedPlanCode === tier.code;

          return (
            <article
              key={tier.id}
              className={`flex flex-col justify-between rounded-xl border p-6 transition-colors ${
                tier.recommended || isSelected
                  ? 'border-[var(--accent-primary)] bg-[var(--bg-surface-elevated)]'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-surface)]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-display-heading text-2xl font-bold uppercase text-[var(--text-primary)]">
                    {pickLocalized(tier.name, locale)}
                  </h2>
                  {tier.recommended && (
                    <span className="text-xs font-bold uppercase text-[var(--accent-text)]">
                      {t('recommended')}
                    </span>
                  )}
                </div>

                <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {pickLocalized(tier.tagline, locale)}
                </p>

                <div className="mt-6 flex items-baseline gap-1.5">
                  <span className="font-display-heading text-4xl font-extrabold tabular-nums text-[var(--text-primary)]">
                    {formatCurrency(price, locale)}
                  </span>
                  <span className="text-xs text-[var(--text-muted)]">
                    {tier.code === 'day-pass' ? t('perDay') : t('perMonth')}
                  </span>
                </div>

                <ul className="mt-6 space-y-2.5 border-t border-[var(--border-hairline)] pt-5">
                  {tier.features.map((feat) => (
                    <li
                      key={feat.en}
                      className="flex items-start gap-2 text-xs leading-relaxed text-[var(--text-secondary)]"
                    >
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-text)]" />
                      <span>{pickLocalized(feat, locale)}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a href="#join" className="mt-6 block">
                <Button
                  className="w-full"
                  variant={isSelected ? 'primary' : 'outline'}
                  onClick={() => setSelectedPlanCode(tier.code)}
                >
                  {t('selectPlan')}
                </Button>
              </a>
            </article>
          );
        })}
      </div>

      {/* Comparison Table */}
      <section className="space-y-6">
        <h2 className="font-display-heading text-3xl font-bold uppercase text-[var(--text-primary)]">
          {t('comparisonTitle')}
        </h2>
        <div className="overflow-x-auto rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
          <table className="w-full min-w-[640px] text-start text-sm">
            <thead>
              <tr className="border-b border-[var(--border-hairline)] text-xs uppercase text-[var(--text-muted)]">
                <th className="p-4 text-start font-semibold">Feature</th>
                {planTiers.map((tier) => (
                  <th key={tier.id} className="p-4 text-start font-semibold">
                    {pickLocalized(tier.name, locale)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-hairline)]">
              <tr>
                <td className="p-4 font-medium text-[var(--text-primary)]">
                  {locale === 'ar' ? 'دخول الفروع' : 'Club Access'}
                </td>
                {planTiers.map((tier) => (
                  <td key={tier.id} className="p-4 text-[var(--text-secondary)]">
                    {pickLocalized(tier.limits.clubAccess, locale)}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-medium text-[var(--text-primary)]">
                  {locale === 'ar' ? 'الحصص الجماعية' : 'Studio Classes'}
                </td>
                {planTiers.map((tier) => (
                  <td key={tier.id} className="p-4 text-[var(--text-secondary)]">
                    {pickLocalized(tier.limits.classesPerMonth, locale)}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-medium text-[var(--text-primary)]">
                  {locale === 'ar' ? 'أجنحة الاستشفاء' : 'Contrast Recovery Suite'}
                </td>
                {planTiers.map((tier) => (
                  <td key={tier.id} className="p-4">
                    {tier.limits.recoverySuite ? (
                      <Check className="h-4 w-4 text-[var(--accent-text)]" />
                    ) : (
                      <Minus className="h-4 w-4 text-[var(--text-muted)]" />
                    )}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-medium text-[var(--text-primary)]">
                  {locale === 'ar' ? 'التدريب الشخصي' : 'Personal Coaching'}
                </td>
                {planTiers.map((tier) => (
                  <td key={tier.id} className="p-4 text-[var(--text-secondary)]">
                    {pickLocalized(tier.limits.personalCoaching, locale)}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-medium text-[var(--text-primary)]">
                  {locale === 'ar' ? 'دعوات الضيوف / شهر' : 'Guest Passes / mo'}
                </td>
                {planTiers.map((tier) => (
                  <td key={tier.id} className="p-4 font-mono tabular-nums text-[var(--text-secondary)]">
                    {tier.limits.guestPasses}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Optional Add-ons */}
      <section className="space-y-6">
        <h2 className="font-display-heading text-3xl font-bold uppercase text-[var(--text-primary)]">
          {t('addonsTitle')}
        </h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {planAddons.map((addon) => (
            <div
              key={addon.id}
              className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6"
            >
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="font-semibold text-[var(--text-primary)]">
                  {pickLocalized(addon.name, locale)}
                </h3>
                <span className="font-mono text-sm font-bold tabular-nums text-[var(--accent-text)]">
                  +{formatCurrency(addon.monthlyPrice, locale)}
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                {pickLocalized(addon.description, locale)}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Join Form */}
      <section
        id="join"
        className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 sm:p-10"
      >
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="font-display-heading text-3xl font-bold uppercase text-[var(--text-primary)]">
              {t('joinTitle')}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
              {t('joinSubtitle')}
            </p>
            <div className="mt-6 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 text-xs text-[var(--text-secondary)]">
              Selected tier:{' '}
              <strong className="uppercase text-[var(--accent-text)]">{selectedPlanCode}</strong> ·{' '}
              <span className="uppercase">{billingCycle}</span>
            </div>
          </div>

          <div className="lg:col-span-7">
            {submittedRef ? (
              <div className="flex flex-col items-start gap-3 py-6">
                <CheckCircle2 className="h-9 w-9 text-[var(--accent-text)]" />
                <h3 className="text-xl font-bold text-[var(--text-primary)]">{t('joinSuccess')}</h3>
                <p className="font-mono text-sm font-bold text-[var(--accent-text)]">
                  #{submittedRef}
                </p>
                <p className="text-sm text-[var(--text-secondary)]">{t('joinSuccessCopy')}</p>
                <Button variant="outline" onClick={() => setSubmittedRef(null)} className="mt-2">
                  Submit Another Request
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4 sm:grid-cols-2">
                <Input
                  label={locale === 'ar' ? 'الاسم الكامل' : 'Full Name'}
                  error={errors.fullName ? 'Required' : undefined}
                  {...register('fullName')}
                />
                <Input
                  type="email"
                  label={locale === 'ar' ? 'البريد الإلكتروني' : 'Email Address'}
                  error={errors.email ? 'Valid email required' : undefined}
                  {...register('email')}
                />
                <Input
                  label={locale === 'ar' ? 'رقم الهاتف' : 'Phone Number'}
                  error={errors.phone ? 'Required' : undefined}
                  {...register('phone')}
                />
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold tracking-wide text-[var(--text-secondary)]">
                    {locale === 'ar' ? 'الفرع المفضل' : 'Preferred Branch'}
                  </label>
                  <select
                    {...register('branchId')}
                    className="h-11 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 text-sm text-[var(--text-primary)]"
                  >
                    {branches.map((b) => (
                      <option key={b.id} value={b.id}>
                        {pickLocalized(b.name, locale)}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2 pt-2">
                  <Button type="submit" size="lg" disabled={submitting} className="w-full sm:w-auto">
                    {t('selectPlan')}
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
