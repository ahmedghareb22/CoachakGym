'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import type { ProductRow } from '@/db/schema';
import { saveProductAction } from '@/features/products-admin/actions';
import {
  PRODUCT_CATEGORIES,
  PRODUCT_VISUAL_KINDS,
  type ProductFormInput,
} from '@/features/products-admin/schema';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Modal } from '@/components/ui/Modal';
import { ProductImagesField } from './ProductImagesField';

interface ProductFormModalProps {
  open: boolean;
  product: ProductRow | null;
  onClose: () => void;
  onSaved: () => void;
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function buildInitialState(product: ProductRow | null) {
  const firstColor = product?.colors?.[0];
  return {
    slug: product?.slug ?? '',
    name_en: product?.name_en ?? '',
    name_ar: product?.name_ar ?? '',
    subtitle_en: product?.subtitle_en ?? '',
    subtitle_ar: product?.subtitle_ar ?? '',
    description_en: product?.description_en ?? '',
    description_ar: product?.description_ar ?? '',
    price: product ? String(product.price) : '',
    compare_at_price: product?.compare_at_price ? String(product.compare_at_price) : '',
    stock: product ? String(product.stock) : '20',
    category: (product?.category ?? 'dumbbells') as ProductFormInput['category'],
    visual_kind: (product?.visual_kind ?? 'dumbbell-photo') as ProductFormInput['visual_kind'],
    sizesText: product?.sizes?.join(', ') ?? 'Standard',
    colorHex: firstColor?.hex ?? '#18181B',
    colorEn: firstColor?.name_en ?? 'Obsidian',
    colorAr: firstColor?.name_ar ?? 'أسود',
    images: product?.images ?? [],
    is_active: product?.is_active ?? true,
    is_featured: product?.is_featured ?? false,
  };
}

export function ProductFormModal({ open, product, onClose, onSaved }: ProductFormModalProps) {
  const t = useTranslations('admin.products.form');
  const tProd = useTranslations('admin.products');
  const [form, setForm] = useState(() => buildInitialState(product));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const updateField = <K extends keyof typeof form>(key: K, value: (typeof form)[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSaving(true);

    const payload: ProductFormInput = {
      id: product?.id,
      slug: form.slug.trim() || slugify(form.name_en),
      name_en: form.name_en.trim(),
      name_ar: form.name_ar.trim(),
      subtitle_en: form.subtitle_en.trim(),
      subtitle_ar: form.subtitle_ar.trim(),
      description_en: form.description_en.trim(),
      description_ar: form.description_ar.trim(),
      price: Number(form.price),
      compare_at_price: form.compare_at_price.trim() ? Number(form.compare_at_price) : null,
      stock: Number.parseInt(form.stock, 10) || 0,
      category: form.category,
      visual_kind: form.visual_kind,
      sizes: form.sizesText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      colors: [{ hex: form.colorHex, name_en: form.colorEn, name_ar: form.colorAr }],
      images: form.images,
      is_active: form.is_active,
      is_featured: form.is_featured,
    };

    const res = await saveProductAction(payload);
    setSaving(false);
    if (!res.ok) {
      setError(res.error ?? 'Failed to save product.');
      return;
    }
    onSaved();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={product ? t('editTitle') : t('createTitle')}
      className="max-h-[90vh] max-w-3xl overflow-y-auto"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid gap-3 sm:grid-cols-2">
          <Input
            label={t('nameEn')}
            value={form.name_en}
            onChange={(e) => {
              const val = e.target.value;
              setForm((prev) => ({
                ...prev,
                name_en: val,
                slug: product ? prev.slug : slugify(val),
              }));
            }}
            required
          />
          <Input
            label={t('nameAr')}
            value={form.name_ar}
            onChange={(e) => updateField('name_ar', e.target.value)}
            required
          />
          <Input
            label={t('slug')}
            value={form.slug}
            onChange={(e) => updateField('slug', slugify(e.target.value))}
            required
          />
          <div className="grid grid-cols-3 gap-2">
            <Input
              label={t('price')}
              type="number"
              step="0.01"
              value={form.price}
              onChange={(e) => updateField('price', e.target.value)}
              required
            />
            <Input
              label={t('compareAt')}
              type="number"
              step="0.01"
              value={form.compare_at_price}
              onChange={(e) => updateField('compare_at_price', e.target.value)}
            />
            <Input
              label={t('stock')}
              type="number"
              value={form.stock}
              onChange={(e) => updateField('stock', e.target.value)}
              required
            />
          </div>
          <Input
            label={t('subtitleEn')}
            value={form.subtitle_en}
            onChange={(e) => updateField('subtitle_en', e.target.value)}
          />
          <Input
            label={t('subtitleAr')}
            value={form.subtitle_ar}
            onChange={(e) => updateField('subtitle_ar', e.target.value)}
          />
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <textarea
            rows={3}
            value={form.description_en}
            onChange={(e) => updateField('description_en', e.target.value)}
            placeholder={t('descEn')}
            required
            className="w-full rounded-md border border-[var(--border-strong)] bg-[var(--bg-canvas)] p-3 text-sm text-[var(--text-primary)]"
          />
          <textarea
            rows={3}
            value={form.description_ar}
            onChange={(e) => updateField('description_ar', e.target.value)}
            placeholder={t('descAr')}
            required
            className="w-full rounded-md border border-[var(--border-strong)] bg-[var(--bg-canvas)] p-3 text-sm text-[var(--text-primary)]"
          />
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          <label className="flex flex-col gap-1.5 text-xs font-semibold text-[var(--text-secondary)]">
            <span>{t('category')}</span>
            <select
              value={form.category}
              onChange={(e) =>
                updateField('category', e.target.value as ProductFormInput['category'])
              }
              className="h-11 rounded-md border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 text-sm text-[var(--text-primary)]"
            >
              {PRODUCT_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-1.5 text-xs font-semibold text-[var(--text-secondary)]">
            <span>{t('visualKind')}</span>
            <select
              value={form.visual_kind}
              onChange={(e) =>
                updateField('visual_kind', e.target.value as ProductFormInput['visual_kind'])
              }
              className="h-11 rounded-md border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 text-sm text-[var(--text-primary)]"
            >
              {PRODUCT_VISUAL_KINDS.map((kind) => (
                <option key={kind} value={kind}>
                  {kind}
                </option>
              ))}
            </select>
          </label>
          <Input
            label={t('sizes')}
            value={form.sizesText}
            onChange={(e) => updateField('sizesText', e.target.value)}
            required
          />
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          <Input
            label={t('colorEn')}
            value={form.colorEn}
            onChange={(e) => updateField('colorEn', e.target.value)}
            required
          />
          <Input
            label={t('colorAr')}
            value={form.colorAr}
            onChange={(e) => updateField('colorAr', e.target.value)}
            required
          />
          <Input
            label={t('colorHex')}
            value={form.colorHex}
            onChange={(e) => updateField('colorHex', e.target.value)}
            required
          />
        </div>

        <ProductImagesField images={form.images} onChange={(imgs) => updateField('images', imgs)} />

        <div className="flex flex-wrap gap-6 pt-1 text-xs font-medium">
          <label className="flex cursor-pointer items-center gap-2">
            <input
              type="checkbox"
              checked={form.is_active}
              onChange={(e) => updateField('is_active', e.target.checked)}
              className="h-4 w-4 accent-[var(--accent-primary)]"
            />
            <span>{t('isActive')}</span>
          </label>
          <label className="flex cursor-pointer items-center gap-2">
            <input
              type="checkbox"
              checked={form.is_featured}
              onChange={(e) => updateField('is_featured', e.target.checked)}
              className="h-4 w-4 accent-[var(--accent-primary)]"
            />
            <span>{t('isFeatured')}</span>
          </label>
        </div>

        {error && (
          <p className="rounded-lg border border-red-500/40 bg-red-500/10 px-3 py-2 text-xs font-medium text-red-500">
            {error}
          </p>
        )}

        <div className="flex justify-end gap-2 border-t border-[var(--border-hairline)] pt-4">
          <Button type="button" variant="outline" onClick={onClose}>
            {tProd('cancel')}
          </Button>
          <Button type="submit" disabled={saving}>
            {saving ? t('saving') : t('save')}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
