import { ProductsManagerClient } from "@/components/admin/ProductsManagerClient";
import { getPublishedProducts } from "@/lib/services/boutique.service";

export default async function AdminProductsPage() {
  const products = await getPublishedProducts({ includeDrafts: true });
  return <ProductsManagerClient initialProducts={products} />;
}
