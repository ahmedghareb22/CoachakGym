'use client';

import { useState } from 'react';
import { useLocale } from 'next-intl';
import type { Locale } from '@/types';
import { Tabs } from '@/components/ui/Tabs';

type CalcTab = '1rm' | 'bmi' | 'calories';

export function Calculators() {
  const locale = useLocale() as Locale;
  const [tab, setTab] = useState<CalcTab>('1rm');

  // 1RM state
  const [liftWeight, setLiftWeight] = useState(100);
  const [liftReps, setLiftReps] = useState(5);

  // BMI & TDEE state
  const [weightKg, setWeightKg] = useState(76);
  const [heightCm, setHeightCm] = useState(178);
  const [age, setAge] = useState(29);
  const [activityMult, setActivityMult] = useState(1.55);

  const estimated1RM = Math.round(liftWeight * (1 + liftReps / 30));
  const bmi = (weightKg / Math.pow(heightCm / 100, 2)).toFixed(1);
  const bmr = 10 * weightKg + 6.25 * heightCm - 5 * age + 5;
  const tdee = Math.round(bmr * activityMult);

  return (
    <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h3 className="font-display-heading text-2xl font-bold uppercase text-[var(--text-primary)]">
          {locale === 'ar' ? 'حاسبات الأداء الرياضي' : 'Performance Calculators'}
        </h3>
        <Tabs<CalcTab>
          value={tab}
          onChange={setTab}
          options={[
            { value: '1rm', label: '1RM' },
            { value: 'bmi', label: 'BMI' },
            { value: 'calories', label: locale === 'ar' ? 'السعرات' : 'Calories' },
          ]}
        />
      </div>

      {tab === '1rm' && (
        <div className="mt-6 grid gap-5 sm:grid-cols-3">
          <label className="flex flex-col gap-1.5 text-xs font-semibold text-[var(--text-secondary)]">
            <span>{locale === 'ar' ? 'الوزن المرفوع (كجم)' : 'Load (kg)'}</span>
            <input
              type="number"
              min={10}
              max={400}
              value={liftWeight}
              onChange={(e) => setLiftWeight(Number(e.target.value) || 0)}
              className="h-11 rounded-md border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 font-mono text-sm text-[var(--text-primary)]"
            />
          </label>
          <label className="flex flex-col gap-1.5 text-xs font-semibold text-[var(--text-secondary)]">
            <span>{locale === 'ar' ? 'التكرارات' : 'Reps Completed'}</span>
            <input
              type="number"
              min={1}
              max={15}
              value={liftReps}
              onChange={(e) => setLiftReps(Number(e.target.value) || 1)}
              className="h-11 rounded-md border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 font-mono text-sm text-[var(--text-primary)]"
            />
          </label>
          <div className="flex flex-col justify-center rounded-lg bg-[var(--bg-surface-elevated)] p-4">
            <span className="text-xs text-[var(--text-muted)]">
              {locale === 'ar' ? 'الحد الأقصى المتوقع (1RM)' : 'Estimated 1-Rep Max'}
            </span>
            <span className="font-mono text-2xl font-bold tabular-nums text-[var(--accent-text)]">
              {estimated1RM} kg
            </span>
          </div>
        </div>
      )}

      {tab === 'bmi' && (
        <div className="mt-6 grid gap-5 sm:grid-cols-3">
          <label className="flex flex-col gap-1.5 text-xs font-semibold text-[var(--text-secondary)]">
            <span>{locale === 'ar' ? 'الوزن (كجم)' : 'Weight (kg)'}</span>
            <input
              type="number"
              min={35}
              max={200}
              value={weightKg}
              onChange={(e) => setWeightKg(Number(e.target.value) || 60)}
              className="h-11 rounded-md border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 font-mono text-sm text-[var(--text-primary)]"
            />
          </label>
          <label className="flex flex-col gap-1.5 text-xs font-semibold text-[var(--text-secondary)]">
            <span>{locale === 'ar' ? 'الطول (سم)' : 'Height (cm)'}</span>
            <input
              type="number"
              min={120}
              max={225}
              value={heightCm}
              onChange={(e) => setHeightCm(Number(e.target.value) || 170)}
              className="h-11 rounded-md border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 font-mono text-sm text-[var(--text-primary)]"
            />
          </label>
          <div className="flex flex-col justify-center rounded-lg bg-[var(--bg-surface-elevated)] p-4">
            <span className="text-xs text-[var(--text-muted)]">
              {locale === 'ar' ? 'مؤشر كتلة الجسم' : 'Body Mass Index'}
            </span>
            <span className="font-mono text-2xl font-bold tabular-nums text-[var(--accent-text)]">
              {bmi}
            </span>
          </div>
        </div>
      )}

      {tab === 'calories' && (
        <div className="mt-6 grid gap-5 sm:grid-cols-3">
          <label className="flex flex-col gap-1.5 text-xs font-semibold text-[var(--text-secondary)]">
            <span>{locale === 'ar' ? 'العمر' : 'Age'}</span>
            <input
              type="number"
              min={16}
              max={85}
              value={age}
              onChange={(e) => setAge(Number(e.target.value) || 25)}
              className="h-11 rounded-md border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 font-mono text-sm text-[var(--text-primary)]"
            />
          </label>
          <label className="flex flex-col gap-1.5 text-xs font-semibold text-[var(--text-secondary)]">
            <span>{locale === 'ar' ? 'النشاط الأسبوعي' : 'Training Frequency'}</span>
            <select
              value={activityMult}
              onChange={(e) => setActivityMult(Number(e.target.value))}
              className="h-11 rounded-md border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 text-xs font-semibold text-[var(--text-primary)]"
            >
              <option value={1.375}>1–2 Sessions / wk</option>
              <option value={1.55}>3–4 Sessions / wk</option>
              <option value={1.725}>5+ Sessions / wk</option>
            </select>
          </label>
          <div className="flex flex-col justify-center rounded-lg bg-[var(--bg-surface-elevated)] p-4">
            <span className="text-xs text-[var(--text-muted)]">
              {locale === 'ar' ? 'احتياج الثبات اليومي' : 'Daily Maintenance'}
            </span>
            <span className="font-mono text-2xl font-bold tabular-nums text-[var(--accent-text)]">
              {tdee} kcal
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
