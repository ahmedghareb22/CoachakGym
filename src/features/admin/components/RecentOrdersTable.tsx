'use client';

import { ArrowUpRight } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import { formatCurrency } from '@/lib/formatters';
import type { Locale, OrderRecord, OrderStatus } from '@/types';

const STATUS_STYLE: Record<OrderStatus, string> = {
  new: 'bg-[var(--accent-primary)]/20 text-[var(--accent-text)] border-[var(--accent-primary)]/50',
  confirmed: 'bg-sky-500/15 text-sky-400 border-sky-500/30',
  shipped: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
  delivered: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
  cancelled: 'bg-red-500/15 text-red-400 border-red-500/30',
};

export function RecentOrdersTable({ orders }: { orders: OrderRecord[] }) {
  const t = useTranslations('admin.overview');
  const tOrd = useTranslations('admin.orders');
  const locale = useLocale() as Locale;

  return (
    <section className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
      <div className="flex items-center justify-between border-b border-[var(--border-hairline)] px-5 py-4">
        <h2 className="text-base font-bold text-[var(--text-primary)]">{t('recentTitle')}</h2>
        <Link
          href="/admin/orders"
          className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-text)] hover:underline"
        >
          <span>{t('viewAllOrders')}</span>
          <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" />
        </Link>
      </div>

      {orders.length === 0 ? (
        <p className="px-5 py-10 text-center text-sm text-[var(--text-muted)]">{t('emptyOrders')}</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-start text-sm">
            <thead>
              <tr className="border-b border-[var(--border-hairline)] text-xs text-[var(--text-muted)]">
                <th className="px-5 py-3 text-start font-medium">{tOrd('orderNumber')}</th>
                <th className="px-5 py-3 text-start font-medium">{tOrd('customer')}</th>
                <th className="px-5 py-3 text-start font-medium">{tOrd('city')}</th>
                <th className="px-5 py-3 text-start font-medium">{tOrd('status')}</th>
                <th className="px-5 py-3 text-end font-medium">{tOrd('total')}</th>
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
                  <td className="px-5 py-3 font-mono text-xs font-bold tabular-nums">
                    <Link
                      href={`/admin/orders/${order.id}`}
                      className="text-[var(--accent-text)] hover:underline"
                    >
                      {order.orderNumber}
                    </Link>
                  </td>
                  <td className="px-5 py-3 font-medium text-[var(--text-primary)]">
                    {order.customerName}
                  </td>
                  <td className="px-5 py-3 text-xs text-[var(--text-secondary)]">{order.city}</td>
                  <td className="px-5 py-3">
                    <span
                      className={`inline-block rounded border px-2 py-0.5 text-[11px] font-semibold ${STATUS_STYLE[order.status]}`}
                    >
                      {tOrd(`statuses.${order.status}`)}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-end font-mono text-xs font-bold tabular-nums">
                    {formatCurrency(order.total, locale)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
