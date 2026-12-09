"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ExternalLink,
  FolderOpen,
  Home,
  LayoutGrid,
  LogOut,
  Menu,
  MessageSquare,
  Package,
  Settings,
  Sparkles,
  Tag,
  X,
} from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";

const ADMIN_NAV = [
  { href: "/admin", label: "Overview", icon: Home },
  { href: "/admin/products", label: "Products", icon: Package },
  { href: "/admin/categories", label: "Categories", icon: Tag },
  { href: "/admin/collections", label: "Collections", icon: FolderOpen },
  { href: "/admin/homepage", label: "Homepage", icon: LayoutGrid },
  { href: "/admin/rentals", label: "Rentals", icon: Sparkles },
  { href: "/admin/enquiries", label: "Enquiries", icon: MessageSquare },
  { href: "/admin/settings", label: "Brand Settings", icon: Settings },
];

export function AdminShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  const isActive = (href: string) =>
    href === "/admin" ? pathname === "/admin" : pathname?.startsWith(href);

  if (pathname === "/admin/login") {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen bg-[var(--bg-ivory)] text-[var(--text-espresso)]">
      {/* Mobile Top Header */}
      <header className="sticky top-0 z-30 flex h-14 items-center justify-between bg-[var(--bg-ivory)]/95 px-4 backdrop-blur-md hairline-b lg:hidden">
        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          aria-label="Open studio menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[var(--text-espresso)] hover:bg-[var(--bg-cream)]"
        >
          <Menu className="h-5 w-5" strokeWidth={1.5} />
        </button>

        <Link href="/admin" className="flex items-center">
          <BrandLogo variant="compact" />
        </Link>

        <Link
          href="/"
          className="inline-flex items-center gap-1 rounded-full bg-[var(--bg-cream)] px-3 py-1.5 text-[11px] uppercase tracking-[0.14em] text-[var(--accent-burgundy)]"
        >
          Site
          <ExternalLink className="h-3 w-3" strokeWidth={1.5} />
        </Link>
      </header>

      {/* Mobile Drawer outside sticky/backdrop-blur header */}
      {drawerOpen && (
        <div className="fixed inset-0 z-[100] flex lg:hidden">
          <div
            className="fixed inset-0 bg-[#241A15]/50"
            onClick={() => setDrawerOpen(false)}
          />
          <div className="relative z-10 flex h-full w-72 max-w-[82vw] flex-col justify-between bg-[#FAF7F2] p-6 shadow-xl">
            <div>
              <div className="flex items-center justify-between pb-5 hairline-b">
                <div>
                  <p className="font-editorial text-2xl tracking-[0.12em]">
                    PITAARA
                  </p>
                  <p className="text-[10px] uppercase tracking-[0.24em] text-[var(--accent-gold)]">
                    Owner Studio
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close studio menu"
                  className="rounded-full p-2 hover:bg-[var(--bg-cream)]"
                >
                  <X className="h-5 w-5" strokeWidth={1.5} />
                </button>
              </div>

              <nav className="mt-5 space-y-1">
                {ADMIN_NAV.map((item) => {
                  const Icon = item.icon;
                  const active = isActive(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setDrawerOpen(false)}
                      className={`flex items-center gap-3 rounded-xl px-3.5 py-3 text-sm ${
                        active
                          ? "bg-[var(--accent-burgundy)] text-[#FAF7F2]"
                          : "text-[var(--text-umber)]"
                      }`}
                    >
                      <Icon className="h-4 w-4 shrink-0" strokeWidth={1.5} />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </nav>
            </div>

            <div className="space-y-3 pt-4 hairline-t">
              <Link
                href="/"
                onClick={() => setDrawerOpen(false)}
                className="flex items-center justify-between text-xs uppercase tracking-[0.16em] text-[var(--accent-burgundy)]"
              >
                <span>View Customer Site</span>
                <ExternalLink className="h-4 w-4" strokeWidth={1.5} />
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="flex w-full items-center justify-between text-xs uppercase tracking-[0.16em] text-[var(--text-umber)] hover:text-[var(--accent-burgundy)]"
              >
                <span>Sign Out</span>
                <LogOut className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="mx-auto flex max-w-7xl">
        {/* Desktop Sidebar */}
        <aside className="hidden w-64 shrink-0 border-r border-[var(--border-hairline)] bg-[var(--bg-cream)]/60 lg:flex lg:min-h-[calc(100vh-33px)] lg:flex-col lg:justify-between">
          <div className="p-6">
            <Link href="/admin" className="block pb-6 hairline-b">
              <p className="font-editorial text-2xl tracking-[0.14em]">
                PITAARA
              </p>
              <p className="text-[10px] uppercase tracking-[0.26em] text-[var(--accent-gold)]">
                Owner Studio
              </p>
            </Link>

            <nav className="mt-6 space-y-1.5" aria-label="Admin navigation">
              {ADMIN_NAV.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm transition-colors ${
                      active
                        ? "bg-[var(--accent-burgundy)] text-[#FAF7F2]"
                        : "text-[var(--text-umber)] hover:bg-[var(--bg-parchment)]/60 hover:text-[var(--text-espresso)]"
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" strokeWidth={1.5} />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="space-y-3 p-6 hairline-t">
            <Link
              href="/"
              className="flex items-center justify-between text-xs uppercase tracking-[0.16em] text-[var(--text-umber)] hover:text-[var(--accent-burgundy)]"
            >
              <span>View Customer Site</span>
              <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.5} />
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="flex w-full items-center justify-between text-xs uppercase tracking-[0.16em] text-[var(--text-umber)] hover:text-[var(--accent-burgundy)]"
            >
              <span>Sign Out</span>
              <LogOut className="h-3.5 w-3.5" strokeWidth={1.5} />
            </button>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-10 lg:py-10">
          {children}
        </main>
      </div>
    </div>
  );
}
