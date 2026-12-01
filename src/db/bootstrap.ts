import type { Client } from '@libsql/client';
import type { LibSQLDatabase } from 'drizzle-orm/libsql';
import { products as staticProducts } from '../data/products';
import * as schema from './schema';

const SCHEMA_STATEMENTS = [
  `CREATE TABLE IF NOT EXISTS products (
    id TEXT PRIMARY KEY NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    name_en TEXT NOT NULL,
    name_ar TEXT NOT NULL,
    subtitle_en TEXT NOT NULL DEFAULT '',
    subtitle_ar TEXT NOT NULL DEFAULT '',
    description_en TEXT NOT NULL,
    description_ar TEXT NOT NULL,
    price REAL NOT NULL,
    compare_at_price REAL,
    category TEXT NOT NULL,
    images TEXT NOT NULL,
    sizes TEXT NOT NULL,
    colors TEXT NOT NULL,
    specs TEXT NOT NULL,
    visual_kind TEXT NOT NULL DEFAULT 'dumbbell-photo',
    secondary_visual_kind TEXT NOT NULL DEFAULT 'wraps-svg',
    stock INTEGER NOT NULL DEFAULT 20,
    is_active INTEGER NOT NULL DEFAULT 1,
    is_featured INTEGER NOT NULL DEFAULT 0,
    rating REAL NOT NULL DEFAULT 4.9,
    review_count INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS orders (
    id TEXT PRIMARY KEY NOT NULL,
    order_number TEXT NOT NULL UNIQUE,
    customer_name TEXT NOT NULL,
    phone TEXT NOT NULL,
    email TEXT,
    address TEXT NOT NULL,
    city TEXT NOT NULL,
    notes TEXT NOT NULL DEFAULT '',
    internal_notes TEXT NOT NULL DEFAULT '',
    subtotal REAL NOT NULL,
    shipping_fee REAL NOT NULL DEFAULT 0,
    total REAL NOT NULL,
    status TEXT NOT NULL DEFAULT 'new',
    created_at TEXT NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS order_items (
    id TEXT PRIMARY KEY NOT NULL,
    order_id TEXT NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
    product_id TEXT NOT NULL,
    product_name TEXT NOT NULL,
    unit_price REAL NOT NULL,
    quantity INTEGER NOT NULL,
    size TEXT NOT NULL,
    color TEXT NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS settings (
    key TEXT PRIMARY KEY NOT NULL,
    value TEXT NOT NULL,
    updated_at TEXT NOT NULL
  )`,
];

export async function ensureDbTables(client: Client): Promise<void> {
  await client.batch(SCHEMA_STATEMENTS, 'write');
}

const CATALOG_V2_IDS = new Set([
  'prod-cast-kettlebell',
  'prod-compression-tee',
  'prod-quicklock-belt',
  'prod-obsidian-flask',
]);

async function insertSeedProducts(
  db: LibSQLDatabase<typeof schema>,
  items: typeof staticProducts,
  now: string
) {
  for (const item of items) {
    await db
      .insert(schema.productsTable)
      .values({
        id: item.id,
        slug: item.slug,
        name_en: item.name.en,
        name_ar: item.name.ar,
        subtitle_en: item.subtitle.en,
        subtitle_ar: item.subtitle.ar,
        description_en: item.description.en,
        description_ar: item.description.ar,
        price: item.price,
        compare_at_price: item.compareAtPrice ?? null,
        category: item.category,
        images: item.images ?? [],
        sizes: item.sizes,
        colors: item.colors.map((c) => ({
          name_en: c.name.en,
          name_ar: c.name.ar,
          hex: c.hex,
        })),
        specs: item.specs.map((s) => ({
          label_en: s.label.en,
          label_ar: s.label.ar,
          value_en: s.value.en,
          value_ar: s.value.ar,
        })),
        visual_kind: item.visualKind,
        secondary_visual_kind: item.secondaryVisualKind,
        stock: item.stock ?? (item.inStock ? 24 : 0),
        is_active: true,
        is_featured: item.featured,
        rating: item.rating,
        review_count: item.reviewCount,
        created_at: now,
        updated_at: now,
      })
      .onConflictDoNothing({ target: schema.productsTable.slug });
  }
}

export async function seedInitialData(
  db: LibSQLDatabase<typeof schema>,
  options: { onlyIfEmpty?: boolean } = {}
): Promise<void> {
  const now = new Date().toISOString();

  if (options.onlyIfEmpty) {
    const existing = await db.select({ id: schema.productsTable.id }).from(schema.productsTable).limit(1);
    if (existing.length > 0) {
      const existingSettings = await db.select().from(schema.settingsTable);
      const seededV2 = existingSettings.some((s) => s.key === 'catalog_v2_seeded');
      if (!seededV2) {
        const v2Products = staticProducts.filter((item) => CATALOG_V2_IDS.has(item.id));
        await insertSeedProducts(db, v2Products, now);
        await db
          .insert(schema.settingsTable)
          .values({ key: 'catalog_v2_seeded', value: '1', updated_at: now })
          .onConflictDoNothing({ target: schema.settingsTable.key });
      }
      return;
    }
  }

  await insertSeedProducts(db, staticProducts, now);

  const defaultSettings: Array<{ key: string; value: string }> = [
    { key: 'telegram_notifications_enabled', value: 'true' },
    { key: 'shipping_fee', value: '0' },
    { key: 'admin_whatsapp', value: '13105550194' },
    { key: 'catalog_v2_seeded', value: '1' },
  ];

  for (const setting of defaultSettings) {
    await db
      .insert(schema.settingsTable)
      .values({
        key: setting.key,
        value: setting.value,
        updated_at: now,
      })
      .onConflictDoNothing({ target: schema.settingsTable.key });
  }
}
