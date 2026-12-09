import { CollectionsClient } from "@/components/admin/CollectionsClient";
import { getCollections } from "@/lib/services/boutique.service";

export const dynamic = "force-dynamic";

export default async function AdminCollectionsPage() {
  const collections = await getCollections(false);
  return <CollectionsClient initialCollections={collections} />;
}
