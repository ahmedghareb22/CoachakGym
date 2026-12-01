import 'server-only';
import { desc, eq, inArray } from 'drizzle-orm';
import { getReadyDb } from '@/db';
import { orderItemsTable, ordersTable, productsTable, type OrderItemRow, type OrderRow } from '@/db/schema';
import type { OrderItemRecord, OrderRecord, OrderStatus } from '@/types';

export interface OrderFilters {
  search?: string;
  status?: string;
  dateFrom?: string;
  dateTo?: string;
  page?: number;
  pageSize?: number;
}

export interface DailyOrderPoint {
  date: string;
  label: string;
  orders: number;
  revenue: number;
}

export interface OverviewStats {
  dbConnected: boolean;
  totalOrders: number;
  newOrdersToday: number;
  totalRevenue: number;
  totalProducts: number;
  lowStockCount: number;
  dailySeries: DailyOrderPoint[];
  recentOrders: OrderRecord[];
}

function mapOrderRow(row: OrderRow, items?: OrderItemRow[]): OrderRecord {
  const mappedItems: OrderItemRecord[] | undefined = items?.map((item) => ({
    id: item.id,
    orderId: item.order_id,
    productId: item.product_id,
    productName: item.product_name,
    unitPrice: item.unit_price,
    quantity: item.quantity,
    size: item.size,
    color: item.color,
  }));

  return {
    id: row.id,
    orderNumber: row.order_number,
    customerName: row.customer_name,
    phone: row.phone,
    email: row.email,
    address: row.address,
    city: row.city,
    notes: row.notes,
    internalNotes: row.internal_notes,
    subtotal: row.subtotal,
    shippingFee: row.shipping_fee,
    total: row.total,
    status: row.status as OrderStatus,
    createdAt: row.created_at,
    items: mappedItems,
  };
}

function filterOrdersInMemory(rows: OrderRow[], filters: OrderFilters): OrderRow[] {
  const q = filters.search?.trim().toLowerCase() ?? '';
  const statusFilter = filters.status && filters.status !== 'all' ? filters.status : null;
  const fromMs = filters.dateFrom ? Date.parse(`${filters.dateFrom}T00:00:00.000Z`) : null;
  const toMs = filters.dateTo ? Date.parse(`${filters.dateTo}T23:59:59.999Z`) : null;

  return rows.filter((row) => {
    if (statusFilter && row.status !== statusFilter) return false;
    const createdMs = Date.parse(row.created_at);
    if (fromMs !== null && !Number.isNaN(fromMs) && createdMs < fromMs) return false;
    if (toMs !== null && !Number.isNaN(toMs) && createdMs > toMs) return false;
    if (q) {
      const hay = `${row.order_number} ${row.customer_name} ${row.phone} ${row.email ?? ''} ${row.city}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

export async function getAdminOrders(filters: OrderFilters = {}): Promise<{
  dbConnected: boolean;
  orders: OrderRecord[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}> {
  const page = Math.max(1, filters.page ?? 1);
  const pageSize = Math.max(1, Math.min(100, filters.pageSize ?? 15));
  const db = await getReadyDb();

  if (!db) {
    return { dbConnected: false, orders: [], total: 0, page, pageSize, totalPages: 1 };
  }

  try {
    const allRows = await db.select().from(ordersTable).orderBy(desc(ordersTable.created_at));
    const filtered = filterOrdersInMemory(allRows, filters);
    const total = filtered.length;
    const totalPages = Math.max(1, Math.ceil(total / pageSize));
    const offset = (page - 1) * pageSize;
    const sliced = filtered.slice(offset, offset + pageSize);

    return {
      dbConnected: true,
      orders: sliced.map((row) => mapOrderRow(row)),
      total,
      page,
      pageSize,
      totalPages,
    };
  } catch {
    return { dbConnected: false, orders: [], total: 0, page, pageSize, totalPages: 1 };
  }
}

export async function getAdminOrdersForExport(filters: OrderFilters = {}): Promise<OrderRecord[]> {
  const db = await getReadyDb();
  if (!db) return [];

  const allRows = await db.select().from(ordersTable).orderBy(desc(ordersTable.created_at));
  const filtered = filterOrdersInMemory(allRows, filters);
  if (filtered.length === 0) return [];

  const orderIds = filtered.map((o) => o.id);
  const itemRows = await db
    .select()
    .from(orderItemsTable)
    .where(inArray(orderItemsTable.order_id, orderIds));

  const itemsByOrder = new Map<string, OrderItemRow[]>();
  for (const item of itemRows) {
    const bucket = itemsByOrder.get(item.order_id) ?? [];
    bucket.push(item);
    itemsByOrder.set(item.order_id, bucket);
  }

  return filtered.map((row) => mapOrderRow(row, itemsByOrder.get(row.id) ?? []));
}

export async function getAdminOrderById(id: string): Promise<OrderRecord | null> {
  const db = await getReadyDb();
  if (!db) return null;

  try {
    const rows = await db.select().from(ordersTable).where(eq(ordersTable.id, id)).limit(1);
    const order = rows[0];
    if (!order) return null;

    const items = await db
      .select()
      .from(orderItemsTable)
      .where(eq(orderItemsTable.order_id, order.id));

    return mapOrderRow(order, items);
  } catch {
    return null;
  }
}

export async function getOrderOverviewStats(): Promise<OverviewStats> {
  const todayIso = new Date().toISOString().slice(0, 10);
  const dayBuckets: DailyOrderPoint[] = [];
  for (let i = 13; i >= 0; i -= 1) {
    const d = new Date();
    d.setUTCDate(d.getUTCDate() - i);
    const iso = d.toISOString().slice(0, 10);
    dayBuckets.push({
      date: iso,
      label: iso.slice(5),
      orders: 0,
      revenue: 0,
    });
  }

  const db = await getReadyDb();
  if (!db) {
    return {
      dbConnected: false,
      totalOrders: 0,
      newOrdersToday: 0,
      totalRevenue: 0,
      totalProducts: 0,
      lowStockCount: 0,
      dailySeries: dayBuckets,
      recentOrders: [],
    };
  }

  try {
    const [allOrders, allProducts] = await Promise.all([
      db.select().from(ordersTable).orderBy(desc(ordersTable.created_at)),
      db.select().from(productsTable),
    ]);

    const bucketMap = new Map(dayBuckets.map((b) => [b.date, b]));
    let newOrdersToday = 0;
    let totalRevenue = 0;

    for (const order of allOrders) {
      const dateKey = order.created_at.slice(0, 10);
      if (dateKey === todayIso) {
        newOrdersToday += 1;
      }
      if (order.status !== 'cancelled') {
        totalRevenue += order.total;
      }
      const bucket = bucketMap.get(dateKey);
      if (bucket) {
        bucket.orders += 1;
        if (order.status !== 'cancelled') {
          bucket.revenue += order.total;
        }
      }
    }

    const lowStockCount = allProducts.filter((p) => p.is_active && p.stock <= 5).length;

    return {
      dbConnected: true,
      totalOrders: allOrders.length,
      newOrdersToday,
      totalRevenue,
      totalProducts: allProducts.length,
      lowStockCount,
      dailySeries: dayBuckets,
      recentOrders: allOrders.slice(0, 8).map((row) => mapOrderRow(row)),
    };
  } catch {
    return {
      dbConnected: false,
      totalOrders: 0,
      newOrdersToday: 0,
      totalRevenue: 0,
      totalProducts: 0,
      lowStockCount: 0,
      dailySeries: dayBuckets,
      recentOrders: [],
    };
  }
}
