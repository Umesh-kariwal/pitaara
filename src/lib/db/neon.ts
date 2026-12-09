import { neon, type NeonQueryFunction } from "@neondatabase/serverless";
import {
  MOCK_BRAND_SETTINGS,
  MOCK_CATEGORIES,
  MOCK_COLLECTIONS,
  MOCK_ENQUIRIES,
  MOCK_HOMEPAGE_CONFIG,
  MOCK_PRODUCTS,
  MOCK_RENTALS,
} from "@/lib/data/mock-data";

let cachedSql: NeonQueryFunction<false, false> | null = null;
let initPromise: Promise<void> | null = null;

const CATALOG_VERSION = "2026-12-09-v4";

export function hasDatabase(): boolean {
  return Boolean(process.env.DATABASE_URL?.trim());
}

export function getSql(): NeonQueryFunction<false, false> | null {
  const url = process.env.DATABASE_URL?.trim();
  if (!url) return null;
  if (!cachedSql) {
    cachedSql = neon(url);
  }
  return cachedSql;
}

export async function ensureNeonReady(): Promise<boolean> {
  const sql = getSql();
  if (!sql) return false;

  if (!initPromise) {
    initPromise = (async () => {
      await sql`
        CREATE TABLE IF NOT EXISTS categories (
          id TEXT PRIMARY KEY,
          sort_order INT NOT NULL DEFAULT 0,
          data JSONB NOT NULL
        );
      `;
      await sql`
        CREATE TABLE IF NOT EXISTS collections (
          id TEXT PRIMARY KEY,
          sort_order INT NOT NULL DEFAULT 0,
          data JSONB NOT NULL
        );
      `;
      await sql`
        CREATE TABLE IF NOT EXISTS products (
          id TEXT PRIMARY KEY,
          slug TEXT UNIQUE NOT NULL,
          data JSONB NOT NULL,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
      `;
      await sql`
        CREATE TABLE IF NOT EXISTS rental_items (
          id TEXT PRIMARY KEY,
          data JSONB NOT NULL
        );
      `;
      await sql`
        CREATE TABLE IF NOT EXISTS enquiries (
          id TEXT PRIMARY KEY,
          data JSONB NOT NULL,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
      `;
      await sql`
        CREATE TABLE IF NOT EXISTS site_kv (
          key TEXT PRIMARY KEY,
          data JSONB NOT NULL,
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
      `;

      // Seed initial boutique catalog once if empty
      const countRows = await sql`SELECT COUNT(*)::int AS cnt FROM products`;
      const cnt = Number((countRows[0] as { cnt?: number } | undefined)?.cnt ?? 0);

      if (cnt === 0) {
        for (const cat of MOCK_CATEGORIES) {
          await sql`
            INSERT INTO categories (id, sort_order, data)
            VALUES (${cat.id}, ${cat.displayOrder}, ${JSON.stringify(cat)}::jsonb)
            ON CONFLICT (id) DO NOTHING
          `;
        }

        for (let i = 0; i < MOCK_COLLECTIONS.length; i += 1) {
          const col = MOCK_COLLECTIONS[i];
          await sql`
            INSERT INTO collections (id, sort_order, data)
            VALUES (${col.id}, ${i + 1}, ${JSON.stringify(col)}::jsonb)
            ON CONFLICT (id) DO NOTHING
          `;
        }

        for (const prod of MOCK_PRODUCTS) {
          await sql`
            INSERT INTO products (id, slug, data, created_at, updated_at)
            VALUES (
              ${prod.id},
              ${prod.slug},
              ${JSON.stringify(prod)}::jsonb,
              ${prod.createdAt}::timestamptz,
              ${prod.updatedAt}::timestamptz
            )
            ON CONFLICT (id) DO NOTHING
          `;
        }

        for (const r of MOCK_RENTALS) {
          await sql`
            INSERT INTO rental_items (id, data)
            VALUES (${r.id}, ${JSON.stringify(r)}::jsonb)
            ON CONFLICT (id) DO NOTHING
          `;
        }

        for (const enq of MOCK_ENQUIRIES) {
          await sql`
            INSERT INTO enquiries (id, data, created_at)
            VALUES (${enq.id}, ${JSON.stringify(enq)}::jsonb, ${enq.createdAt}::timestamptz)
            ON CONFLICT (id) DO NOTHING
          `;
        }

        await sql`
          INSERT INTO site_kv (key, data)
          VALUES ('homepage_config', ${JSON.stringify(MOCK_HOMEPAGE_CONFIG)}::jsonb)
          ON CONFLICT (key) DO NOTHING
        `;

        await sql`
          INSERT INTO site_kv (key, data)
          VALUES ('brand_settings', ${JSON.stringify(MOCK_BRAND_SETTINGS)}::jsonb)
          ON CONFLICT (key) DO NOTHING
        `;

        await sql`
          INSERT INTO site_kv (key, data)
          VALUES ('catalog_version', ${JSON.stringify(CATALOG_VERSION)}::jsonb)
          ON CONFLICT (key) DO UPDATE SET data = EXCLUDED.data, updated_at = NOW()
        `;
      } else {
        // Sync updated categories, seeded products, and Udaipur brand_settings when catalog version bumps
        const verRows = (await sql`
          SELECT data FROM site_kv WHERE key = 'catalog_version' LIMIT 1
        `) as Array<{ data?: string }>;
        const currentVer = verRows[0]?.data;

        if (currentVer !== CATALOG_VERSION) {
          await sql`DELETE FROM categories`;
          for (const cat of MOCK_CATEGORIES) {
            await sql`
              INSERT INTO categories (id, sort_order, data)
              VALUES (${cat.id}, ${cat.displayOrder}, ${JSON.stringify(cat)}::jsonb)
              ON CONFLICT (id) DO UPDATE SET sort_order = EXCLUDED.sort_order, data = EXCLUDED.data
            `;
          }

          await sql`DELETE FROM collections`;
          for (let i = 0; i < MOCK_COLLECTIONS.length; i += 1) {
            const col = MOCK_COLLECTIONS[i];
            await sql`
              INSERT INTO collections (id, sort_order, data)
              VALUES (${col.id}, ${i + 1}, ${JSON.stringify(col)}::jsonb)
              ON CONFLICT (id) DO UPDATE SET sort_order = EXCLUDED.sort_order, data = EXCLUDED.data
            `;
          }

          await sql`DELETE FROM products WHERE id LIKE 'prod-%'`;
          for (const prod of MOCK_PRODUCTS) {
            await sql`
              INSERT INTO products (id, slug, data, created_at, updated_at)
              VALUES (
                ${prod.id},
                ${prod.slug},
                ${JSON.stringify(prod)}::jsonb,
                ${prod.createdAt}::timestamptz,
                ${prod.updatedAt}::timestamptz
              )
              ON CONFLICT (id) DO UPDATE SET
                slug = EXCLUDED.slug,
                data = EXCLUDED.data,
                updated_at = EXCLUDED.updated_at
            `;
          }

          await sql`
            INSERT INTO site_kv (key, data, updated_at)
            VALUES ('brand_settings', ${JSON.stringify(MOCK_BRAND_SETTINGS)}::jsonb, NOW())
            ON CONFLICT (key) DO UPDATE SET data = EXCLUDED.data, updated_at = NOW()
          `;

          await sql`
            INSERT INTO site_kv (key, data, updated_at)
            VALUES ('catalog_version', ${JSON.stringify(CATALOG_VERSION)}::jsonb, NOW())
            ON CONFLICT (key) DO UPDATE SET data = EXCLUDED.data, updated_at = NOW()
          `;
        }
      }
    })().catch((err) => {
      initPromise = null;
      throw err;
    });
  }

  try {
    await initPromise;
    return true;
  } catch (err) {
    console.error("[Neon] Initialization failed, falling back to mock data:", err);
    return false;
  }
}
