import type { ReactNode } from "react";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { BoutiqueBagProvider } from "@/components/shop/BoutiqueBagContext";
import { BoutiqueBagDrawer } from "@/components/shop/BoutiqueBagDrawer";
import { SavedOutfitsDrawer } from "@/components/shop/SavedOutfitsDrawer";

export default function StorefrontLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <BoutiqueBagProvider>
      <div className="flex min-h-screen flex-col bg-[var(--bg-ivory)]">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </div>
      <BoutiqueBagDrawer />
      <SavedOutfitsDrawer />
    </BoutiqueBagProvider>
  );
}
