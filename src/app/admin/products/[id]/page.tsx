import { notFound } from "next/navigation";
import { ProductForm } from "@/components/admin/ProductForm";
import {
  getCategories,
  getCollections,
  getProductById,
} from "@/lib/services/boutique.service";

interface EditProductPageProps {
  params: Promise<{ id: string }>;
}

export default async function EditProductPage({ params }: EditProductPageProps) {
  const { id } = await params;
  const [product, categories, collections] = await Promise.all([
    getProductById(id),
    getCategories(false),
    getCollections(false),
  ]);

  if (!product) {
    notFound();
  }

  return (
    <ProductForm
      initialProduct={product}
      categories={categories}
      collections={collections}
    />
  );
}
