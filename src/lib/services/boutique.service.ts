import { revalidatePath, revalidateTag, unstable_cache } from "next/cache";
import {
  MOCK_BRAND_SETTINGS,
  MOCK_CATEGORIES,
  MOCK_COLLECTIONS,
  MOCK_ENQUIRIES,
  MOCK_HOMEPAGE_CONFIG,
  MOCK_PRODUCTS,
  MOCK_RENTALS,
} from "@/lib/data/mock-data";
import { ensureNeonReady, getSql } from "@/lib/db/neon";
import type {
  BrandSettings,
  Category,
  Collection,
  Enquiry,
  EnquiryStatus,
  HomepageConfig,
  Product,
  RentalItem,
} from "@/types/boutique";

/**
 * Boutique Data Service (Phase 2: Neon PostgreSQL + Mock Fallback)
 * ---------------------------------------------------------------------------
 * Reads and writes directly against Neon PostgreSQL when DATABASE_URL is
 * configured, automatically seeding initial boutique data on first run.
 * Falls back cleanly to in-memory mock data during offline builds.
 */

export interface ProductQueryFilters {
  categorySlug?: string;
  collectionSlug?: string;
  search?: string;
  availability?: string;
  sort?: "featured" | "newest" | "price_asc" | "price_desc";
  includeDrafts?: boolean;
}

export function revalidateBoutiqueCache(): void {
  revalidateTag("boutique-data");
  revalidatePath("/", "layout");
  revalidatePath("/shop");
  revalidatePath("/contact");
}

const readAllProducts = unstable_cache(
  async (): Promise<Product[]> => {
    if (await ensureNeonReady()) {
      const sql = getSql();
      if (sql) {
        const rows = (await sql`SELECT data FROM products ORDER BY created_at DESC`) as Array<{
          data: Product;
        }>;
        return rows.map((r) => r.data);
      }
    }
    return MOCK_PRODUCTS;
  },
  ["boutique-all-products"],
  { revalidate: 300, tags: ["boutique-data"] }
);

export async function getPublishedProducts(
  filters: ProductQueryFilters = {}
): Promise<Product[]> {
  const [allProducts, categories, collections] = await Promise.all([
    readAllProducts(),
    getCategories(false),
    getCollections(false),
  ]);

  let items = allProducts.filter((p) =>
    filters.includeDrafts ? true : p.status === "published"
  );

  if (filters.categorySlug && filters.categorySlug !== "all") {
    const cat = categories.find((c) => c.slug === filters.categorySlug);
    if (cat) {
      items = items.filter((p) => p.categoryId === cat.id);
    }
  }

  if (filters.collectionSlug && filters.collectionSlug !== "all") {
    const col = collections.find((c) => c.slug === filters.collectionSlug);
    if (col) {
      items = items.filter((p) => p.collectionId === col.id);
    }
  }

  if (filters.availability && filters.availability !== "all") {
    items = items.filter((p) => p.availability === filters.availability);
  }

  if (filters.search && filters.search.trim()) {
    const q = filters.search.trim().toLowerCase();
    items = items.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.categoryName.toLowerCase().includes(q) ||
        p.fabricAndCraft.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
    );
  }

  switch (filters.sort) {
    case "price_asc":
      items = [...items].sort((a, b) => a.priceInr - b.priceInr);
      break;
    case "price_desc":
      items = [...items].sort((a, b) => b.priceInr - a.priceInr);
      break;
    case "newest":
      items = [...items].sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
      break;
    case "featured":
    default:
      items = [...items].sort(
        (a, b) => Number(b.isFeatured) - Number(a.isFeatured)
      );
      break;
  }

  return items;
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  if (await ensureNeonReady()) {
    const sql = getSql();
    if (sql) {
      const rows = (await sql`SELECT data FROM products WHERE slug = ${slug} LIMIT 1`) as Array<{
        data: Product;
      }>;
      const prod = rows[0]?.data;
      return prod && prod.status === "published" ? prod : null;
    }
  }
  return (
    MOCK_PRODUCTS.find((p) => p.slug === slug && p.status === "published") ??
    null
  );
}

export async function getProductById(id: string): Promise<Product | null> {
  if (await ensureNeonReady()) {
    const sql = getSql();
    if (sql) {
      const rows = (await sql`SELECT data FROM products WHERE id = ${id} LIMIT 1`) as Array<{
        data: Product;
      }>;
      return rows[0]?.data ?? null;
    }
  }
  return MOCK_PRODUCTS.find((p) => p.id === id) ?? null;
}

