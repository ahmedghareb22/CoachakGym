import { NextRequest, NextResponse } from 'next/server';
import { getAdminProducts } from '@/db/queries/products';
import { getAdminSession } from '@/lib/auth';
import { buildProductsExcelBuffer } from '@/lib/excel';

export async function GET(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  const { searchParams } = req.nextUrl;
  const activeParam = searchParams.get('active');
  const active =
    activeParam === 'active' || activeParam === 'inactive' || activeParam === 'low-stock'
      ? activeParam
      : 'all';

  const { items } = await getAdminProducts({
    search: searchParams.get('search') ?? undefined,
    category: searchParams.get('category') ?? undefined,
    active,
  });

  const buffer = await buildProductsExcelBuffer(items);
  const dateStamp = new Date().toISOString().slice(0, 10);

  return new NextResponse(Buffer.from(buffer), {
    status: 200,
    headers: {
      'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'Content-Disposition': `attachment; filename="coachak-products-${dateStamp}.xlsx"`,
      'Cache-Control': 'no-store',
    },
  });
}
