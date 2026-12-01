import { setRequestLocale } from 'next-intl/server';
import { getAdminOrders } from '@/features/orders/queries';
import { requireAdminSession } from '@/lib/auth';
import { OrdersManager } from '@/features/admin/components/OrdersManager';

export const dynamic = 'force-dynamic';

export default async function AdminOrdersPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{
    search?: string;
    status?: string;
    dateFrom?: string;
    dateTo?: string;
    page?: string;
  }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  await requireAdminSession(locale);

  const sp = await searchParams;
  const parsedPage = Number.parseInt(sp.page ?? '1', 10);
  const result = await getAdminOrders({
    search: sp.search,
    status: sp.status,
    dateFrom: sp.dateFrom,
    dateTo: sp.dateTo,
    page: Number.isFinite(parsedPage) && parsedPage > 0 ? parsedPage : 1,
    pageSize: 15,
  });

  return (
    <OrdersManager
      orders={result.orders}
      total={result.total}
      page={result.page}
      totalPages={result.totalPages}
      initialFilters={{
        search: sp.search ?? '',
        status: sp.status ?? 'all',
        dateFrom: sp.dateFrom ?? '',
        dateTo: sp.dateTo ?? '',
      }}
    />
  );
}
