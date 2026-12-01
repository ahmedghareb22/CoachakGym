import 'server-only';
import { eq } from 'drizzle-orm';
import { getReadyDb } from '@/db';
import { settingsTable } from '@/db/schema';
import type { AdminSettings } from '@/types';

const DEFAULT_SETTINGS: AdminSettings = {
  telegramEnabled: true,
  shippingFee: 0,
  adminWhatsapp: '13105550194',
};

export async function getSettingValue(key: string): Promise<string | null> {
  const db = await getReadyDb();
  if (!db) return null;
  try {
    const rows = await db
      .select()
      .from(settingsTable)
      .where(eq(settingsTable.key, key))
      .limit(1);
    return rows[0]?.value ?? null;
  } catch {
    return null;
  }
}

export async function upsertSettingValue(key: string, value: string): Promise<void> {
  const db = await getReadyDb();
  if (!db) {
    throw new Error('Turso database is not configured.');
  }
  const now = new Date().toISOString();
  await db
    .insert(settingsTable)
    .values({ key, value, updated_at: now })
    .onConflictDoUpdate({
      target: settingsTable.key,
      set: { value, updated_at: now },
    });
}

export async function getAdminSettings(): Promise<AdminSettings> {
  const db = await getReadyDb();
  if (!db) return DEFAULT_SETTINGS;

  try {
    const rows = await db.select().from(settingsTable);
    const map = new Map(rows.map((r) => [r.key, r.value]));
    const shippingParsed = Number(map.get('shipping_fee') ?? DEFAULT_SETTINGS.shippingFee);

    return {
      telegramEnabled: map.get('telegram_notifications_enabled') !== 'false',
      shippingFee: Number.isFinite(shippingParsed) && shippingParsed >= 0 ? shippingParsed : 0,
      adminWhatsapp: map.get('admin_whatsapp') || DEFAULT_SETTINGS.adminWhatsapp,
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}
