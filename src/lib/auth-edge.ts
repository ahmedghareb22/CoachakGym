import { jwtVerify } from 'jose';

export const ADMIN_SESSION_COOKIE = 'coachak_admin_session';

export interface AdminSessionPayload {
  role: 'admin';
  iat?: number;
  exp?: number;
}

/**
 * Edge-compatible session check used by Next.js middleware.
 * When AUTH_SECRET is configured, verifies the cryptographic signature directly on Edge.
 * When AUTH_SECRET is unset in local dev preview, validates JWT structure and defers
 * cryptographic verification to Node server actions / layouts using the process secret.
 */
export async function verifyAdminTokenForMiddleware(token: string | undefined): Promise<boolean> {
  if (!token || token.split('.').length !== 3) {
    return false;
  }

  const secretRaw = process.env.AUTH_SECRET?.trim();
  if (secretRaw && secretRaw.length >= 16) {
    try {
      const secret = new TextEncoder().encode(secretRaw);
      const { payload } = await jwtVerify(token, secret, { algorithms: ['HS256'] });
      return payload.role === 'admin';
    } catch {
      return false;
    }
  }

  if (process.env.NODE_ENV === 'production') {
    return false;
  }

  try {
    const payloadB64 = token.split('.')[1];
    const json = atob(payloadB64.replace(/-/g, '+').replace(/_/g, '/'));
    const parsed = JSON.parse(json) as { role?: string; exp?: number };
    if (parsed.role !== 'admin') return false;
    if (typeof parsed.exp === 'number' && parsed.exp * 1000 < Date.now()) return false;
    return true;
  } catch {
    return false;
  }
}
