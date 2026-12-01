'use client';

import { useState } from 'react';
import { ImagePlus, Trash2, Upload } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/Button';

interface ProductImagesFieldProps {
  images: string[];
  onChange: (next: string[]) => void;
}

export function ProductImagesField({ images, onChange }: ProductImagesFieldProps) {
  const t = useTranslations('admin.products.form');
  const [urlInput, setUrlInput] = useState('');
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadError(null);
    setUploading(true);

    try {
      const formData = new FormData();
      formData.append('file', file);
      const res = await fetch('/api/admin/upload', {
        method: 'POST',
        body: formData,
      });
      const json = (await res.json()) as { ok: boolean; url?: string; error?: string };
      if (!res.ok || !json.ok || !json.url) {
        setUploadError(json.error ?? 'Upload failed.');
        return;
      }
      onChange([...images, json.url]);
    } catch {
      setUploadError('Network error while uploading image.');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleAddUrl = () => {
    const trimmed = urlInput.trim();
    if (!trimmed) return;
    if (!trimmed.startsWith('https://') && !trimmed.startsWith('http://')) {
      setUploadError('Image URL must start with https:// or http://');
      return;
    }
    setUploadError(null);
    onChange([...images, trimmed]);
    setUrlInput('');
  };

  return (
    <div className="space-y-3 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold text-[var(--text-secondary)]">
          {t('imagesLabel')}
        </span>
        <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-surface-elevated)]">
          <Upload className="h-3.5 w-3.5" />
          <span>{uploading ? t('uploading') : t('uploadFile')}</span>
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp,image/avif"
            onChange={handleFileUpload}
            disabled={uploading}
            className="sr-only"
          />
        </label>
      </div>

      <div className="flex gap-2">
        <input
          type="url"
          value={urlInput}
          onChange={(e) => setUrlInput(e.target.value)}
          placeholder={t('imageUrlPlaceholder')}
          className="h-9 min-w-0 flex-1 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
        />
        <Button type="button" size="sm" variant="outline" onClick={handleAddUrl}>
          <ImagePlus className="h-3.5 w-3.5" />
          <span>{t('addImageUrl')}</span>
        </Button>
      </div>

      {uploadError && <p className="text-xs font-medium text-red-500">{uploadError}</p>}

      {images.length > 0 && (
        <div className="flex flex-wrap gap-2.5 pt-1">
          {images.map((url, idx) => (
            <div
              key={`${url}-${idx}`}
              className="group relative h-16 w-16 overflow-hidden rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={url}
                alt={`Product ${idx + 1}`}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={() => onChange(images.filter((_, i) => i !== idx))}
                aria-label="Remove image"
                className="absolute inset-0 flex items-center justify-center bg-black/65 text-white opacity-0 transition-opacity group-hover:opacity-100"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
