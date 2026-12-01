import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { getAdminOrderById } from '@/features/orders/queries';
import { requireAdminSession } from '@/lib/auth';
import { OrderDetailView } from '@/features/admin/components/OrderDetailView';

export const dynamic = 'force-dynamic';

export default async function AdminOrderDetailPage({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}) {
  const { locale, id } = await params;
  setRequestLocale(locale);
  await requireAdminSession(locale);

  const order = await getAdminOrderById(id);
  if (!order) {
    notFound();
  }

  return <OrderDetailView order={order} />;
}
