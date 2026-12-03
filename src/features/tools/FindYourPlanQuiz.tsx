'use client';

import { useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { planTiers } from '@/data/plans';
import { formatCurrency } from '@/lib/formatters';
import { pickLocalized } from '@/lib/utils';
import type { Locale, PlanTier } from '@/types';

export function FindYourPlanQuiz() {
  const locale = useLocale() as Locale;
  const t = useTranslations('plans');

  const [sessionsPerWeek, setSessionsPerWeek] = useState<'1' | '2-3' | '4+'>('4+');
  const [wantsRecovery, setWantsRecovery] = useState<'yes' | 'no'>('yes');
  const [wantsPrivateCoach, setWantsPrivateCoach] = useState<'yes' | 'no'>('no');

  let recommendedCode: PlanTier['code'] = 'basic';
  if (sessionsPerWeek === '1') {
    recommendedCode = 'day-pass';
  } else if (wantsPrivateCoach === 'yes') {
    recommendedCode = 'elite';
  } else if (wantsRecovery === 'yes' || sessionsPerWeek === '4+') {
    recommendedCode = 'pro';
  }

  const matchedTier = planTiers.find((p) => p.code === recommendedCode) ?? planTiers[2];

  return (
    <section className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 sm:p-8">
      <h2 className="font-display-heading text-3xl font-bold uppercase text-[var(--text-primary)]">
        {t('quizTitle')}
      </h2>

      <div className="mt-6 grid gap-8 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-7">
          <div>
            <p className="text-xs font-semibold uppercase text-[var(--text-muted)]">
              {locale === 'ar' ? '١. عدد الحصص الأسبوعية' : '01. Weekly Training Cadence'}
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {(['1', '2-3', '4+'] as const).map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setSessionsPerWeek(opt)}
                  className={`rounded-md border px-4 py-2 text-xs font-semibold cursor-pointer ${
                    sessionsPerWeek === opt
                      ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-[var(--accent-ink)]'
                      : 'border-[var(--border-strong)] text-[var(--text-primary)]'
                  }`}
                >
                  {opt} {locale === 'ar' ? 'أيام / أسبوع' : 'days / week'}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase text-[var(--text-muted)]">
              {locale === 'ar' ? '٢. هل تفضل استخدام الساونا وحمامات الثلج؟' : '02. Contrast Recovery Suite (Plunge & Sauna)?'}
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {(['yes', 'no'] as const).map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setWantsRecovery(opt)}
                  className={`rounded-md border px-4 py-2 text-xs font-semibold cursor-pointer ${
                    wantsRecovery === opt
                      ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-[var(--accent-ink)]'
                      : 'border-[var(--border-strong)] text-[var(--text-primary)]'
                  }`}
                >
                  {opt === 'yes' ? (locale === 'ar' ? 'نعم' : 'Yes, Essential') : locale === 'ar' ? 'لا' : 'Floor Only'}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase text-[var(--text-muted)]">
              {locale === 'ar' ? '٣. هل ترغب في تدريب فردي شهري؟' : '03. Dedicated 1-on-1 Coaching Sessions?'}
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {(['yes', 'no'] as const).map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setWantsPrivateCoach(opt)}
                  className={`rounded-md border px-4 py-2 text-xs font-semibold cursor-pointer ${
                    wantsPrivateCoach === opt
                      ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-[var(--accent-ink)]'
                      : 'border-[var(--border-strong)] text-[var(--text-primary)]'
                  }`}
                >
                  {opt === 'yes' ? (locale === 'ar' ? 'نعم' : 'Yes, 4x Monthly') : locale === 'ar' ? 'تدريب حر / حصص' : 'Classes & Open Floor'}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-xl border border-[var(--accent-primary)] bg-[var(--bg-surface-elevated)] p-6 lg:col-span-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[var(--accent-text)]">
              {locale === 'ar' ? 'الباقة المرشحة لك' : 'Matched Membership'}
            </p>
            <h3 className="font-display-heading mt-2 text-3xl font-extrabold uppercase text-[var(--text-primary)]">
              {pickLocalized(matchedTier.name, locale)}
            </h3>
            <p className="mt-2 text-sm text-[var(--text-secondary)]">
              {pickLocalized(matchedTier.tagline, locale)}
            </p>
          </div>
          <div className="mt-6 border-t border-[var(--border-hairline)] pt-4">
            <span className="font-mono text-2xl font-bold tabular-nums text-[var(--text-primary)]">
              {formatCurrency(matchedTier.monthlyPrice, locale)}
            </span>
            <span className="ms-1 text-xs text-[var(--text-muted)]">
              {matchedTier.code === 'day-pass' ? t('perDay') : t('perMonth')}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
