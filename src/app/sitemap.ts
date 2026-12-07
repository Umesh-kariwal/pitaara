import type { MetadataRoute } from "next";
import { PUBLIC_CONFIG } from "@/lib/config/env";
import { getPublishedProducts } from "@/lib/services/boutique.service";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = PUBLIC_CONFIG.siteUrl;
  const products = await getPublishedProducts();

  const staticRoutes: MetadataRoute.Sitemap = [
    "",
    "/shop",
    "/custom-design",
    "/rentals",
    "/about",
    "/contact",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.8,
  }));

  const productRoutes: MetadataRoute.Sitemap = products.map((product) => ({
    url: `${baseUrl}/shop/${product.slug}`,
    lastModified: new Date(product.updatedAt),
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...productRoutes];
}
