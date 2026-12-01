import 'server-only';
import { unstable_cache } from 'next/cache';
import { desc, eq } from 'drizzle-orm';
import { products as fallbackProducts } from '@/data/products';
import { getReadyDb } from '@/db';
import { productsTable, type ProductRow } from '@/db/schema';
import type { Product, ProductCategory, ProductVisualKind } from '@/types';

const VALID_CATEGORIES = new Set<ProductCategory>([
  'dumbbells',
  'bands',
  'gloves',
  'belts',
  'shakers',
  'apparel',
  'mats',
  'accessories',
]);

const VALID_VISUALS = new Set<ProductVisualKind>([
  'dumbbell-photo',
  'apparel-photo',
  'kettlebell-photo',
  'belt-svg',
  'shaker-svg',
  'bands-svg',
  'gloves-svg',
  'mat-svg',
  'wraps-svg',
]);

export function mapProductRowToProduct(row: ProductRow): Product {
  const category = VALID_CATEGORIES.has(row.category as ProductCategory)
    ? (row.category as ProductCategory)
    : 'accessories';

  const visualKind = VALID_VISUALS.has(row.visual_kind as ProductVisualKind)
    ? (row.visual_kind as ProductVisualKind)
    : 'dumbbell-photo';

  const secondaryVisualKind = VALID_VISUALS.has(row.secondary_visual_kind as ProductVisualKind)
    ? (row.secondary_visual_kind as ProductVisualKind)
    : 'wraps-svg';

  const images = Array.isArray(row.images) ? row.images.filter((u) => typeof u === 'string' && u.length > 0) : [];
  const sizes = Array.isArray(row.sizes) && row.sizes.length > 0 ? row.sizes : ['Standard'];
  const colors =
    Array.isArray(row.colors) && row.colors.length > 0
      ? row.colors.map((c) => ({
          name: { en: c.name_en, ar: c.name_ar },
          hex: c.hex,
        }))
      : [{ name: { en: 'Obsidian', ar: 'أسود' }, hex: '#18181B' }];

  const specs = Array.isArray(row.specs)
    ? row.specs.map((s) => ({
        label: { en: s.label_en, ar: s.label_ar },
        value: { en: s.value_en, ar: s.value_ar },
      }))
    : [];

  return {
    id: row.id,
    slug: row.slug,
    category,
    name: { en: row.name_en, ar: row.name_ar },
    subtitle: {
      en: row.subtitle_en || row.description_en.slice(0, 72),
      ar: row.subtitle_ar || row.description_ar.slice(0, 72),
    },
    description: { en: row.description_en, ar: row.description_ar },
    price: row.price,
    compareAtPrice: row.compare_at_price ?? undefined,
    currency: 'USD',
    inStock: row.stock > 0,
    stock: row.stock,
    isActive: row.is_active,
    featured: row.is_featured,
    images,
    visualKind,
    secondaryVisualKind,
    imageAlt: { en: row.name_en, ar: row.name_ar },
    sizes,
    colors,
    specs,
    rating: row.rating,
    reviewCount: row.review_count,
  };
}

async function fetchPublicProductsUncached(): Promise<Product[]> {
  const db = await getReadyDb();
  if (!db) {
    return fallbackProducts;
  }

  try {
    const rows = await db
      .select()
      .from(productsTable)
      .where(eq(productsTable.is_active, true))
      .orderBy(desc(productsTable.is_featured), desc(productsTable.created_at));

    if (rows.length === 0) {
      return fallbackProducts;
    }

    return rows.map(mapProductRowToProduct);
  } catch {
    return fallbackProducts;
  }
}

export const getCachedPublicProducts = unstable_cache(
  fetchPublicProductsUncached,
  ['public-products-list'],
  { tags: ['products'], revalidate: 60 }
);

export async function getCachedProductBySlug(slug: string): Promise<Product | null> {
  const list = await getCachedPublicProducts();
  return list.find((p) => p.slug === slug) ?? null;
}

export interface AdminProductFilter {
  search?: string;
  category?: string;
  active?: 'all' | 'active' | 'inactive' | 'low-stock';
}

export async function getAdminProducts(
  filters: AdminProductFilter = {}
): Promise<{ items: ProductRow[]; dbConnected: boolean }> {
  const db = await getReadyDb();
  if (!db) {
    return { items: [], dbConnected: false };
  }

  try {
    const rows = await db.select().from(productsTable).orderBy(desc(productsTable.updated_at));
    const q = filters.search?.trim().toLowerCase() ?? '';

    const filtered = rows.filter((row) => {
      if (filters.category && filters.category !== 'all' && row.category !== filters.category) {
        return false;
      }
      if (filters.active === 'active' && !row.is_active) return false;
      if (filters.active === 'inactive' && row.is_active) return false;
      if (filters.active === 'low-stock' && row.stock > 5) return false;
      if (q) {
        const hay = `${row.name_en} ${row.name_ar} ${row.slug} ${row.category}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    return { items: filtered, dbConnected: true };
  } catch {
    return { items: [], dbConnected: false };
  }
}

export async function getAdminProductById(id: string): Promise<ProductRow | null> {
  const db = await getReadyDb();
  if (!db) return null;
  const rows = await db.select().from(productsTable).where(eq(productsTable.id, id)).limit(1);
  return rows[0] ?? null;
}
