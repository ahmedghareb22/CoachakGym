import 'server-only';
import { getSiteUrl } from '@/data/site.config';
import { getTelegramCredentials } from '@/lib/env';
import type { OrderRecord } from '@/types';

export interface TelegramSendResult {
  sent: boolean;
  skipped?: boolean;
  error?: string;
}

async function postTelegramMessage(text: string): Promise<TelegramSendResult> {
  const creds = getTelegramCredentials();
  if (!creds) {
    return { sent: false, skipped: true };
  }

  const botIdFromToken = creds.botToken.split(':')[0]?.trim();
  if (botIdFromToken && creds.chatId === botIdFromToken) {
    return {
      sent: false,
      error:
        'TELEGRAM_CHAT_ID is set to the bot ID itself. Replace it with your personal Telegram chat ID (send /start to your bot, then read message.chat.id from getUpdates).',
    };
  }

  try {
    const res = await fetch(`https://api.telegram.org/bot${creds.botToken}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: creds.chatId,
        text,
        parse_mode: 'HTML',
        disable_web_page_preview: true,
      }),
    });

    if (!res.ok) {
      const payload = (await res.json().catch(() => null)) as { description?: string } | null;
      const desc = payload?.description ?? res.statusText;
      if (desc.includes("can't send messages to the bot")) {
        return {
          sent: false,
          error:
            'TELEGRAM_CHAT_ID is pointing to a bot instead of a user/group chat. Set TELEGRAM_CHAT_ID to your personal Telegram user ID and send /start to the bot first.',
        };
      }
      if (res.status === 400 || res.status === 403) {
        return {
          sent: false,
          error: `Telegram rejected the message (${desc}). Make sure you opened your bot and pressed /start first.`,
        };
      }
      return { sent: false, error: `Telegram API error (${res.status}): ${desc}` };
    }

    return { sent: true };
  } catch {
    return { sent: false, error: 'Network error contacting Telegram Bot API.' };
  }
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export async function sendOrderTelegramAlert(order: OrderRecord): Promise<TelegramSendResult> {
  const siteUrl = getSiteUrl();
  const orderLink = `${siteUrl}/admin/orders/${order.id}`;
  const itemsLines = (order.items ?? [])
    .map(
      (item) =>
        `• ${escapeHtml(item.productName)} (${escapeHtml(item.size)} / ${escapeHtml(item.color)}) × ${item.quantity} — $${(item.unitPrice * item.quantity).toFixed(2)}`
    )
    .join('\n');

  const lines = [
    `<b>New Coachak Order ${escapeHtml(order.orderNumber)}</b>`,
    ``,
    `<b>Customer:</b> ${escapeHtml(order.customerName)}`,
    `<b>Phone:</b> ${escapeHtml(order.phone)}`,
    `<b>City:</b> ${escapeHtml(order.city)}`,
    ``,
    `<b>Items:</b>`,
    itemsLines || '• (No line items)',
    ``,
    `<b>Total:</b> $${order.total.toFixed(2)}`,
    `<b>Admin Link:</b> <a href="${orderLink}">${orderLink}</a>`,
  ];

  return postTelegramMessage(lines.join('\n'));
}

export async function sendTestTelegramAlert(): Promise<TelegramSendResult> {
  const siteUrl = getSiteUrl();
  const text = [
    `<b>Coachak Admin Test Notification</b>`,
    `Telegram order alerts are connected and operational.`,
    `<a href="${siteUrl}/admin">${siteUrl}/admin</a>`,
  ].join('\n');

  return postTelegramMessage(text);
}
