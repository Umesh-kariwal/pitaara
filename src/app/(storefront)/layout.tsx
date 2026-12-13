import type { ReactNode } from "react";
import { ClientProtectionGuard } from "@/components/layout/ClientProtectionGuard";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { BoutiqueBagProvider } from "@/components/shop/BoutiqueBagContext";
import { BoutiqueBagDrawer } from "@/components/shop/BoutiqueBagDrawer";
import { SavedOutfitsDrawer } from "@/components/shop/SavedOutfitsDrawer";
import { getBrandSettings } from "@/lib/services/boutique.service";

export default async function StorefrontLayout({
  children,
}: {
  children: ReactNode;
}) {
  const brand = await getBrandSettings();

  return (
    <BoutiqueBagProvider>
      <ClientProtectionGuard />
      <div className="flex min-h-screen flex-col bg-[var(--bg-ivory)]">
        <SiteHeader logoUrl={brand.logoUrl} />
        <main className="flex-1">{children}</main>
        <SiteFooter brand={brand} />
      </div>
      <BoutiqueBagDrawer />
      <SavedOutfitsDrawer />
    </BoutiqueBagProvider>
  );
}
