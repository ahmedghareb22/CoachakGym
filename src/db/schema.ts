import { integer, real, sqliteTable, text } from 'drizzle-orm/sqlite-core';

export interface DbProductColor {
  name_en: string;
  name_ar: string;
  hex: string;
}

export interface DbProductSpec {
  label_en: string;
  label_ar: string;
  value_en: string;
  value_ar: string;
}

export const productsTable = sqliteTable('products', {
  id: text('id').primaryKey(),
  slug: text('slug').notNull().unique(),
  name_en: text('name_en').notNull(),
  name_ar: text('name_ar').notNull(),
  subtitle_en: text('subtitle_en').notNull().default(''),
  subtitle_ar: text('subtitle_ar').notNull().default(''),
  description_en: text('description_en').notNull(),
  description_ar: text('description_ar').notNull(),
  price: real('price').notNull(),
  compare_at_price: real('compare_at_price'),
  category: text('category').notNull(),
  images: text('images', { mode: 'json' }).$type<string[]>().notNull(),
  sizes: text('sizes', { mode: 'json' }).$type<string[]>().notNull(),
  colors: text('colors', { mode: 'json' }).$type<DbProductColor[]>().notNull(),
  specs: text('specs', { mode: 'json' }).$type<DbProductSpec[]>().notNull(),
  visual_kind: text('visual_kind').notNull().default('dumbbell-photo'),
  secondary_visual_kind: text('secondary_visual_kind').notNull().default('wraps-svg'),
  stock: integer('stock').notNull().default(20),
  is_active: integer('is_active', { mode: 'boolean' }).notNull().default(true),
  is_featured: integer('is_featured', { mode: 'boolean' }).notNull().default(false),
  rating: real('rating').notNull().default(4.9),
  review_count: integer('review_count').notNull().default(0),
  created_at: text('created_at').notNull(),
  updated_at: text('updated_at').notNull(),
});

export const ordersTable = sqliteTable('orders', {
  id: text('id').primaryKey(),
  order_number: text('order_number').notNull().unique(),
  customer_name: text('customer_name').notNull(),
  phone: text('phone').notNull(),
  email: text('email'),
  address: text('address').notNull(),
  city: text('city').notNull(),
  notes: text('notes').notNull().default(''),
  internal_notes: text('internal_notes').notNull().default(''),
  subtotal: real('subtotal').notNull(),
  shipping_fee: real('shipping_fee').notNull().default(0),
  total: real('total').notNull(),
  status: text('status').notNull().default('new'),
  created_at: text('created_at').notNull(),
});

export const orderItemsTable = sqliteTable('order_items', {
  id: text('id').primaryKey(),
  order_id: text('order_id')
    .notNull()
    .references(() => ordersTable.id, { onDelete: 'cascade' }),
  product_id: text('product_id').notNull(),
  product_name: text('product_name').notNull(),
  unit_price: real('unit_price').notNull(),
  quantity: integer('quantity').notNull(),
  size: text('size').notNull(),
  color: text('color').notNull(),
});

export const settingsTable = sqliteTable('settings', {
  key: text('key').primaryKey(),
  value: text('value').notNull(),
  updated_at: text('updated_at').notNull(),
});

export type ProductRow = typeof productsTable.$inferSelect;
export type NewProductRow = typeof productsTable.$inferInsert;
export type OrderRow = typeof ordersTable.$inferSelect;
export type NewOrderRow = typeof ordersTable.$inferInsert;
export type OrderItemRow = typeof orderItemsTable.$inferSelect;
export type SettingRow = typeof settingsTable.$inferSelect;
