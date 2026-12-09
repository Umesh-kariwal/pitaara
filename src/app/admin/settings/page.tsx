import { BrandSettingsClient } from "@/components/admin/BrandSettingsClient";
import { getBrandSettings } from "@/lib/services/boutique.service";

export const dynamic = "force-dynamic";

export default async function AdminSettingsPage() {
  const settings = await getBrandSettings();
  return <BrandSettingsClient initialSettings={settings} />;
}
