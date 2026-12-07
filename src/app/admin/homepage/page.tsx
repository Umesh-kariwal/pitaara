import { HomepageEditorClient } from "@/components/admin/HomepageEditorClient";
import { getHomepageConfig } from "@/lib/services/boutique.service";

export default async function AdminHomepagePage() {
  const config = await getHomepageConfig();
  return <HomepageEditorClient initialConfig={config} />;
}
