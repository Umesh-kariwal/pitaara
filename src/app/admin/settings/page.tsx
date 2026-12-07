import { BrandSettingsClient } from "@/components/admin/BrandSettingsClient";
import { getBrandSettings } from "@/lib/services/boutique.service";

export default async function AdminSettingsPage() {
  const settings = await getBrandSettings();
  return <BrandSettingsClient initialSettings={settings} />;
}
