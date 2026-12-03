'use client';

import Image from 'next/image';
import { Check } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { SITE_IMAGES } from '@/data/assets';
import { faqItems } from '@/data/faq';
import { trainers } from '@/data/trainers';
import { pickLocalized } from '@/lib/utils';
import type { Locale } from '@/types';
import { Accordion } from '@/components/ui/Accordion';

export function AboutShowcase() {
  const locale = useLocale() as Locale;
  const t = useTranslations('about');

  const timeline = [
    {
      year: '2022',
      title: locale === 'ar' ? 'افتتاح فرع وسط المدينة' : 'Downtown Flagship Opens',
      copy:
        locale === 'ar'
          ? 'انطلقت الصالة الأولى باثنتي عشرة منصة أولمبية ومضمار سرعة بطول ٤٠ متراً.'
          : 'Launched our first 18,500 sq ft industrial concrete strength nave in the Arts District.',
    },
    {
      year: '2024',
      title: locale === 'ar' ? 'إطلاق مختبر ويست سايد' : 'Westside Performance Lab',
      copy:
        locale === 'ar'
          ? 'أضفنا قياسات الميكانيكا الحيوية وبرامج إعادة تشكيل الجسم.'
          : 'Introduced VO2 metabolic testing, movement screening, and infrared mobility rooms.',
    },
    {
      year: '2026',
      title: locale === 'ar' ? 'نادي المارينا والتعافي' : 'Marina Recovery Club',
      copy:
        locale === 'ar'
          ? 'افتتاح ثالث فروعنا مع أحواض التبريد البازلتية وتراس التدريب المفتوح.'
          : 'Opened our waterfront club featuring dual basalt cold plunges and cedar dry saunas.',
    },
  ];

  const rules = t.raw('rulesList') as string[];
  const amenities = t.raw('amenities') as string[];

  return (
    <div className="space-y-20">
      {/* Mission + Timeline */}
      <section className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="font-display-heading text-3xl font-bold uppercase text-[var(--text-primary)]">
            {t('missionTitle')}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
            {t('missionCopy')}
          </p>
        </div>

        <div className="space-y-4 lg:col-span-7">
          <h2 className="font-display-heading text-3xl font-bold uppercase text-[var(--text-primary)]">
            {t('timelineTitle')}
          </h2>
          <div className="divide-y divide-[var(--border-hairline)] rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
            {timeline.map((step) => (
              <div key={step.year} className="grid gap-3 p-6 sm:grid-cols-12">
                <span className="font-mono text-lg font-bold tabular-nums text-[var(--accent-text)] sm:col-span-3">
                  {step.year}
                </span>
                <div className="sm:col-span-9">
                  <h3 className="text-base font-bold text-[var(--text-primary)]">{step.title}</h3>
                  <p className="mt-1 text-sm text-[var(--text-secondary)]">{step.copy}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Facilities */}
      <section className="space-y-6">
        <h2 className="font-display-heading text-3xl font-bold uppercase text-[var(--text-primary)]">
          {t('facilitiesTitle')}
        </h2>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-[var(--border-hairline)]">
            <Image
              src={SITE_IMAGES.strength}
              alt={locale === 'ar' ? 'منطقة القوة والأوزان الحرة' : 'Strength and conditioning floor'}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              referrerPolicy="no-referrer"
              className="object-cover"
            />
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-[var(--border-hairline)]">
            <Image
              src={SITE_IMAGES.recovery}
              alt={locale === 'ar' ? 'أجنحة الساونا وحمامات الثلج' : 'Cold plunge and cedar sauna suite'}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              referrerPolicy="no-referrer"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Coaching Roster Summary */}
      <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {trainers.map((tr) => (
          <div
            key={tr.id}
            className="overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]"
          >
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#141418]">
              <Image
                src={SITE_IMAGES[tr.photoKey ?? 'trainer']}
                alt={pickLocalized(tr.name, locale)}
                fill
                sizes="(max-width: 768px) 100vw, 25vw"
                referrerPolicy="no-referrer"
                className="object-cover object-top"
              />
            </div>
            <div className="p-6">
              <p className="text-xs font-semibold text-[var(--accent-text)]">
                {pickLocalized(tr.role, locale)}
              </p>
              <h3 className="mt-1 text-lg font-bold text-[var(--text-primary)]">
                {pickLocalized(tr.name, locale)}
              </h3>
              <p className="mt-2 text-xs text-[var(--text-muted)]">
                {tr.certifications.join(' · ')}
              </p>
              <p className="mt-3 text-xs leading-relaxed text-[var(--text-secondary)]">
                {pickLocalized(tr.bio, locale)}
              </p>
            </div>
          </div>
        ))}
      </section>

      {/* Amenities & Rules */}
      <section id="rules" className="grid gap-10 lg:grid-cols-2">
        <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 sm:p-8">
          <h2 className="font-display-heading text-2xl font-bold uppercase text-[var(--text-primary)]">
            {t('amenitiesTitle')}
          </h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {amenities.map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm text-[var(--text-secondary)]">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-text)]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 sm:p-8">
          <h2 className="font-display-heading text-2xl font-bold uppercase text-[var(--text-primary)]">
            {t('hoursTitle')}
          </h2>
          <ul className="mt-5 space-y-3">
            {rules.map((rule, idx) => (
              <li key={rule} className="text-sm leading-relaxed text-[var(--text-secondary)]">
                <span className="font-mono font-bold text-[var(--accent-text)]">
                  0{idx + 1}.
                </span>{' '}
                {rule}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="space-y-6">
        <h2 className="font-display-heading text-3xl font-bold uppercase text-[var(--text-primary)]">
          {t('faqTitle')}
        </h2>
        <Accordion
          items={faqItems.map((item) => ({
            id: item.id,
            question: pickLocalized(item.question, locale),
            answer: pickLocalized(item.answer, locale),
          }))}
        />
      </section>
    </div>
  );
}
