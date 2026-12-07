import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AtelierRail } from "@/components/boutique/AtelierRail";
import { ProductShowcaseStage } from "@/components/boutique/ProductShowcaseStage";
import {
  getCategories,
  getProductBySlug,
  getPublishedProducts,
} from "@/lib/services/boutique.service";

export const dynamic = "force-dynamic";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) {
    return { title: "Creation Not Found" };
  }
  const cover = product.images.find((i) => i.isCover) ?? product.images[0];
  return {
    title: product.name,
    description: product.description.slice(0, 155),
    openGraph: {
      title: `${product.name} | PITAARA by PREET`,
      description: product.description.slice(0, 155),
      images: cover ? [{ url: cover.url, alt: product.name }] : [],
    },
  };
}

export default async function ProductShowcasePage({
  params,
}: ProductPageProps) {
  const { slug } = await params;
  const [product, products, categories] = await Promise.all([
    getProductBySlug(slug),
    getPublishedProducts(),
    getCategories(true),
  ]);

  if (!product) {
    notFound();
  }

  return (
    <div className="bg-[var(--bg-ivory)] pb-12">
      <ProductShowcaseStage product={product} />
      <AtelierRail
        products={products}
        categories={categories}
        initialCategory={product.categoryId}
      />
    </div>
  );
}
