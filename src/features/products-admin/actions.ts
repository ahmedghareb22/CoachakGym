'use server';

import crypto from 'node:crypto';
import { revalidatePath, revalidateTag } from 'next/cache';
import { eq } from 'drizzle-orm';
import { getReadyDb } from '@/db';
import { productsTable } from '@/db/schema';
import { assertAdminSession } from '@/lib/auth';
import { productFormSchema, type ProductFormInput } from './schema';

function revalidateShopAndAdmin() {
  revalidateTag('products');
  revalidatePath('/en', 'page');
  revalidatePath('/ar', 'page');
  revalidatePath('/en/shop', 'layout');
  revalidatePath('/ar/shop', 'layout');
  revalidatePath('/en/admin/products', 'page');
  revalidatePath('/ar/admin/products', 'page');
  revalidatePath('/sitemap.xml');
}

export async function saveProductAction(
  rawInput: ProductFormInput
): Promise<{ ok: boolean; id?: string; error?: string }> {
  await assertAdminSession();

  const parsed = productFormSchema.safeParse(rawInput);
  if (!parsed.success) {
    return {
      ok: false,
      error: parsed.error.issues[0]?.message ?? 'Invalid product fields.',
    };
  }

  const db = await getReadyDb();
  if (!db) {
    return { ok: false, error: 'Turso database is not configured.' };
  }

  const data = parsed.data;
  const now = new Date().toISOString();

  try {
    if (data.id) {
      await db
        .update(productsTable)
        .set({
          slug: data.slug,
          name_en: data.name_en,
          name_ar: data.name_ar,
          subtitle_en: data.subtitle_en,
          subtitle_ar: data.subtitle_ar,
          description_en: data.description_en,
          description_ar: data.description_ar,
          price: data.price,
          compare_at_price: data.compare_at_price ?? null,
          category: data.category,
          stock: data.stock,
          is_active: data.is_active,
          is_featured: data.is_featured,
          visual_kind: data.visual_kind,
          sizes: data.sizes,
          colors: data.colors,
          images: data.images,
          updated_at: now,
        })
        .where(eq(productsTable.id, data.id));

      revalidateShopAndAdmin();
      return { ok: true, id: data.id };
    }

    const newId = `prod-${crypto.randomUUID().slice(0, 8)}`;
    await db.insert(productsTable).values({
      id: newId,
      slug: data.slug,
      name_en: data.name_en,
      name_ar: data.name_ar,
      subtitle_en: data.subtitle_en,
      subtitle_ar: data.subtitle_ar,
      description_en: data.description_en,
      description_ar: data.description_ar,
      price: data.price,
      compare_at_price: data.compare_at_price ?? null,
      category: data.category,
      images: data.images,
      sizes: data.sizes,
      colors: data.colors,
      specs: [],
      visual_kind: data.visual_kind,
      secondary_visual_kind: 'wraps-svg',
      stock: data.stock,
      is_active: data.is_active,
      is_featured: data.is_featured,
      rating: 5.0,
      review_count: 0,
      created_at: now,
      updated_at: now,
    });

    revalidateShopAndAdmin();
    return { ok: true, id: newId };
  } catch (err) {
    const msg = err instanceof Error && err.message.includes('UNIQUE')
      ? 'A product with this slug already exists.'
      : 'Failed to save product.';
    return { ok: false, error: msg };
  }
}

export async function deleteProductAction(id: string): Promise<{ ok: boolean; error?: string }> {
  await assertAdminSession();
  const db = await getReadyDb();
  if (!db) return { ok: false, error: 'Database not configured.' };

  await db.delete(productsTable).where(eq(productsTable.id, id));
  revalidateShopAndAdmin();
  return { ok: true };
}

export async function duplicateProductAction(id: string): Promise<{ ok: boolean; error?: string }> {
  await assertAdminSession();
  const db = await getReadyDb();
  if (!db) return { ok: false, error: 'Database not configured.' };

  const existing = await db.select().from(productsTable).where(eq(productsTable.id, id)).limit(1);
  const source = existing[0];
  if (!source) return { ok: false, error: 'Source product not found.' };

  const now = new Date().toISOString();
  const suffix = Date.now().toString(36).slice(-4);
  const newId = `prod-${crypto.randomUUID().slice(0, 8)}`;

  await db.insert(productsTable).values({
    ...source,
    id: newId,
    slug: `${source.slug}-${suffix}`,
    name_en: `${source.name_en} (Copy)`,
    name_ar: `${source.name_ar} (نسخة)`,
    is_active: false,
    is_featured: false,
    created_at: now,
    updated_at: now,
  });

  revalidateShopAndAdmin();
  return { ok: true };
}
