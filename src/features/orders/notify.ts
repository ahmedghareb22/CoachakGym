import 'server-only';
import { getAdminSettings } from '@/db/queries/settings';
import { sendOrderTelegramAlert } from '@/lib/telegram';
import type { OrderRecord } from '@/types';

/**
 * Sends a Telegram order notification when enabled in admin settings.
 * Never throws so order placement cannot fail due to notification errors.
 */
export async function notifyOrderCreated(order: OrderRecord): Promise<void> {
  try {
    const settings = await getAdminSettings();
    if (!settings.telegramEnabled) {
      return;
    }
    await sendOrderTelegramAlert(order);
  } catch (err) {
    console.warn('[orders-notify] Telegram alert skipped due to error:', err);
  }
}
