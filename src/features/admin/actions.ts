'use server';

import { revalidatePath } from 'next/cache';
import { headers } from 'next/headers';
import { z } from 'zod';
import { upsertSettingValue } from '@/db/queries/settings';
import {
  assertAdminSession,
  claimInitialAdminPassword,
  clearAdminSessionCookie,
  isAdminSetupRequired,
  setAdminSessionCookie,
  verifyAdminCredentials,
} from '@/lib/auth';
import { isTursoConfigured } from '@/lib/env';
import { checkRateLimit } from '@/lib/rateLimit';
import { sendTestTelegramAlert } from '@/lib/telegram';

const loginSchema = z.object({
  password: z.string().min(1),
});

const claimSchema = z.object({
  password: z.string().min(8, 'Password must be at least 8 characters.'),
});

const settingsSchema = z.object({
  telegramEnabled: z.boolean(),
  shippingFee: z.number().min(0).max(5000),
  adminWhatsapp: z.string().trim().min(6).max(25),
});

async function getClientKey(): Promise<string> {
  const h = await headers();
  const forwarded = h.get('x-forwarded-for') ?? h.get('x-real-ip') ?? 'local';
  return forwarded.split(',')[0]?.trim() || 'local';
}

export async function loginAdminAction(
  password: string
): Promise<{ ok: boolean; error?: string }> {
  const ip = await getClientKey();
  const rate = checkRateLimit(`admin-login:${ip}`, 10, 10 * 60 * 1000);
  if (!rate.allowed) {
    return { ok: false, error: `Too many login attempts. Retry in ${rate.retryAfterSec}s.` };
  }

  const parsed = loginSchema.safeParse({ password });
  if (!parsed.success) {
    return { ok: false, error: 'Password is required.' };
  }

  const setupNeeded = await isAdminSetupRequired();
  if (setupNeeded) {
    return { ok: false, error: 'Initial admin password has not been claimed yet.' };
  }

  const valid = await verifyAdminCredentials(parsed.data.password);
  if (!valid) {
    return { ok: false, error: 'Invalid admin password.' };
  }

  await setAdminSessionCookie();
  return { ok: true };
}

export async function claimAdminPasswordAction(
  password: string
): Promise<{ ok: boolean; error?: string }> {
  const parsed = claimSchema.safeParse({ password });
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? 'Invalid password.' };
  }

  const claimed = await claimInitialAdminPassword(parsed.data.password);
  if (!claimed) {
    return { ok: false, error: 'Admin password is already configured.' };
  }

  await setAdminSessionCookie();
  return { ok: true };
}

export async function logoutAdminAction(): Promise<{ ok: boolean }> {
  await clearAdminSessionCookie();
  return { ok: true };
}

export async function saveAdminSettingsAction(raw: {
  telegramEnabled: boolean;
  shippingFee: number;
  adminWhatsapp: string;
}): Promise<{ ok: boolean; error?: string }> {
  await assertAdminSession();

  const parsed = settingsSchema.safeParse(raw);
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? 'Invalid settings input.' };
  }

  if (!isTursoConfigured()) {
    return { ok: false, error: 'Turso database is not configured.' };
  }

  await Promise.all([
    upsertSettingValue(
      'telegram_notifications_enabled',
      parsed.data.telegramEnabled ? 'true' : 'false'
    ),
    upsertSettingValue('shipping_fee', String(parsed.data.shippingFee)),
    upsertSettingValue('admin_whatsapp', parsed.data.adminWhatsapp.replace(/[^0-9]/g, '')),
  ]);

  revalidatePath('/en/admin/settings', 'page');
  revalidatePath('/ar/admin/settings', 'page');
  return { ok: true };
}

export async function sendTestTelegramNotificationAction(): Promise<{
  ok: boolean;
  error?: string;
}> {
  await assertAdminSession();
  const res = await sendTestTelegramAlert();
  if (res.skipped) {
    return {
      ok: false,
      error: 'TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID is not set in environment variables.',
    };
  }
  if (!res.sent) {
    return { ok: false, error: res.error ?? 'Failed to deliver Telegram message.' };
  }
  return { ok: true };
}
