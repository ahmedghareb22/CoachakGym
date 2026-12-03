'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import { Maximize2, Pause, Play, SlidersHorizontal } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { SITE_IMAGES } from '@/data/assets';
import { mediaItems } from '@/data/media';
import { pickLocalized } from '@/lib/utils';
import type { Locale, MediaItem } from '@/types';
import { Tabs } from '@/components/ui/Tabs';
import { Modal } from '@/components/ui/Modal';

type MediaCategory = 'all' | MediaItem['category'];

export function MediaShowcase() {
  const locale = useLocale() as Locale;
  const t = useTranslations('media');

  const [category, setCategory] = useState<MediaCategory>('all');
  const [lightboxItem, setLightboxItem] = useState<MediaItem | null>(null);
  const [reelPlaying, setReelPlaying] = useState(false);
  const [reelChapter, setReelChapter] = useState<'hero' | 'strength' | 'recovery'>('hero');
  const [comparePercent, setComparePercent] = useState(52);

  const filtered = useMemo(() => {
    if (category === 'all') return mediaItems;
    return mediaItems.filter((item) => item.category === category);
  }, [category]);

  const getImageForKey = (key?: MediaItem['photoKey']) => {
    switch (key) {
      case 'strength':
        return SITE_IMAGES.strength;
      case 'recovery':
        return SITE_IMAGES.recovery;
      case 'dumbbell':
        return SITE_IMAGES.dumbbell;
      case 'apparel':
        return SITE_IMAGES.apparel;
      case 'belt':
        return SITE_IMAGES.belt;
      case 'shaker':
        return SITE_IMAGES.shaker;
      case 'bands':
        return SITE_IMAGES.bands;
      case 'glovesWraps':
        return SITE_IMAGES.glovesWraps;
      case 'mat':
        return SITE_IMAGES.mat;
      case 'kettlebell':
        return SITE_IMAGES.kettlebell;
      case 'trainer':
        return SITE_IMAGES.trainer;
      default:
        return SITE_IMAGES.hero;
    }
  };

  return (
    <div className="space-y-20">
      {/* Custom-Styled Featured Film Showcase */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-display-heading text-3xl font-bold uppercase text-[var(--text-primary)]">
            {t('featuredReel')}
          </h2>
          <div className="flex flex-wrap gap-2">
            {(['hero', 'strength', 'recovery'] as const).map((chapter, idx) => (
              <button
                key={chapter}
                type="button"
                onClick={() => setReelChapter(chapter)}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                  reelChapter === chapter
                    ? 'bg-[var(--accent-primary)] text-[var(--accent-ink)]'
                    : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] border border-[var(--border-hairline)]'
                }`}
              >
                0{idx + 1}. {chapter.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        <div className="group relative aspect-[16/9] overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[#0A0A0B]">
          <Image
            src={getImageForKey(reelChapter)}
            alt={t('featuredReel')}
            fill
            sizes="100vw"
            referrerPolicy="no-referrer"
            className={`object-cover transition-transform duration-700 ${
              reelPlaying ? 'scale-105' : 'group-hover:scale-[1.02]'
            }`}
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

          <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-center justify-between gap-2 sm:inset-x-6 sm:bottom-6 sm:gap-4">
            <button
              type="button"
              onClick={() => setReelPlaying((p) => !p)}
              className="inline-flex h-10 sm:h-11 items-center gap-2 rounded-md bg-[var(--accent-primary)] px-4 sm:px-5 text-xs font-bold uppercase text-[var(--accent-ink)] cursor-pointer"
            >
              {reelPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              <span>{reelPlaying ? 'Pause Film' : 'Play Architectural Tour'}</span>
            </button>
            <span className="font-mono text-xs tabular-nums text-white/80">
              {reelPlaying ? '00:48 / 02:15' : '02:15 · 4K CLUB TOUR'}
            </span>
          </div>
        </div>
      </section>

      {/* Masonry Gallery */}
      <section className="space-y-6">
        <Tabs<MediaCategory>
          value={category}
          onChange={setCategory}
          options={[
            { value: 'all', label: t('all') },
            { value: 'architecture', label: t('architecture') },
            { value: 'strength', label: t('strength') },
            { value: 'recovery', label: t('recovery') },
            { value: 'community', label: t('community') },
          ]}
        />

        <div className="columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3">
          {filtered.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxItem(item)}
              className="group relative block w-full break-inside-avoid overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-start cursor-pointer"
            >
              <div
                className={`relative w-full overflow-hidden ${
                  item.aspect === 'portrait'
                    ? 'aspect-[3/4]'
                    : item.aspect === 'square'
                    ? 'aspect-square'
                    : 'aspect-[4/3]'
                }`}
              >
                <Image
                  src={getImageForKey(item.photoKey)}
                  alt={pickLocalized(item.title, locale)}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  referrerPolicy="no-referrer"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                <span className="absolute top-3 end-3 flex h-8 w-8 items-center justify-center rounded-md bg-black/60 text-white opacity-0 transition-opacity group-hover:opacity-100">
                  <Maximize2 className="h-4 w-4" />
                </span>
              </div>
              <div className="p-4">
                <p className="text-xs font-medium uppercase text-[var(--accent-text)]">
                  {item.category}
                </p>
                <h3 className="mt-1 text-base font-bold text-[var(--text-primary)]">
                  {pickLocalized(item.title, locale)}
                </h3>
                <p className="mt-1 text-xs text-[var(--text-secondary)]">
                  {pickLocalized(item.caption, locale)}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Before / After Slider */}
      <section className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-display-heading text-3xl font-bold uppercase text-[var(--text-primary)]">
            {t('beforeAfterTitle')}
          </h2>
          <div className="flex items-center gap-2 text-xs font-semibold text-[var(--text-muted)]">
            <SlidersHorizontal className="h-4 w-4 text-[var(--accent-text)]" />
            <span className="font-mono tabular-nums">{comparePercent}%</span>
          </div>
        </div>

        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[#0A0A0B]" dir="ltr">
          <Image
            src={SITE_IMAGES.strength}
            alt={t('afterLabel')}
            fill
            sizes="100vw"
            referrerPolicy="no-referrer"
            className="object-cover"
          />

          <div
            style={{ clipPath: `inset(0 ${100 - comparePercent}% 0 0)` }}
            className="absolute inset-0"
          >
            <Image
              src={SITE_IMAGES.hero}
              alt={t('beforeLabel')}
              fill
              sizes="100vw"
              referrerPolicy="no-referrer"
              className="object-cover grayscale contrast-125"
            />
          </div>

          <div
            style={{ left: `${comparePercent}%` }}
            className="pointer-events-none absolute inset-y-0 w-0.5 bg-[var(--accent-primary)]"
          />

          <span className="absolute bottom-4 left-4 rounded bg-black/75 px-3 py-1 text-xs font-semibold text-white">
            {t('beforeLabel')}
          </span>
          <span className="absolute right-4 bottom-4 rounded bg-black/75 px-3 py-1 text-xs font-semibold text-[#C6FF3D]">
            {t('afterLabel')}
          </span>

          <input
            type="range"
            min={5}
            max={95}
            value={comparePercent}
            onChange={(e) => setComparePercent(Number(e.target.value))}
            aria-label="Comparison slider"
            className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
          />
        </div>
      </section>

      <Modal
        open={Boolean(lightboxItem)}
        onClose={() => setLightboxItem(null)}
        title={lightboxItem ? pickLocalized(lightboxItem.title, locale) : ''}
      >
        {lightboxItem && (
          <div className="space-y-4">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg">
              <Image
                src={getImageForKey(lightboxItem.photoKey)}
                alt={pickLocalized(lightboxItem.title, locale)}
                fill
                sizes="700px"
                referrerPolicy="no-referrer"
                className="object-cover"
              />
            </div>
            <p className="text-sm text-[var(--text-secondary)]">
              {pickLocalized(lightboxItem.caption, locale)}
            </p>
          </div>
        )}
      </Modal>
    </div>
  );
}
