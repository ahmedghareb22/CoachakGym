'use client';

import { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Download, Search } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { Link, useRouter } from '@/i18n/routing';
import { formatCurrency } from '@/lib/formatters';
import type { Locale, OrderRecord } from '@/types';
import { Button } from '@/components/ui/Button';
import { OrderStatusBadge } from './OrderStatusBadge';

interface OrdersManagerProps {
  orders: OrderRecord[];
  total: number;
  page: number;
  totalPages: number;
  initialFilters: {
    search: string;
    status: string;
    dateFrom: string;
    dateTo: string;
  };
}

const ORDER_STATUSES = ['all', 'new', 'confirmed', 'shipped', 'delivered', 'cancelled'] as const;

export function OrdersManager({
  orders,
  total,
  page,
  totalPages,
  initialFilters,
}: OrdersManagerProps) {
  const t = useTranslations('admin.orders');
  const locale = useLocale() as Locale;
  const router = useRouter();

  const [search, setSearch] = useState(initialFilters.search);
  const [status, setStatus] = useState(initialFilters.status || 'all');
  const [dateFrom, setDateFrom] = useState(initialFilters.dateFrom);
  const [dateTo, setDateTo] = useState(initialFilters.dateTo);

  const queryString = useMemo(() => {
    const params = new URLSearchParams();
    if (search.trim()) params.set('search', search.trim());
    if (status && status !== 'all') params.set('status', status);
    if (dateFrom) params.set('dateFrom', dateFrom);
    if (dateTo) params.set('dateTo', dateTo);
    return params.toString();
  }, [search, status, dateFrom, dateTo]);

  const applyFilters = (nextPage = 1, overrideStatus?: string) => {
    const params = new URLSearchParams();
    if (search.trim()) params.set('search', search.trim());
    const activeStatus = overrideStatus ?? status;
    if (activeStatus && activeStatus !== 'all') params.set('status', activeStatus);
    if (dateFrom) params.set('dateFrom', dateFrom);
    if (dateTo) params.set('dateTo', dateTo);
    if (nextPage > 1) params.set('page', String(nextPage));
    const qs = params.toString();
    router.push(qs ? `/admin/orders?${qs}` : '/admin/orders');
  };

  const exportUrl = `/api/admin/export/orders${queryString ? `?${queryString}` : ''}`;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-display-heading text-3xl font-extrabold uppercase tracking-tight">
            {t('title')}
          </h1>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            {t('subtitle')} ({total})
          </p>
        </div>

        <a
          href={exportUrl}
          className="inline-flex h-10 items-center gap-2 rounded-md bg-[var(--accent-primary)] px-4 text-xs font-semibold text-[var(--accent-ink)] transition-all hover:brightness-95"
        >
          <Download className="h-4 w-4" />
          <span>{t('exportExcel')}</span>
        </a>
      </div>

      {/* Filter Bar */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          applyFilters(1);
        }}
        className="grid gap-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 sm:grid-cols-2 lg:grid-cols-5"
      >
        <div className="relative sm:col-span-2">
          <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t('searchPlaceholder')}
            className="h-10 w-full rounded-md border border-[var(--border-strong)] bg-[var(--bg-canvas)] ps-9 pe-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
          />
        </div>

        <select
          value={status}
          onChange={(e) => {
            setStatus(e.target.value);
            applyFilters(1, e.target.value);
          }}
          aria-label={t('status')}
          className="h-10 rounded-md border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 text-sm text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
        >
          {ORDER_STATUSES.map((s) => (
            <option key={s} value={s}>
              {s === 'all' ? t('allStatuses') : t(`statuses.${s}`)}
            </option>
          ))}
        </select>

        <input
          type="date"
          value={dateFrom}
          onChange={(e) => setDateFrom(e.target.value)}
          aria-label={t('dateFrom')}
          className="h-10 rounded-md border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 text-xs text-[var(--text-primary)]"
        />

        <div className="flex gap-2">
          <input
            type="date"
            value={dateTo}
            onChange={(e) => setDateTo(e.target.value)}
            aria-label={t('dateTo')}
            className="h-10 min-w-0 flex-1 rounded-md border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 text-xs text-[var(--text-primary)]"
          />
          <Button type="submit" size="sm" variant="outline" className="h-10 px-3">
            <Search className="h-4 w-4" />
          </Button>
        </div>
      </form>

      {/* Orders Table */}
      <div className="overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
        {orders.length === 0 ? (
          <p className="px-6 py-12 text-center text-sm text-[var(--text-muted)]">{t('empty')}</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-start text-sm">
              <thead>
                <tr className="border-b border-[var(--border-hairline)] text-xs text-[var(--text-muted)]">
                  <th className="px-4 py-3 text-start font-medium">{t('orderNumber')}</th>
                  <th className="px-4 py-3 text-start font-medium">{t('customer')}</th>
                  <th className="px-4 py-3 text-start font-medium">{t('city')}</th>
                  <th className="px-4 py-3 text-start font-medium">{t('status')}</th>
                  <th className="px-4 py-3 text-start font-medium">{t('date')}</th>
                  <th className="px-4 py-3 text-end font-medium">{t('total')}</th>
                  <th className="px-4 py-3 text-end font-medium">{t('actions')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-hairline)]">
                {orders.map((order) => (
                  <tr
                    key={order.id}
                    className={`transition-colors hover:bg-[var(--bg-surface-elevated)]/60 ${
                      order.status === 'new' ? 'bg-[var(--accent-primary)]/[0.04]' : ''
                    }`}
                  >
                    <td className="px-4 py-3 font-mono text-xs font-bold tabular-nums">
                      <Link
                        href={`/admin/orders/${order.id}`}
                        className="text-[var(--accent-text)] hover:underline"
                      >
                        {order.orderNumber}
                      </Link>
                    </td>
                    <td className="px-4 py-3">
                      <p className="font-medium text-[var(--text-primary)]">{order.customerName}</p>
                      <p className="font-mono text-xs text-[var(--text-muted)]">{order.phone}</p>
                    </td>
                    <td className="px-4 py-3 text-xs text-[var(--text-secondary)]">{order.city}</td>
                    <td className="px-4 py-3">
                      <OrderStatusBadge status={order.status} />
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-[var(--text-muted)] tabular-nums">
                      {order.createdAt.slice(0, 10)}
                    </td>
                    <td className="px-4 py-3 text-end font-mono text-xs font-bold tabular-nums">
                      {formatCurrency(order.total, locale)}
                    </td>
                    <td className="px-4 py-3 text-end">
                      <Link
                        href={`/admin/orders/${order.id}`}
                        className="inline-flex rounded-md border border-[var(--border-strong)] px-2.5 py-1 text-xs font-medium text-[var(--text-primary)] hover:bg-[var(--bg-surface-elevated)]"
                      >
                        {t('viewDetails')}
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between text-xs text-[var(--text-secondary)]">
          <span>{t('pageOf', { page, totalPages })}</span>
          <div className="flex gap-2">
            <Button
              size="sm"
              variant="outline"
              disabled={page <= 1}
              onClick={() => applyFilters(page - 1)}
            >
              <ChevronLeft className="h-3.5 w-3.5 rtl:-scale-x-100" />
              <span>{t('prev')}</span>
            </Button>
            <Button
              size="sm"
              variant="outline"
              disabled={page >= totalPages}
              onClick={() => applyFilters(page + 1)}
            >
              <span>{t('next')}</span>
              <ChevronRight className="h-3.5 w-3.5 rtl:-scale-x-100" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
