'use server';

import crypto from 'node:crypto';
import { revalidatePath, revalidateTag } from 'next/cache';
import { headers } from 'next/headers';
import { and, desc, eq, gte, inArray, sql } from 'drizzle-orm';
import { getReadyDb } from '@/db';
import { orderItemsTable, ordersTable, productsTable } from '@/db/schema';
import { getAdminSettings } from '@/db/queries/settings';
import { assertAdminSession } from '@/lib/auth';
import { checkRateLimit } from '@/lib/rateLimit';
import type { OrderItemRecord, OrderRecord, OrderStatus } from '@/types';
import { notifyOrderCreated } from './notify';
import {
  checkoutOrderSchema,
  updateOrderNotesSchema,
  updateOrderStatusSchema,
  type CheckoutOrderInput,
} from './schema';

export interface CreateOrderResult {
  ok: boolean;
  orderNumber?: string;
  total?: number;
  shippingFee?: number;
  error?: string;
}

export async function createOrderAction(rawInput: CheckoutOrderInput): Promise<CreateOrderResult> {
  const parsed = checkoutOrderSchema.safeParse(rawInput);
  if (!parsed.success) {
    return { ok: false, error: 'Please complete all required checkout fields.' };
  }

  const input = parsed.data;
  if (input.honeypot && input.honeypot.trim().length > 0) {
    return { ok: false, error: 'Unable to submit order.' };
  }

  const headerStore = await headers();
  const forwarded = headerStore.get('x-forwarded-for') ?? headerStore.get('x-real-ip') ?? 'local';
  const clientIp = forwarded.split(',')[0]?.trim() || 'local';
  const rate = checkRateLimit(`order:${clientIp}`, 10, 10 * 60 * 1000);
  if (!rate.allowed) {
    return {
      ok: false,
      error: `Too many checkout attempts. Please wait ${rate.retryAfterSec}s and try again.`,
    };
  }

  const db = await getReadyDb();
  if (!db) {
    return {
      ok: false,
      error: 'Store database is not configured yet. Set TURSO_DATABASE_URL and run db:push && db:seed.',
    };
  }

  try {
    const productIds = Array.from(new Set(input.items.map((item) => item.productId)));
    const dbProducts = await db
      .select()
      .from(productsTable)
      .where(inArray(productsTable.id, productIds));

    const productMap = new Map(dbProducts.map((p) => [p.id, p]));
    const requestedQtyByProduct = new Map<string, number>();

    for (const item of input.items) {
      requestedQtyByProduct.set(
        item.productId,
        (requestedQtyByProduct.get(item.productId) ?? 0) + item.quantity
      );
    }

    for (const [productId, totalQty] of requestedQtyByProduct.entries()) {
      const product = productMap.get(productId);
      if (!product || !product.is_active) {
        return { ok: false, error: 'One or more products in your bag are no longer available.' };
      }
      if (product.stock < totalQty) {
        return {
          ok: false,
          error: `Insufficient stock for ${product.name_en} (${product.stock} remaining).`,
        };
      }
    }

    const settings = await getAdminSettings();
    const shippingFee = settings.shippingFee;

    let subtotal = 0;
    const itemSnapshots = input.items.map((item) => {
      const product = productMap.get(item.productId)!;
      const lineTotal = product.price * item.quantity;
      subtotal += lineTotal;
      return {
        id: crypto.randomUUID(),
        productId: product.id,
        productName: product.name_en,
        unitPrice: product.price,
        quantity: item.quantity,
        size: item.size,
        color: item.color,
      };
    });

    subtotal = Number(subtotal.toFixed(2));
    const total = Number((subtotal + shippingFee).toFixed(2));
    const orderId = crypto.randomUUID();
    const createdAt = new Date().toISOString();

    const createdOrderNumber = await db.transaction(async (tx) => {
      const latestOrders = await tx
        .select({ order_number: ordersTable.order_number })
        .from(ordersTable)
        .orderBy(desc(ordersTable.created_at))
        .limit(50);

      let maxNum = 1000;
      for (const row of latestOrders) {
        const numeric = Number.parseInt(row.order_number.replace('#', ''), 10);
        if (Number.isFinite(numeric) && numeric > maxNum) {
          maxNum = numeric;
        }
      }
      const orderNumber = `#${maxNum + 1}`;

      await tx.insert(ordersTable).values({
        id: orderId,
        order_number: orderNumber,
        customer_name: input.customerName,
        phone: input.phone,
        email: input.email ? input.email : null,
        address: input.address,
        city: input.city,
        notes: input.notes ?? '',
        internal_notes: '',
        subtotal,
        shipping_fee: shippingFee,
        total,
        status: 'new',
        created_at: createdAt,
      });

      await tx.insert(orderItemsTable).values(
        itemSnapshots.map((snap) => ({
          id: snap.id,
          order_id: orderId,
          product_id: snap.productId,
          product_name: snap.productName,
          unit_price: snap.unitPrice,
          quantity: snap.quantity,
          size: snap.size,
          color: snap.color,
        }))
      );

      for (const [productId, totalQty] of requestedQtyByProduct.entries()) {
        const updated = await tx
          .update(productsTable)
          .set({
            stock: sql`${productsTable.stock} - ${totalQty}`,
            updated_at: createdAt,
          })
          .where(and(eq(productsTable.id, productId), gte(productsTable.stock, totalQty)))
          .returning({ id: productsTable.id });

        if (updated.length === 0) {
          throw new Error('OUT_OF_STOCK');
        }
      }

      return orderNumber;
    });

    const orderItemsRecord: OrderItemRecord[] = itemSnapshots.map((snap) => ({
      ...snap,
      orderId,
    }));

    const orderRecord: OrderRecord = {
      id: orderId,
      orderNumber: createdOrderNumber,
      customerName: input.customerName,
      phone: input.phone,
      email: input.email ? input.email : null,
      address: input.address,
      city: input.city,
      notes: input.notes ?? '',
      internalNotes: '',
      subtotal,
      shippingFee,
      total,
      status: 'new',
      createdAt,
      items: orderItemsRecord,
    };

    revalidateTag('products');
    revalidatePath('/en/shop', 'layout');
    revalidatePath('/ar/shop', 'layout');
    revalidatePath('/en/admin', 'layout');
    revalidatePath('/ar/admin', 'layout');

    await notifyOrderCreated(orderRecord);

    return {
      ok: true,
      orderNumber: createdOrderNumber,
      total,
      shippingFee,
    };
  } catch (err) {
    if (err instanceof Error && err.message === 'OUT_OF_STOCK') {
      return { ok: false, error: 'Insufficient stock for one of your selected items.' };
    }
    console.error('[createOrderAction] Transaction error:', err);
    return { ok: false, error: 'Could not place your order. Please verify your details and try again.' };
  }
}

