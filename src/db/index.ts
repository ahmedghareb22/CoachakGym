import 'server-only';
import { createClient, type Client } from '@libsql/client';
import { drizzle, type LibSQLDatabase } from 'drizzle-orm/libsql';
import { getTursoCredentials, isTursoConfigured } from '@/lib/env';
import { ensureDbTables, seedInitialData } from './bootstrap';
import * as schema from './schema';

export type AppDb = LibSQLDatabase<typeof schema>;

let cachedClient: Client | null = null;
let cachedDb: AppDb | null = null;
let bootstrapPromise: Promise<boolean> | null = null;

export function getDb(): AppDb | null {
  if (!isTursoConfigured()) {
    return null;
  }

  if (cachedDb) {
    return cachedDb;
  }

  const creds = getTursoCredentials();
  cachedClient = createClient({
    url: creds.url,
    authToken: creds.authToken,
  });
  cachedDb = drizzle(cachedClient, { schema });
  return cachedDb;
}

export async function getReadyDb(): Promise<AppDb | null> {
  const db = getDb();
  if (!db || !cachedClient) {
    return null;
  }

  if (!bootstrapPromise) {
    const client = cachedClient;
    bootstrapPromise = (async () => {
      try {
        await ensureDbTables(client);
        await seedInitialData(db, { onlyIfEmpty: true });
        return true;
      } catch {
        bootstrapPromise = null;
        return false;
      }
    })();
  }

  const ok = await Promise.race([
    bootstrapPromise,
    new Promise<boolean>((resolve) => setTimeout(() => resolve(false), 5000)),
  ]);
  return ok ? db : null;
}

export function requireDb(): AppDb {
  const db = getDb();
  if (!db) {
    throw new Error(
      'Turso database is not configured. Set TURSO_DATABASE_URL and TURSO_AUTH_TOKEN in your environment.'
    );
  }
  return db;
}
