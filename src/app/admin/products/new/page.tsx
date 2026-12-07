import { ProductForm } from "@/components/admin/ProductForm";
import { getCategories, getCollections } from "@/lib/services/boutique.service";

export default async function NewProductPage() {
  const [categories, collections] = await Promise.all([
    getCategories(false),
    getCollections(false),
  ]);

  return <ProductForm categories={categories} collections={collections} />;
}
