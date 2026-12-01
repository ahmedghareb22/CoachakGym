import 'server-only';
import crypto from 'node:crypto';
import { z } from 'zod';

const optionalNonEmpty = z.string().trim().min(1).optional();

const envSchema = z.object({
  TURSO_DATABASE_URL: optionalNonEmpty,
  TURSO_AUTH_TOKEN: optionalNonEmpty,
  ADMIN_PASSWORD: optionalNonEmpty,
  AUTH_SECRET: z.string().trim().min(16).optional(),
  TELEGRAM_BOT_TOKEN: optionalNonEmpty,
  TELEGRAM_CHAT_ID: optionalNonEmpty,
  BLOB_READ_WRITE_TOKEN: optionalNonEmpty,
  NEXT_PUBLIC_SITE_URL: z.string().trim().url().optional(),
});

const tursoRequiredSchema = z.object({
  TURSO_DATABASE_URL: z
    .string({ message: 'TURSO_DATABASE_URL is required (e.g. libsql://your-db.turso.io).' })
    .trim()
    .min(1, 'TURSO_DATABASE_URL cannot be empty.'),
  TURSO_AUTH_TOKEN: z.string().trim().optional(),
});

let ephemeralAuthSecret: Uint8Array | null = null;

function readRawEnv() {
  return {
    TURSO_DATABASE_URL: process.env.TURSO_DATABASE_URL || undefined,
    TURSO_AUTH_TOKEN: process.env.TURSO_AUTH_TOKEN || undefined,
    ADMIN_PASSWORD: process.env.ADMIN_PASSWORD || undefined,
    AUTH_SECRET: process.env.AUTH_SECRET || undefined,
    TELEGRAM_BOT_TOKEN: process.env.TELEGRAM_BOT_TOKEN || undefined,
    TELEGRAM_CHAT_ID: process.env.TELEGRAM_CHAT_ID || undefined,
    BLOB_READ_WRITE_TOKEN: process.env.BLOB_READ_WRITE_TOKEN || undefined,
    NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL || undefined,
  };
}

export function validateServerEnv() {
  const parsed = envSchema.safeParse(readRawEnv());
  if (!parsed.success) {
    const details = parsed.error.issues
      .map((issue) => `${issue.path.join('.')}: ${issue.message}`)
      .join('; ');
    throw new Error(`Invalid environment configuration: ${details}`);
  }
  return parsed.data;
}

export function isTursoConfigured(): boolean {
  const url = process.env.TURSO_DATABASE_URL?.trim();
  return Boolean(url && (url.startsWith('libsql://') || url.startsWith('https://') || url.startsWith('http://')));
}

export function getTursoCredentials(): { url: string; authToken?: string } {
  const parsed = tursoRequiredSchema.safeParse(readRawEnv());
  if (!parsed.success) {
    const msg = parsed.error.issues.map((i) => i.message).join(' ');
    throw new Error(`Database configuration missing: ${msg}`);
  }
  return {
    url: parsed.data.TURSO_DATABASE_URL,
    authToken: parsed.data.TURSO_AUTH_TOKEN,
  };
}

export function getAuthSecretBytes(): Uint8Array {
  const raw = process.env.AUTH_SECRET?.trim();
  if (raw && raw.length >= 16) {
    return new TextEncoder().encode(raw);
  }
  if (!ephemeralAuthSecret) {
    ephemeralAuthSecret = crypto.randomBytes(32);
  }
  return ephemeralAuthSecret;
}

export function getConfiguredAdminPassword(): string | null {
  const pwd = process.env.ADMIN_PASSWORD?.trim();
  return pwd && pwd.length > 0 ? pwd : null;
}

export function getTelegramCredentials(): { botToken: string; chatId: string } | null {
  const botToken = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const chatId = process.env.TELEGRAM_CHAT_ID?.trim();
  if (!botToken || !chatId) return null;
  return { botToken, chatId };
}

export function getBlobReadWriteToken(): string | null {
  const token = process.env.BLOB_READ_WRITE_TOKEN?.trim();
  return token && token.length > 0 ? token : null;
}

export interface EnvStatusItem {
  key: string;
  configured: boolean;
  requiredFor: string;
}

export function getEnvStatus(): EnvStatusItem[] {
  return [
    { key: 'TURSO_DATABASE_URL', configured: isTursoConfigured(), requiredFor: 'Turso database connection' },
    { key: 'TURSO_AUTH_TOKEN', configured: Boolean(process.env.TURSO_AUTH_TOKEN?.trim()), requiredFor: 'Turso auth token' },
    { key: 'ADMIN_PASSWORD', configured: Boolean(getConfiguredAdminPassword()), requiredFor: 'Admin dashboard login' },
    { key: 'AUTH_SECRET', configured: Boolean(process.env.AUTH_SECRET?.trim() && process.env.AUTH_SECRET.trim().length >= 16), requiredFor: 'JWT session signing (>=16 chars)' },
    { key: 'TELEGRAM_BOT_TOKEN', configured: Boolean(process.env.TELEGRAM_BOT_TOKEN?.trim()), requiredFor: 'Telegram order alerts' },
    { key: 'TELEGRAM_CHAT_ID', configured: Boolean(process.env.TELEGRAM_CHAT_ID?.trim()), requiredFor: 'Telegram destination chat' },
    { key: 'BLOB_READ_WRITE_TOKEN', configured: Boolean(getBlobReadWriteToken()), requiredFor: 'Vercel Blob image uploads' },
    { key: 'NEXT_PUBLIC_SITE_URL', configured: Boolean(process.env.NEXT_PUBLIC_SITE_URL?.trim()), requiredFor: 'Canonical SEO & notification links' },
  ];
}
