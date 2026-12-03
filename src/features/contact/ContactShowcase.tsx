'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import { CheckCircle2, Mail, MessageCircle, Phone } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { branches } from '@/data/branches';
import { siteConfig } from '@/data/site.config';
import type { Locale } from '@/types';
import { Button } from '@/components/ui/Button';
import { ClientErrorBoundary } from '@/components/ui/ClientErrorBoundary';
import { Input } from '@/components/ui/Input';
import { retryImport } from '@/lib/retryImport';

const DynamicMap = dynamic(
  () =>
    retryImport(() => import('@/features/locations/LeafletMap').then((m) => m.LeafletMap), 3, 450),
  { ssr: false }
);

const contactSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(6),
  topic: z.string().min(2),
  message: z.string().min(5),
});

type ContactValues = z.infer<typeof contactSchema>;

export function ContactShowcase() {
  const locale = useLocale() as Locale;
  const t = useTranslations('contact');

  const [selectedBranchId, setSelectedBranchId] = useState(branches[0].id);
  const [sentRef, setSentRef] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      topic: 'Free 3-Day Trial',
    },
  });

  const onSubmit = async (values: ContactValues) => {
    setSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      const data = await res.json();
      if (res.ok && data.referenceId) {
        setSentRef(data.referenceId);
        reset();
      }
    } finally {
      setSubmitting(false);
    }
  };

  const infoCards = [
    { title: t('freeTrialTitle'), copy: t('freeTrialCopy') },
    { title: t('corporateTitle'), copy: t('corporateCopy') },
    { title: t('careersTitle'), copy: t('careersCopy') },
    { title: t('referralTitle'), copy: t('referralCopy') },
  ];

  return (
    <div className="space-y-16">
      <div className="grid gap-10 lg:grid-cols-12">
        {/* Form */}
        <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 sm:p-8 lg:col-span-7">
          <h2 className="font-display-heading text-3xl font-bold uppercase text-[var(--text-primary)]">
            {t('formTitle')}
          </h2>

          {sentRef ? (
            <div className="mt-6 flex flex-col items-start gap-3 py-6">
              <CheckCircle2 className="h-9 w-9 text-[var(--accent-text)]" />
              <h3 className="text-xl font-bold text-[var(--text-primary)]">{t('sentTitle')}</h3>
              <p className="font-mono text-sm font-bold text-[var(--accent-text)]">#{sentRef}</p>
              <p className="text-sm text-[var(--text-secondary)]">{t('sentCopy')}</p>
              <Button variant="outline" onClick={() => setSentRef(null)} className="mt-2">
                {t('send')}
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="mt-6 grid gap-4 sm:grid-cols-2">
              <Input label={t('name')} error={errors.name ? 'Required' : undefined} {...register('name')} />
              <Input
                type="email"
                label={t('email')}
                error={errors.email ? 'Valid email required' : undefined}
                {...register('email')}
              />
              <Input label={t('phone')} error={errors.phone ? 'Required' : undefined} {...register('phone')} />
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold tracking-wide text-[var(--text-secondary)]">
                  {t('topic')}
                </label>
                <select
                  {...register('topic')}
                  className="h-11 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 text-sm text-[var(--text-primary)]"
                >
                  <option value="Free 3-Day Trial">{t('freeTrialTitle')}</option>
                  <option value="Corporate Wellness">{t('corporateTitle')}</option>
                  <option value="Coaching Careers">{t('careersTitle')}</option>
                  <option value="Member Referral">{t('referralTitle')}</option>
                </select>
              </div>
              <div className="sm:col-span-2 flex flex-col gap-1.5">
                <label className="text-xs font-semibold tracking-wide text-[var(--text-secondary)]">
                  {t('message')}
                </label>
                <textarea
                  rows={4}
                  {...register('message')}
                  className="w-full rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] p-3.5 text-sm text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
                />
                {errors.message && <p className="text-xs text-red-500">Required</p>}
              </div>
              <div className="sm:col-span-2 pt-2">
                <Button type="submit" size="lg" disabled={submitting} className="w-full sm:w-auto">
                  {t('send')}
                </Button>
              </div>
            </form>
          )}
        </div>

        {/* Direct Desk Channels */}
        <div className="flex flex-col justify-between gap-6 lg:col-span-5">
          <div className="space-y-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6">
            <a
              href={`tel:${siteConfig.phone}`}
              dir="ltr"
              className="flex items-center gap-3 text-sm font-semibold text-[var(--text-primary)] hover:text-[var(--accent-text)]"
            >
              <Phone className="h-4 w-4 text-[var(--accent-text)]" />
              <span className="tabular-nums">{siteConfig.phone}</span>
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              className="flex items-center gap-3 text-sm font-semibold text-[var(--text-primary)] hover:text-[var(--accent-text)]"
            >
              <Mail className="h-4 w-4 shrink-0 text-[var(--accent-text)]" />
              <span className="min-w-0 break-all">{siteConfig.email}</span>
            </a>
            <a
              href={`https://wa.me/${siteConfig.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-md bg-[var(--accent-primary)] px-4 text-xs font-bold uppercase text-[var(--accent-ink)]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>{t('whatsappCta')}</span>
            </a>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {infoCards.map((card) => (
              <div
                key={card.title}
                className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5"
              >
                <h3 className="text-sm font-bold text-[var(--text-primary)]">{card.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {card.copy}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Embedded Map */}
      <ClientErrorBoundary fallback={null}>
        <DynamicMap
          branches={branches}
          selectedBranchId={selectedBranchId}
          onSelectBranch={setSelectedBranchId}
          locale={locale}
        />
      </ClientErrorBoundary>
    </div>
  );
}
