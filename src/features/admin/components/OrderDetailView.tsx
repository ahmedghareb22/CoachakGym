'use client';

import { useState } from 'react';
import { ArrowLeft, CheckCircle2, MessageCircle } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { Link, useRouter } from '@/i18n/routing';
import { updateOrderNotesAction, updateOrderStatusAction } from '@/features/orders/actions';
import { formatCurrency } from '@/lib/formatters';
import type { Locale, OrderRecord, OrderStatus } from '@/types';
import { Button } from '@/components/ui/Button';
import { OrderStatusBadge } from './OrderStatusBadge';

const STATUS_OPTIONS: OrderStatus[] = ['new', 'confirmed', 'shipped', 'delivered', 'cancelled'];

function formatWhatsappLink(order: OrderRecord): string {
  const digits = order.phone.replace(/[^0-9]/g, '');
  const summary = `Coachak ${order.orderNumber} - ${order.customerName} (${order.total} USD)`;
  return `https://wa.me/${digits}?text=${encodeURIComponent(summary)}`;
}

export function OrderDetailView({ order }: { order: OrderRecord }) {
  const t = useTranslations('admin.orders');
  const locale = useLocale() as Locale;
  const router = useRouter();

  const [status, setStatus] = useState<OrderStatus>(order.status);
  const [notes, setNotes] = useState(order.internalNotes);
  const [savingStatus, setSavingStatus] = useState(false);
  const [savingNotes, setSavingNotes] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSaveStatus = async () => {
    setSavingStatus(true);
    setError(null);
    setToast(null);
    const res = await updateOrderStatusAction({ orderId: order.id, status });
    setSavingStatus(false);
    if (!res.ok) {
      setError(res.error ?? 'Failed to update status.');
      return;
    }
    setToast(t('savedToast'));
    router.refresh();
  };

  const handleSaveNotes = async () => {
    setSavingNotes(true);
    setError(null);
    setToast(null);
    const res = await updateOrderNotesAction({ orderId: order.id, internalNotes: notes });
    setSavingNotes(false);
    if (!res.ok) {
      setError(res.error ?? 'Failed to save notes.');
      return;
    }
    setToast(t('savedToast'));
    router.refresh();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-2">
          <Link
            href="/admin/orders"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            <ArrowLeft className="h-3.5 w-3.5 rtl:-scale-x-100" />
            <span>{t('backToOrders')}</span>
          </Link>
          <div className="flex items-center gap-3">
            <h1 className="font-display-heading text-3xl font-extrabold uppercase tracking-tight">
              {t('detailTitle', { orderNumber: order.orderNumber })}
            </h1>
            <OrderStatusBadge status={status} />
          </div>
          <p className="font-mono text-xs text-[var(--text-muted)]">{order.createdAt}</p>
        </div>

        <a
          href={formatWhatsappLink(order)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-10 items-center gap-2 rounded-md border border-emerald-500/40 bg-emerald-500/15 px-4 text-xs font-semibold text-emerald-400 hover:bg-emerald-500/25"
        >
          <MessageCircle className="h-4 w-4" />
          <span>{t('whatsappContact')}</span>
        </a>
      </div>

      {toast && (
        <div className="flex items-center gap-2 rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-4 py-2.5 text-xs font-medium text-emerald-400">
          <CheckCircle2 className="h-4 w-4" />
          <span>{toast}</span>
        </div>
      )}
      {error && (
        <p className="rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-2.5 text-xs font-medium text-red-500">
          {error}
        </p>
      )}

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Items Table */}
        <section className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] lg:col-span-2">
          <div className="border-b border-[var(--border-hairline)] px-5 py-4">
            <h2 className="text-base font-bold">{t('itemsTitle')}</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-start text-sm">
              <thead>
                <tr className="border-b border-[var(--border-hairline)] text-xs text-[var(--text-muted)]">
                  <th className="px-5 py-3 text-start font-medium">{t('product')}</th>
                  <th className="px-5 py-3 text-start font-medium">{t('variant')}</th>
                  <th className="px-5 py-3 text-end font-medium">{t('qty')}</th>
                  <th className="px-5 py-3 text-end font-medium">{t('unitPrice')}</th>
                  <th className="px-5 py-3 text-end font-medium">{t('lineTotal')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-hairline)]">
                {(order.items ?? []).map((item) => (
                  <tr key={item.id}>
                    <td className="px-5 py-3 font-medium">{item.productName}</td>
                    <td className="px-5 py-3 text-xs text-[var(--text-secondary)]">
                      {item.size} / {item.color}
                    </td>
                    <td className="px-5 py-3 text-end font-mono tabular-nums">{item.quantity}</td>
                    <td className="px-5 py-3 text-end font-mono tabular-nums">
                      {formatCurrency(item.unitPrice, locale)}
                    </td>
                    <td className="px-5 py-3 text-end font-mono font-bold tabular-nums">
                      {formatCurrency(item.unitPrice * item.quantity, locale)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="space-y-1.5 border-t border-[var(--border-hairline)] px-5 py-4 text-sm">
            <div className="flex justify-between text-[var(--text-secondary)]">
              <span>{t('subtotal')}</span>
              <span className="font-mono tabular-nums">{formatCurrency(order.subtotal, locale)}</span>
            </div>
            <div className="flex justify-between text-[var(--text-secondary)]">
              <span>{t('shipping')}</span>
              <span className="font-mono tabular-nums">{formatCurrency(order.shippingFee, locale)}</span>
            </div>
            <div className="flex justify-between border-t border-[var(--border-hairline)] pt-2 font-bold">
              <span>{t('total')}</span>
              <span className="font-mono text-base text-[var(--accent-text)] tabular-nums">
                {formatCurrency(order.total, locale)}
              </span>
            </div>
          </div>
        </section>

        {/* Customer + Status + Notes */}
        <div className="space-y-5">
          <section className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-2 text-sm">
            <h2 className="text-base font-bold">{t('customerInfo')}</h2>
            <p className="font-semibold">{order.customerName}</p>
            <p className="font-mono text-xs text-[var(--text-secondary)]">{order.phone}</p>
            {order.email && <p className="text-xs text-[var(--text-secondary)]">{order.email}</p>}
            <p className="pt-1 text-xs text-[var(--text-secondary)]">
              {order.address}, {order.city}
            </p>
            {order.notes && (
              <p className="mt-2 rounded-lg bg-[var(--bg-canvas)] p-2.5 text-xs text-[var(--text-secondary)]">
                {order.notes}
              </p>
            )}
          </section>

          <section className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-3">
            <label htmlFor="order-status-select" className="block text-sm font-bold">
              {t('statusLabel')}
            </label>
            <select
              id="order-status-select"
              value={status}
              onChange={(e) => setStatus(e.target.value as OrderStatus)}
              className="h-10 w-full rounded-md border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 text-sm text-[var(--text-primary)]"
            >
              {STATUS_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {t(`statuses.${opt}`)}
                </option>
              ))}
            </select>
            <Button size="sm" onClick={handleSaveStatus} disabled={savingStatus} className="w-full">
              {t('updateStatus')}
            </Button>
          </section>

          <section className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-3">
            <label htmlFor="internal-notes" className="block text-sm font-bold">
              {t('internalNotes')}
            </label>
            <textarea
              id="internal-notes"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={t('notesPlaceholder')}
              className="w-full rounded-md border border-[var(--border-strong)] bg-[var(--bg-canvas)] p-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
            />
            <Button
              size="sm"
              variant="outline"
              onClick={handleSaveNotes}
              disabled={savingNotes}
              className="w-full"
            >
              {t('saveNotes')}
            </Button>
          </section>
        </div>
      </div>
    </div>
  );
}