export async function getRelatedProducts(
  product: Product,
  limit = 3
): Promise<Product[]> {
  const all = await readAllProducts();
  return all
    .filter(
      (p) =>
        p.status === "published" &&
        p.id !== product.id &&
        (p.categoryId === product.categoryId ||
          p.collectionId === product.collectionId)
    )
    .slice(0, limit);
}

export async function upsertProduct(product: Product): Promise<Product> {
  if (await ensureNeonReady()) {
    const sql = getSql();
    if (sql) {
      await sql`
        INSERT INTO products (id, slug, data, created_at, updated_at)
        VALUES (
          ${product.id},
          ${product.slug},
          ${JSON.stringify(product)}::jsonb,
          ${product.createdAt}::timestamptz,
          ${product.updatedAt}::timestamptz
        )
        ON CONFLICT (id) DO UPDATE SET
          slug = EXCLUDED.slug,
          data = EXCLUDED.data,
          updated_at = EXCLUDED.updated_at
      `;
    }
  }
  return product;
}

export async function deleteProductById(id: string): Promise<void> {
  if (await ensureNeonReady()) {
    const sql = getSql();
    if (sql) {
      await sql`DELETE FROM products WHERE id = ${id}`;
    }
  }
}

const readAllCategories = unstable_cache(
  async (): Promise<Category[]> => {
    if (await ensureNeonReady()) {
      const sql = getSql();
      if (sql) {
        const rows = (await sql`SELECT data FROM categories ORDER BY sort_order ASC`) as Array<{
          data: Category;
        }>;
        return rows.map((r) => r.data);
      }
    }
    return MOCK_CATEGORIES;
  },
  ["boutique-all-categories"],
  { revalidate: 300, tags: ["boutique-data"] }
);

export async function getCategories(activeOnly = true): Promise<Category[]> {
  const list = await readAllCategories();
  const filtered = activeOnly ? list.filter((c) => c.isActive) : list;
  return [...filtered].sort((a, b) => a.displayOrder - b.displayOrder);
}

export async function upsertCategory(category: Category): Promise<Category> {
  if (await ensureNeonReady()) {
    const sql = getSql();
    if (sql) {
      await sql`
        INSERT INTO categories (id, sort_order, data)
        VALUES (${category.id}, ${category.displayOrder}, ${JSON.stringify(category)}::jsonb)
        ON CONFLICT (id) DO UPDATE SET
          sort_order = EXCLUDED.sort_order,
          data = EXCLUDED.data
      `;
    }
  }
  return category;
}

export async function deleteCategoryById(id: string): Promise<void> {
  if (await ensureNeonReady()) {
    const sql = getSql();
    if (sql) {
      await sql`DELETE FROM categories WHERE id = ${id}`;
    }
  }
}

const readAllCollections = unstable_cache(
  async (): Promise<Collection[]> => {
    if (await ensureNeonReady()) {
      const sql = getSql();
      if (sql) {
        const rows = (await sql`SELECT data FROM collections ORDER BY sort_order ASC`) as Array<{
          data: Collection;
        }>;
        return rows.map((r) => r.data);
      }
    }
    return MOCK_COLLECTIONS;
  },
  ["boutique-all-collections"],
  { revalidate: 300, tags: ["boutique-data"] }
);

export async function getCollections(
  featuredOnly = false
): Promise<Collection[]> {
  const list = await readAllCollections();
  return featuredOnly ? list.filter((c) => c.isFeatured) : list;
}

export async function upsertCollection(collection: Collection): Promise<Collection> {
  if (await ensureNeonReady()) {
    const sql = getSql();
    if (sql) {
      await sql`
        INSERT INTO collections (id, sort_order, data)
        VALUES (${collection.id}, 99, ${JSON.stringify(collection)}::jsonb)
        ON CONFLICT (id) DO UPDATE SET data = EXCLUDED.data
      `;
    }
  }
  return collection;
}

export async function deleteCollectionById(id: string): Promise<void> {
  if (await ensureNeonReady()) {
    const sql = getSql();
    if (sql) {
      await sql`DELETE FROM collections WHERE id = ${id}`;
    }
  }
}

export async function getRentalItems(): Promise<RentalItem[]> {
  if (await ensureNeonReady()) {
    const sql = getSql();
    if (sql) {
      const rows = (await sql`SELECT data FROM rental_items`) as Array<{
        data: RentalItem;
      }>;
      return rows.map((r) => r.data);
    }
  }
  return MOCK_RENTALS;
}

