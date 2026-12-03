'use client';

import { useState } from 'react';
import { useLocale } from 'next-intl';
import { Link } from '@/i18n/routing';
import { muscleWorkouts } from '@/data/workouts';
import { pickLocalized } from '@/lib/utils';
import type { Locale, MuscleGroupWorkout } from '@/types';

export function MuscleExplorer() {
  const locale = useLocale() as Locale;
  const [selectedId, setSelectedId] = useState<MuscleGroupWorkout['id']>('chest');

  const active = muscleWorkouts.find((m) => m.id === selectedId) ?? muscleWorkouts[0];

  const hotspots: Array<{ id: MuscleGroupWorkout['id']; cx: number; cy: number; r: number }> = [
    { id: 'shoulders', cx: 100, cy: 62, r: 16 },
    { id: 'chest', cx: 100, cy: 90, r: 18 },
    { id: 'arms', cx: 56, cy: 102, r: 14 },
    { id: 'core', cx: 100, cy: 126, r: 16 },
    { id: 'back', cx: 144, cy: 102, r: 14 },
    { id: 'legs', cx: 100, cy: 185, r: 22 },
  ];

  return (
    <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6">
      <h3 className="font-display-heading text-2xl font-bold uppercase text-[var(--text-primary)]">
        {locale === 'ar' ? 'مستكشف العضلات والتمارين' : 'Interactive Muscle-Group Explorer'}
      </h3>

      <div className="mt-6 grid items-center gap-8 md:grid-cols-12">
        <div className="flex justify-center md:col-span-5">
          <svg viewBox="0 0 200 245" className="h-64 w-52">
            {/* Anatomical silhouette */}
            <circle cx="100" cy="26" r="14" fill="var(--bg-surface-elevated)" stroke="var(--border-strong)" strokeWidth="1.5" />
            <path
              d="M66 54 L134 54 L148 118 L134 122 L124 84 L122 146 L130 228 L108 228 L100 162 L92 228 L70 228 L78 146 L76 84 L66 122 L52 118 Z"
              fill="var(--bg-surface-elevated)"
              stroke="var(--border-strong)"
              strokeWidth="1.5"
            />
            {hotspots.map((spot) => {
              const isSelected = spot.id === selectedId;
              return (
                <g key={spot.id}>
                  <circle
                    cx={spot.cx}
                    cy={spot.cy}
                    r={spot.r}
                    onClick={() => setSelectedId(spot.id)}
                    fill={isSelected ? 'var(--accent-primary)' : 'rgba(198,255,61,0.18)'}
                    stroke="var(--accent-primary)"
                    strokeWidth={isSelected ? '2.5' : '1'}
                    className="cursor-pointer transition-all"
                  />
                </g>
              );
            })}
          </svg>
        </div>

        <div className="space-y-4 md:col-span-7">
          <div className="flex flex-wrap gap-1.5">
            {muscleWorkouts.map((group) => (
              <button
                key={group.id}
                type="button"
                onClick={() => setSelectedId(group.id)}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold uppercase cursor-pointer ${
                  group.id === selectedId
                    ? 'bg-[var(--accent-primary)] text-[var(--accent-ink)]'
                    : 'bg-[var(--bg-surface-elevated)] text-[var(--text-secondary)]'
                }`}
              >
                {group.id}
              </button>
            ))}
          </div>

          <div>
            <h4 className="text-lg font-bold text-[var(--text-primary)]">
              {pickLocalized(active.label, locale)}
            </h4>
            <p className="mt-1 text-xs text-[var(--text-secondary)]">
              {pickLocalized(active.focusSummary, locale)}
            </p>
          </div>

          <div className="divide-y divide-[var(--border-hairline)] border-t border-[var(--border-hairline)]">
            {active.exercises.map((ex) => (
              <div key={ex.name.en} className="flex flex-wrap items-center justify-between gap-2 py-3 sm:flex-nowrap sm:gap-4">
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[var(--text-primary)]">
                    {pickLocalized(ex.name, locale)}
                  </p>
                  <p className="font-mono text-xs tabular-nums text-[var(--text-muted)]">
                    {ex.setsReps}
                  </p>
                </div>
                <Link
                  href={`/shop/${ex.equipmentSlug}`}
                  className="shrink-0 text-xs font-semibold text-[var(--accent-text)] underline-offset-4 hover:underline whitespace-nowrap"
                >
                  {locale === 'ar' ? 'المعدة المقترحة' : 'View Gear'}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
