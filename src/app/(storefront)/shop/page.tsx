import type { Metadata } from "next";
import { ShopCatalogClient } from "@/components/shop/ShopCatalogClient";
import {
  getCategories,
  getCollections,
  getPublishedProducts,
} from "@/lib/services/boutique.service";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Shop Couture & Handlooms",
  description:
    "Browse bridal lehengas, handloom Banarasi sarees, Chanderi anarkalis, and festive sharara sets by PITAARA by PREET.",
};

interface ShopPageProps {
  searchParams: Promise<{
    category?: string;
    collection?: string;
    availability?: string;
    search?: string;
    sort?: string;
  }>;
}

export default async function ShopPage({ searchParams }: ShopPageProps) {
  const params = await searchParams;
  const [products, categories, collections] = await Promise.all([
    getPublishedProducts(),
    getCategories(true),
    getCollections(false),
  ]);

  return (
    <div className="bg-[var(--bg-ivory)]">
      <ShopCatalogClient
        initialProducts={products}
        categories={categories}
        collections={collections}
        initialCategory={params.category ?? "all"}
        initialCollection={params.collection ?? "all"}
        initialAvailability={params.availability ?? "all"}
        initialSearch={params.search ?? ""}
        initialSort={params.sort ?? "featured"}
      />
    </div>
  );
}
