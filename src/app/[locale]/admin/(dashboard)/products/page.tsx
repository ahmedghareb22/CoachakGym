import { setRequestLocale } from 'next-intl/server';
import { getAdminProducts } from '@/db/queries/products';
import { requireAdminSession } from '@/lib/auth';
import { ProductsManager } from '@/features/admin/components/ProductsManager';

export const dynamic = 'force-dynamic';

export default async function AdminProductsPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{
    search?: string;
    category?: string;
    active?: string;
  }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  await requireAdminSession(locale);

  const sp = await searchParams;
  const activeFilter =
    sp.active === 'active' || sp.active === 'inactive' || sp.active === 'low-stock'
      ? sp.active
      : 'all';

  const { items } = await getAdminProducts({
    search: sp.search,
    category: sp.category,
    active: activeFilter,
  });

  return (
    <ProductsManager
      items={items}
      initialFilters={{
        search: sp.search ?? '',
        category: sp.category ?? 'all',
        active: activeFilter,
      }}
    />
  );
}
