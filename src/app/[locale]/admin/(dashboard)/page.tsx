import { getTranslations, setRequestLocale } from 'next-intl/server';
import { getOrderOverviewStats } from '@/features/orders/queries';
import { requireAdminSession } from '@/lib/auth';
import { OrdersChart } from '@/features/admin/components/OrdersChart';
import { OverviewStatsGrid } from '@/features/admin/components/OverviewStats';
import { RecentOrdersTable } from '@/features/admin/components/RecentOrdersTable';

export const dynamic = 'force-dynamic';

export default async function AdminOverviewPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  await requireAdminSession(locale);

  const [t, stats] = await Promise.all([
    getTranslations('admin.overview'),
    getOrderOverviewStats(),
  ]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display-heading text-3xl font-extrabold uppercase tracking-tight">
          {t('title')}
        </h1>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">{t('subtitle')}</p>
      </div>

      <OverviewStatsGrid stats={stats} />
      <OrdersChart data={stats.dailySeries} />
      <RecentOrdersTable orders={stats.recentOrders} />
    </div>
  );
}
