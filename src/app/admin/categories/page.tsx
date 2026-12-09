import { CategoriesClient } from "@/components/admin/CategoriesClient";
import { getCategories } from "@/lib/services/boutique.service";

export const dynamic = "force-dynamic";

export default async function AdminCategoriesPage() {
  const categories = await getCategories(false);
  return <CategoriesClient initialCategories={categories} />;
}
