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
    console.warn(
      '[telegram] TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID not configured. Skipping notification.'
    );
    return { sent: false, skipped: true };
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
      const errText = await res.text().catch(() => res.statusText);
      console.warn('[telegram] Bot API returned non-OK:', res.status, errText);
      return { sent: false, error: `Telegram API error (${res.status})` };
    }

    return { sent: true };
  } catch (err) {
    console.warn('[telegram] Network failure while sending message:', err);
    return { sent: false, error: 'Network error contacting Telegram Bot API' };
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
