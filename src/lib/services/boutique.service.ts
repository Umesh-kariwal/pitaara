import {
  MOCK_BRAND_SETTINGS,
  MOCK_CATEGORIES,
  MOCK_COLLECTIONS,
  MOCK_ENQUIRIES,
  MOCK_HOMEPAGE_CONFIG,
  MOCK_PRODUCTS,
  MOCK_RENTALS,
} from "@/lib/data/mock-data";
import type {
  BrandSettings,
  Category,
  Collection,
  Enquiry,
  HomepageConfig,
  Product,
  RentalItem,
} from "@/types/boutique";

/**
 * Boutique Data Service (Phase 1: Mock Implementation)
 * ---------------------------------------------------------------------------
 * All storefront and admin reads/writes pass through these service functions.
 * In Phase 2, each function will execute parameterized SQL queries against
 * Neon PostgreSQL inside server-only boundaries with authenticated sessions
 * and audit logging for admin mutations.
 */

export interface ProductQueryFilters {
  categorySlug?: string;
  collectionSlug?: string;
  search?: string;
  availability?: string;
  sort?: "featured" | "newest" | "price_asc" | "price_desc";
  includeDrafts?: boolean;
}

export async function getPublishedProducts(
  filters: ProductQueryFilters = {}
): Promise<Product[]> {
  let items = MOCK_PRODUCTS.filter((p) =>
    filters.includeDrafts ? true : p.status === "published"
  );

  if (filters.categorySlug && filters.categorySlug !== "all") {
    const cat = MOCK_CATEGORIES.find((c) => c.slug === filters.categorySlug);
    if (cat) {
      items = items.filter((p) => p.categoryId === cat.id);
    }
  }

  if (filters.collectionSlug && filters.collectionSlug !== "all") {
    const col = MOCK_COLLECTIONS.find((c) => c.slug === filters.collectionSlug);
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
  return (
    MOCK_PRODUCTS.find((p) => p.slug === slug && p.status === "published") ??
    null
  );
}

export async function getProductById(id: string): Promise<Product | null> {
  return MOCK_PRODUCTS.find((p) => p.id === id) ?? null;
}

export async function getRelatedProducts(
  product: Product,
  limit = 3
): Promise<Product[]> {
  return MOCK_PRODUCTS.filter(
    (p) =>
      p.status === "published" &&
      p.id !== product.id &&
      (p.categoryId === product.categoryId ||
        p.collectionId === product.collectionId)
  ).slice(0, limit);
}

export async function getCategories(activeOnly = true): Promise<Category[]> {
  const list = activeOnly
    ? MOCK_CATEGORIES.filter((c) => c.isActive)
    : MOCK_CATEGORIES;
  return [...list].sort((a, b) => a.displayOrder - b.displayOrder);
}

export async function getCollections(
  featuredOnly = false
): Promise<Collection[]> {
  return featuredOnly
    ? MOCK_COLLECTIONS.filter((c) => c.isFeatured)
    : MOCK_COLLECTIONS;
}

export async function getRentalItems(): Promise<RentalItem[]> {
  return MOCK_RENTALS;
}

export async function getEnquiries(): Promise<Enquiry[]> {
  return [...MOCK_ENQUIRIES].sort(
    (a, b) =>
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export async function getHomepageConfig(): Promise<HomepageConfig> {
  return MOCK_HOMEPAGE_CONFIG;
}

export async function getBrandSettings(): Promise<BrandSettings> {
  return MOCK_BRAND_SETTINGS;
}
