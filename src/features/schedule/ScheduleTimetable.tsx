'use client';

import { useMemo, useState } from 'react';
import { CalendarPlus } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { gymClasses } from '@/data/classes';
import { branches } from '@/data/branches';
import { trainers } from '@/data/trainers';
import { formatTime24ToDisplay } from '@/lib/formatters';
import { pickLocalized } from '@/lib/utils';
import type { GymClass, Locale } from '@/types';
import { Tabs } from '@/components/ui/Tabs';

type DisciplineFilter = 'all' | GymClass['discipline'];

function downloadClassIcs(cls: GymClass, locale: Locale) {
  const title = pickLocalized(cls.title, locale);
  const desc = pickLocalized(cls.description, locale);
  const branch = branches.find((b) => b.id === cls.branchId);
  const location = branch ? pickLocalized(branch.address, locale) : 'Coachak Club';

  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Coachak//Schedule//EN',
    'BEGIN:VEVENT',
    `UID:${cls.id}@coachak.club`,
    'DTSTAMP:20261201T080000Z',
    'DTSTART:20261207T070000Z',
    'DTEND:20261207T080000Z',
    `SUMMARY:${title} — Coachak`,
    `DESCRIPTION:${desc}`,
    `LOCATION:${location}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = `${cls.slug}.ics`;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}

export function ScheduleTimetable() {
  const locale = useLocale() as Locale;
  const t = useTranslations('plans');

  const [discipline, setDiscipline] = useState<DisciplineFilter>('all');
  const [branchFilter, setBranchFilter] = useState<string>('all');

  const filtered = useMemo(() => {
    return gymClasses.filter((cls) => {
      if (discipline !== 'all' && cls.discipline !== discipline) return false;
      if (branchFilter !== 'all' && cls.branchId !== branchFilter) return false;
      return true;
    });
  }, [discipline, branchFilter]);

  return (
    <section id="schedule" className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 className="font-display-heading text-3xl font-bold uppercase text-[var(--text-primary)]">
          {t('scheduleTitle')}
        </h2>

        <select
          value={branchFilter}
          onChange={(e) => setBranchFilter(e.target.value)}
          aria-label="Filter schedule by branch"
          className="h-10 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 text-xs font-semibold text-[var(--text-primary)]"
        >
          <option value="all">{locale === 'ar' ? 'جميع الفروع' : 'All Branches'}</option>
          {branches.map((b) => (
            <option key={b.id} value={b.id}>
              {pickLocalized(b.name, locale)}
            </option>
          ))}
        </select>
      </div>

      <Tabs<DisciplineFilter>
        value={discipline}
        onChange={setDiscipline}
        options={[
          { value: 'all', label: locale === 'ar' ? 'الكل' : 'All' },
          { value: 'strength', label: locale === 'ar' ? 'قوة' : 'Strength' },
          { value: 'cardio', label: locale === 'ar' ? 'لياقة' : 'Cardio' },
          { value: 'boxing', label: locale === 'ar' ? 'ملاكمة' : 'Boxing' },
          { value: 'yoga', label: locale === 'ar' ? 'يوغا' : 'Yoga' },
          { value: 'recovery', label: locale === 'ar' ? 'استشفاء' : 'Recovery' },
        ]}
      />

      <div className="divide-y divide-[var(--border-hairline)] rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
        {filtered.map((cls) => {
          const trainer = trainers.find((tr) => tr.id === cls.trainerId);
          const branch = branches.find((br) => br.id === cls.branchId);
          const spotsLeft = cls.spotsTotal - cls.spotsTaken;

          return (
            <div
              key={cls.id}
              className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center"
            >
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-muted)]">
                  <span className="font-mono font-bold text-[var(--accent-text)]">
                    {cls.dayOfWeek} · {formatTime24ToDisplay(cls.startTime, locale)}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{cls.durationMinutes} min</span>
                  <span aria-hidden="true">·</span>
                  <span>{branch ? pickLocalized(branch.district, locale) : ''}</span>
                </div>
                <h3 className="text-base font-bold text-[var(--text-primary)]">
                  {pickLocalized(cls.title, locale)}
                </h3>
                <p className="text-xs text-[var(--text-secondary)]">
                  {trainer ? pickLocalized(trainer.name, locale) : ''} · {spotsLeft}{' '}
                  {locale === 'ar' ? 'مقاعد متبقية' : 'spots open'}
                </p>
              </div>

              <button
                type="button"
                onClick={() => downloadClassIcs(cls, locale)}
                className="inline-flex h-9 items-center gap-2 rounded-md border border-[var(--border-strong)] px-3.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-surface-elevated)] cursor-pointer whitespace-nowrap self-start sm:self-center"
              >
                <CalendarPlus className="h-4 w-4 text-[var(--accent-text)]" />
                <span>{locale === 'ar' ? 'أضف للتقويم' : 'Add to Calendar'}</span>
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}