export async function upsertRentalItem(rental: RentalItem): Promise<RentalItem> {
  if (await ensureNeonReady()) {
    const sql = getSql();
    if (sql) {
      await sql`
        INSERT INTO rental_items (id, data)
        VALUES (${rental.id}, ${JSON.stringify(rental)}::jsonb)
        ON CONFLICT (id) DO UPDATE SET data = EXCLUDED.data
      `;
    }
  }
  return rental;
}

export async function deleteRentalItemById(id: string): Promise<void> {
  if (await ensureNeonReady()) {
    const sql = getSql();
    if (sql) {
      await sql`DELETE FROM rental_items WHERE id = ${id}`;
    }
  }
}

export async function getEnquiries(): Promise<Enquiry[]> {
  let list = MOCK_ENQUIRIES;
  if (await ensureNeonReady()) {
    const sql = getSql();
    if (sql) {
      const rows = (await sql`SELECT data FROM enquiries ORDER BY created_at DESC`) as Array<{
        data: Enquiry;
      }>;
      list = rows.map((r) => r.data);
    }
  }
  return [...list].sort(
    (a, b) =>
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export async function createEnquiryRecord(enquiry: Enquiry): Promise<Enquiry> {
  if (await ensureNeonReady()) {
    const sql = getSql();
    if (sql) {
      await sql`
        INSERT INTO enquiries (id, data, created_at)
        VALUES (${enquiry.id}, ${JSON.stringify(enquiry)}::jsonb, ${enquiry.createdAt}::timestamptz)
      `;
    }
  }
  return enquiry;
}

export async function updateEnquiryStatusById(
  id: string,
  status: EnquiryStatus
): Promise<void> {
  if (await ensureNeonReady()) {
    const sql = getSql();
    if (sql) {
      const rows = (await sql`SELECT data FROM enquiries WHERE id = ${id} LIMIT 1`) as Array<{
        data: Enquiry;
      }>;
      if (rows[0]?.data) {
        const updated: Enquiry = { ...rows[0].data, status };
        await sql`
          UPDATE enquiries SET data = ${JSON.stringify(updated)}::jsonb WHERE id = ${id}
        `;
      }
    }
  }
}

export const getHomepageConfig = unstable_cache(
  async (): Promise<HomepageConfig> => {
    if (await ensureNeonReady()) {
      const sql = getSql();
      if (sql) {
        const rows = (await sql`SELECT data FROM site_kv WHERE key = 'homepage_config' LIMIT 1`) as Array<{
          data: HomepageConfig;
        }>;
        if (rows[0]?.data) return rows[0].data;
      }
    }
    return MOCK_HOMEPAGE_CONFIG;
  },
  ["boutique-homepage-config"],
  { revalidate: 300, tags: ["boutique-data"] }
);

export async function saveHomepageConfig(
  config: HomepageConfig
): Promise<HomepageConfig> {
  if (await ensureNeonReady()) {
    const sql = getSql();
    if (sql) {
      await sql`
        INSERT INTO site_kv (key, data, updated_at)
        VALUES ('homepage_config', ${JSON.stringify(config)}::jsonb, NOW())
        ON CONFLICT (key) DO UPDATE SET data = EXCLUDED.data, updated_at = NOW()
      `;
    }
  }
  return config;
}

export const getBrandSettings = unstable_cache(
  async (): Promise<BrandSettings> => {
    if (await ensureNeonReady()) {
      const sql = getSql();
      if (sql) {
        const rows = (await sql`SELECT data FROM site_kv WHERE key = 'brand_settings' LIMIT 1`) as Array<{
          data: BrandSettings;
        }>;
        if (rows[0]?.data) return rows[0].data;
      }
    }
    return MOCK_BRAND_SETTINGS;
  },
  ["boutique-brand-settings"],
  { revalidate: 300, tags: ["boutique-data"] }
);

export async function saveBrandSettings(
  settings: BrandSettings
): Promise<BrandSettings> {
  if (await ensureNeonReady()) {
    const sql = getSql();
    if (sql) {
      await sql`
        INSERT INTO site_kv (key, data, updated_at)
        VALUES ('brand_settings', ${JSON.stringify(settings)}::jsonb, NOW())
        ON CONFLICT (key) DO UPDATE SET data = EXCLUDED.data, updated_at = NOW()
      `;
    }
  }
  return settings;
}
