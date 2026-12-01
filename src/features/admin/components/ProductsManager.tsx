'use client';

import { useMemo, useState } from 'react';
import { Copy, Download, Pencil, Plus, Search, Trash2 } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import type { ProductRow } from '@/db/schema';
import { useRouter } from '@/i18n/routing';
import {
  deleteProductAction,
  duplicateProductAction,
} from '@/features/products-admin/actions';
import { PRODUCT_CATEGORIES } from '@/features/products-admin/schema';
import { ProductVisual } from '@/features/shop/components/ProductVisual';
import { formatCurrency } from '@/lib/formatters';
import type { Locale, ProductVisualKind } from '@/types';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { ProductFormModal } from './ProductFormModal';

interface ProductsManagerProps {
  items: ProductRow[];
  initialFilters: {
    search: string;
    category: string;
    active: string;
  };
}

export function ProductsManager({ items, initialFilters }: ProductsManagerProps) {
  const t = useTranslations('admin.products');
  const locale = useLocale() as Locale;
  const router = useRouter();

  const [search, setSearch] = useState(initialFilters.search);
  const [category, setCategory] = useState(initialFilters.category || 'all');
  const [activeFilter, setActiveFilter] = useState(initialFilters.active || 'all');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<ProductRow | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<ProductRow | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  const queryString = useMemo(() => {
    const params = new URLSearchParams();
    if (search.trim()) params.set('search', search.trim());
    if (category && category !== 'all') params.set('category', category);
    if (activeFilter && activeFilter !== 'all') params.set('active', activeFilter);
    return params.toString();
  }, [search, category, activeFilter]);

  const applyFilters = (nextCat = category, nextAct = activeFilter) => {
    const params = new URLSearchParams();
    if (search.trim()) params.set('search', search.trim());
    if (nextCat && nextCat !== 'all') params.set('category', nextCat);
    if (nextAct && nextAct !== 'all') params.set('active', nextAct);
    const qs = params.toString();
    router.push(qs ? `/admin/products?${qs}` : '/admin/products');
  };

  const handleDuplicate = async (id: string) => {
    setBusyId(id);
    await duplicateProductAction(id);
    setBusyId(null);
    router.refresh();
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setBusyId(deleteTarget.id);
    await deleteProductAction(deleteTarget.id);
    setBusyId(null);
    setDeleteTarget(null);
    router.refresh();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-display-heading text-3xl font-extrabold uppercase tracking-tight">
            {t('title')}
          </h1>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            {t('subtitle')} ({items.length})
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <a
            href={`/api/admin/export/products${queryString ? `?${queryString}` : ''}`}
            className="inline-flex h-10 items-center gap-2 rounded-md border border-[var(--border-strong)] px-4 text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-surface-elevated)]"
          >
            <Download className="h-4 w-4" />
            <span>{t('exportExcel')}</span>
          </a>
          <Button
            size="sm"
            className="h-10"
            onClick={() => {
              setEditing(null);
              setModalOpen(true);
            }}
          >
            <Plus className="h-4 w-4" />
            <span>{t('addNew')}</span>
          </Button>
        </div>
      </div>

      {/* Filters */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          applyFilters();
        }}
        className="grid gap-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 sm:grid-cols-4"
      >
        <div className="relative sm:col-span-2">
          <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t('searchPlaceholder')}
            className="h-10 w-full rounded-md border border-[var(--border-strong)] bg-[var(--bg-canvas)] ps-9 pe-3 text-sm text-[var(--text-primary)]"
          />
        </div>
        <select
          value={category}
          onChange={(e) => {
            setCategory(e.target.value);
            applyFilters(e.target.value, activeFilter);
          }}
          className="h-10 rounded-md border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 text-sm text-[var(--text-primary)]"
        >
          <option value="all">{t('allCategories')}</option>
          {PRODUCT_CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
        <select
          value={activeFilter}
          onChange={(e) => {
            setActiveFilter(e.target.value);
            applyFilters(category, e.target.value);
          }}
          className="h-10 rounded-md border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 text-sm text-[var(--text-primary)]"
        >
          <option value="all">{t('allStates')}</option>
          <option value="active">{t('activeOnly')}</option>
          <option value="inactive">{t('inactiveOnly')}</option>
          <option value="low-stock">{t('lowStockOnly')}</option>
        </select>
      </form>

      {/* Table */}
      <div className="overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
        {items.length === 0 ? (
          <p className="px-6 py-12 text-center text-sm text-[var(--text-muted)]">{t('empty')}</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-start text-sm">
              <thead>
                <tr className="border-b border-[var(--border-hairline)] text-xs text-[var(--text-muted)]">
                  <th className="px-4 py-3 text-start font-medium">{t('name')}</th>
                  <th className="px-4 py-3 text-start font-medium">{t('category')}</th>
                  <th className="px-4 py-3 text-end font-medium">{t('price')}</th>
                  <th className="px-4 py-3 text-end font-medium">{t('stock')}</th>
                  <th className="px-4 py-3 text-start font-medium">{t('visibility')}</th>
                  <th className="px-4 py-3 text-end font-medium" />
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-hairline)]">
                {items.map((row) => (
                  <tr key={row.id} className="hover:bg-[var(--bg-surface-elevated)]/60">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="h-11 w-11 shrink-0 overflow-hidden rounded-md border border-[var(--border-hairline)]">
                          <ProductVisual
                            kind={row.visual_kind as ProductVisualKind}
                            imageUrl={row.images?.[0]}
                            alt={row.name_en}
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="truncate font-semibold text-[var(--text-primary)]">
                            {locale === 'ar' ? row.name_ar : row.name_en}
                          </p>
                          <p className="truncate font-mono text-[11px] text-[var(--text-muted)]">
                            /{row.slug}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-xs capitalize text-[var(--text-secondary)]">
                      {row.category}
                    </td>
                    <td className="px-4 py-3 text-end font-mono text-xs font-bold tabular-nums">
                      {formatCurrency(row.price, locale)}
                    </td>
                    <td className="px-4 py-3 text-end font-mono text-xs tabular-nums">
                      <span className={row.stock <= 5 ? 'font-bold text-amber-400' : ''}>
                        {row.stock}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-xs">
                      <div className="flex flex-wrap gap-1.5">
                        <span
                          className={`rounded border px-2 py-0.5 text-[11px] font-semibold ${
                            row.is_active
                              ? 'border-emerald-500/30 bg-emerald-500/15 text-emerald-400'
                              : 'border-zinc-500/30 bg-zinc-500/15 text-zinc-400'
                          }`}
                        >
                          {row.is_active ? t('active') : t('inactive')}
                        </span>
                        {row.is_featured && (
                          <span className="rounded border border-[var(--accent-primary)]/40 bg-[var(--accent-primary)]/15 px-2 py-0.5 text-[11px] font-semibold text-[var(--accent-text)]">
                            {t('featured')}
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            setEditing(row);
                            setModalOpen(true);
                          }}
                          title={t('edit')}
                          className="rounded border border-[var(--border-strong)] p-1.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          disabled={busyId === row.id}
                          onClick={() => handleDuplicate(row.id)}
                          title={t('duplicate')}
                          className="rounded border border-[var(--border-strong)] p-1.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                        >
                          <Copy className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          disabled={busyId === row.id}
                          onClick={() => setDeleteTarget(row)}
                          title={t('delete')}
                          className="rounded border border-red-500/30 p-1.5 text-red-400 hover:bg-red-500/10"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {modalOpen && (
        <ProductFormModal
          key={editing?.id ?? 'new'}
          open={modalOpen}
          product={editing}
          onClose={() => setModalOpen(false)}
          onSaved={() => {
            setModalOpen(false);
            router.refresh();
          }}
        />
      )}

      <Modal
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        title={t('confirmDeleteTitle')}
        className="max-w-md"
      >
        <p className="text-sm text-[var(--text-secondary)]">
          {deleteTarget
            ? t('confirmDeleteCopy', {
                name: locale === 'ar' ? deleteTarget.name_ar : deleteTarget.name_en,
              })
            : ''}
        </p>
        <div className="mt-5 flex justify-end gap-2">
          <Button variant="outline" size="sm" onClick={() => setDeleteTarget(null)}>
            {t('cancel')}
          </Button>
          <Button
            size="sm"
            onClick={handleConfirmDelete}
            disabled={busyId !== null}
            className="bg-red-600 text-white hover:bg-red-700"
          >
            {t('delete')}
          </Button>
        </div>
      </Modal>
    </div>
  );
}
