import { CategoriesClient } from "@/components/admin/CategoriesClient";
import { getCategories } from "@/lib/services/boutique.service";

export default async function AdminCategoriesPage() {
  const categories = await getCategories(false);
  return <CategoriesClient initialCategories={categories} />;
}
