import { NextRequest, NextResponse } from 'next/server';
import { getAdminOrdersForExport } from '@/db/queries/orders';
import { getAdminSession } from '@/lib/auth';
import { buildOrdersExcelBuffer } from '@/lib/excel';

export async function GET(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  const { searchParams } = req.nextUrl;
  const orders = await getAdminOrdersForExport({
    search: searchParams.get('search') ?? undefined,
    status: searchParams.get('status') ?? undefined,
    dateFrom: searchParams.get('dateFrom') ?? undefined,
    dateTo: searchParams.get('dateTo') ?? undefined,
  });

  const buffer = await buildOrdersExcelBuffer(orders);
  const dateStamp = new Date().toISOString().slice(0, 10);

  return new NextResponse(Buffer.from(buffer), {
    status: 200,
    headers: {
      'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'Content-Disposition': `attachment; filename="coachak-orders-${dateStamp}.xlsx"`,
      'Cache-Control': 'no-store',
    },
  });
}
