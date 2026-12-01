import { createClient } from '@libsql/client';
import { drizzle } from 'drizzle-orm/libsql';
import { products as staticProducts } from '../data/products';
import { ensureDbTables, seedInitialData } from './bootstrap';
import * as schema from './schema';

async function main() {
  const url = process.env.TURSO_DATABASE_URL?.trim();
  const authToken = process.env.TURSO_AUTH_TOKEN?.trim();

  if (!url) {
    console.error('Error: TURSO_DATABASE_URL environment variable is required to seed.');
    process.exit(1);
  }

  const client = createClient({ url, authToken });
  const db = drizzle(client, { schema });

  await ensureDbTables(client);
  await seedInitialData(db);

  console.log(`Seeded ${staticProducts.length} products and default settings into Turso.`);
  client.close();
}

main().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