export async function updateOrderStatusAction(input: {
  orderId: string;
  status: OrderStatus;
}): Promise<{ ok: boolean; error?: string }> {
  await assertAdminSession();
  const parsed = updateOrderStatusSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: 'Invalid status payload.' };
  }

  const db = await getReadyDb();
  if (!db) {
    return { ok: false, error: 'Database not configured.' };
  }

  await db
    .update(ordersTable)
    .set({ status: parsed.data.status })
    .where(eq(ordersTable.id, parsed.data.orderId));

  revalidatePath('/en/admin', 'layout');
  revalidatePath('/ar/admin', 'layout');
  return { ok: true };
}

export async function updateOrderNotesAction(input: {
  orderId: string;
  internalNotes: string;
}): Promise<{ ok: boolean; error?: string }> {
  await assertAdminSession();
  const parsed = updateOrderNotesSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: 'Notes exceed maximum allowed length.' };
  }

  const db = await getReadyDb();
  if (!db) {
    return { ok: false, error: 'Database not configured.' };
  }

  await db
    .update(ordersTable)
    .set({ internal_notes: parsed.data.internalNotes })
    .where(eq(ordersTable.id, parsed.data.orderId));

  revalidatePath('/en/admin', 'layout');
  revalidatePath('/ar/admin', 'layout');
  return { ok: true };
}
