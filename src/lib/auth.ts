import 'server-only';
import crypto from 'node:crypto';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { SignJWT, jwtVerify } from 'jose';
import { getSettingValue, upsertSettingValue } from '@/db/queries/settings';
import { getAuthSecretBytes, getConfiguredAdminPassword, isTursoConfigured } from '@/lib/env';
import { ADMIN_SESSION_COOKIE, type AdminSessionPayload } from './auth-edge';

const CLAIMED_PASSWORD_SETTING_KEY = 'admin_claimed_password_hash';

const globalForAuth = globalThis as unknown as {
  claimedAdminHash?: string;
};

function timingSafeStringEqual(a: string, b: string): boolean {
  const hashA = crypto.createHash('sha256').update(a).digest();
  const hashB = crypto.createHash('sha256').update(b).digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

function hashPasswordScrypt(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

function verifyPasswordScrypt(password: string, storedHash: string): boolean {
  const [salt, expectedHex] = storedHash.split(':');
  if (!salt || !expectedHex) return false;
  const derived = crypto.scryptSync(password, salt, 64);
  const expected = Buffer.from(expectedHex, 'hex');
  if (derived.length !== expected.length) return false;
  return crypto.timingSafeEqual(derived, expected);
}

async function getClaimedPasswordHash(): Promise<string | null> {
  if (isTursoConfigured()) {
    const dbHash = await getSettingValue(CLAIMED_PASSWORD_SETTING_KEY);
    if (dbHash) return dbHash;
  }
  return globalForAuth.claimedAdminHash ?? null;
}

export async function isAdminSetupRequired(): Promise<boolean> {
  if (getConfiguredAdminPassword()) return false;
  const claimed = await getClaimedPasswordHash();
  return !claimed;
}

export async function claimInitialAdminPassword(password: string): Promise<boolean> {
  if (getConfiguredAdminPassword()) return false;
  const existing = await getClaimedPasswordHash();
  if (existing) return false;

  const hashed = hashPasswordScrypt(password);
  globalForAuth.claimedAdminHash = hashed;
  if (isTursoConfigured()) {
    try {
      await upsertSettingValue(CLAIMED_PASSWORD_SETTING_KEY, hashed);
    } catch {
      // Fall back to process memory if tables have not been pushed yet
    }
  }
  return true;
}

export async function verifyAdminCredentials(inputPassword: string): Promise<boolean> {
  const configured = getConfiguredAdminPassword();
  if (configured) {
    return timingSafeStringEqual(inputPassword, configured);
  }

  const claimedHash = await getClaimedPasswordHash();
  if (claimedHash) {
    return verifyPasswordScrypt(inputPassword, claimedHash);
  }

  return false;
}

export async function createAdminSessionToken(): Promise<string> {
  const secret = getAuthSecretBytes();
  return new SignJWT({ role: 'admin' })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('7d')
    .sign(secret);
}

export async function setAdminSessionCookie(): Promise<void> {
  const token = await createAdminSessionToken();
  const cookieStore = await cookies();
  cookieStore.set(ADMIN_SESSION_COOKIE, token, {
    httpOnly: true,
    secure: true,
    sameSite: 'none',
    partitioned: true,
    path: '/',
    maxAge: 60 * 60 * 24 * 7,
  });
}

export async function clearAdminSessionCookie(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set(ADMIN_SESSION_COOKIE, '', {
    httpOnly: true,
    secure: true,
    sameSite: 'none',
    partitioned: true,
    path: '/',
    maxAge: 0,
  });
}

export async function getAdminSession(): Promise<AdminSessionPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_SESSION_COOKIE)?.value;
  if (!token) return null;

  try {
    const secret = getAuthSecretBytes();
    const { payload } = await jwtVerify(token, secret, { algorithms: ['HS256'] });
    if (payload.role !== 'admin') return null;
    return {
      role: 'admin',
      iat: payload.iat,
      exp: payload.exp,
    };
  } catch {
    return null;
  }
}

export async function requireAdminSession(redirectLocale = 'en'): Promise<AdminSessionPayload> {
  const session = await getAdminSession();
  if (!session) {
    redirect(`/${redirectLocale}/admin/login`);
  }
  return session;
}

export async function assertAdminSession(): Promise<AdminSessionPayload> {
  const session = await getAdminSession();
  if (!session) {
    throw new Error('Unauthorized: Admin session required.');
  }
  return session;
}
