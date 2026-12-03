'use client';

import dynamic from 'next/dynamic';
import { MapPin, Navigation, Phone } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { branches } from '@/data/branches';
import { retryImport } from '@/lib/retryImport';
import { useUiStore } from '@/lib/ui.store';
import { pickLocalized } from '@/lib/utils';
import type { Locale } from '@/types';
import { ClientErrorBoundary } from '@/components/ui/ClientErrorBoundary';

const DynamicLeafletMap = dynamic(
  () => retryImport(() => import('./LeafletMap').then((mod) => mod.LeafletMap), 3, 450),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[420px] w-full items-center justify-center rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-xs text-[var(--text-muted)] lg:h-[520px]">
        Loading interactive map...
      </div>
    ),
  }
);

export function LocationsExplorer() {
  const locale = useLocale() as Locale;
  const t = useTranslations('locations');
  const selectedBranchId = useUiStore((s) => s.selectedBranchId);
  const setSelectedBranchId = useUiStore((s) => s.setSelectedBranchId);

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="space-y-4 lg:col-span-5">
        {branches.map((branch) => {
          const isSelected = branch.id === selectedBranchId;
          const directionsUrl = `https://www.openstreetmap.org/directions?to=${branch.coordinates.lat}%2C${branch.coordinates.lng}`;

          return (
            <article
              key={branch.id}
              className={`rounded-xl border p-6 transition-colors ${
                isSelected
                  ? 'border-[var(--accent-primary)] bg-[var(--bg-surface-elevated)]'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-surface)]'
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase text-[var(--accent-text)]">
                    {pickLocalized(branch.district, locale)}
                  </p>
                  <h2 className="mt-1 text-xl font-bold text-[var(--text-primary)]">
                    {pickLocalized(branch.name, locale)}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedBranchId(branch.id)}
                  className="inline-flex h-8 items-center gap-1 rounded-md border border-[var(--border-strong)] px-2.5 text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-canvas)] cursor-pointer shrink-0"
                >
                  <MapPin className="h-3.5 w-3.5 text-[var(--accent-text)]" />
                  <span>{t('focusBranch')}</span>
                </button>
              </div>

              <p className="mt-3 text-sm text-[var(--text-secondary)]">
                {pickLocalized(branch.address, locale)}
              </p>
              <p className="mt-1 text-xs text-[var(--text-muted)]">
                {pickLocalized(branch.hours, locale)}
              </p>

              <ul className="mt-4 grid grid-cols-1 gap-1.5 border-t border-[var(--border-hairline)] pt-4 text-xs text-[var(--text-secondary)] sm:grid-cols-2">
                {branch.facilities.map((fac) => (
                  <li key={fac.en}>· {pickLocalized(fac, locale)}</li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-[var(--border-hairline)] pt-4 text-xs font-semibold">
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[var(--accent-text)] hover:underline"
                >
                  <Navigation className="h-3.5 w-3.5" />
                  <span>{t('getDirections')}</span>
                </a>
                <a
                  href={`tel:${branch.phone}`}
                  dir="ltr"
                  className="inline-flex items-center gap-1.5 tabular-nums text-[var(--text-primary)] hover:underline"
                >
                  <Phone className="h-3.5 w-3.5" />
                  <span>{branch.phone}</span>
                </a>
              </div>
            </article>
          );
        })}
      </div>

      <div className="lg:col-span-7">
        <div className="lg:sticky lg:top-24">
          <ClientErrorBoundary fallback={null}>
            <DynamicLeafletMap
              branches={branches}
              selectedBranchId={selectedBranchId}
              onSelectBranch={setSelectedBranchId}
              locale={locale}
            />
          </ClientErrorBoundary>
        </div>
      </div>
    </div>
  );
}
