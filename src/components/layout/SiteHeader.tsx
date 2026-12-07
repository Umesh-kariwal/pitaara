"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, MessageCircle, ShoppingBag, X } from "lucide-react";
import { useBoutiqueBag } from "@/components/shop/BoutiqueBagContext";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { BOUTIQUE_WHATSAPP_BASE_URL } from "@/lib/utils/whatsapp";

const NAV_LINKS = [
  { href: "/", label: "Showcase" },
  { href: "/shop", label: "Shop" },
  { href: "/custom-design", label: "Custom" },
  { href: "/rentals", label: "Rentals" },
  { href: "/about", label: "Story" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { items, setIsOpen } = useBoutiqueBag();

  return (
    <>
      <header className="sticky top-0 z-40 bg-[var(--bg-ivory)]/95 backdrop-blur-md hairline-b">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Mobile menu trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[var(--text-espresso)] hover:bg-[var(--bg-cream)] lg:hidden"
          >
            <Menu className="h-5 w-5" strokeWidth={1.5} />
          </button>

          {/* Left nav links on desktop */}
          <nav
            aria-label="Primary left navigation"
            className="hidden items-center gap-6 lg:flex"
          >
            {NAV_LINKS.slice(0, 3).map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname?.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-full px-3.5 py-1.5 text-xs uppercase tracking-[0.16em] transition-colors ${
                    active
                      ? "bg-[var(--bg-cream)] text-[var(--accent-burgundy)] font-medium"
                      : "text-[var(--text-umber)] hover:text-[var(--text-espresso)]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Centered Bespoke Brand Logo */}
          <Link href="/" aria-label="PITAARA by PREET Home">
            <BrandLogo variant="header" />
          </Link>

          {/* Right nav links + WhatsApp CTA on desktop */}
          <div className="hidden items-center gap-5 lg:flex">
            {NAV_LINKS.slice(3).map((item) => {
              const active = pathname?.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-full px-3.5 py-1.5 text-xs uppercase tracking-[0.16em] transition-colors ${
                    active
                      ? "bg-[var(--bg-cream)] text-[var(--accent-burgundy)] font-medium"
                      : "text-[var(--text-umber)] hover:text-[var(--text-espresso)]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <button
              type="button"
              onClick={() => setIsOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-card)] px-3.5 py-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--text-espresso)] hover:border-[var(--accent-burgundy)]"
            >
              <ShoppingBag className="h-3.5 w-3.5" strokeWidth={1.5} />
              Bag ({items.length})
            </button>
            <a
              href={BOUTIQUE_WHATSAPP_BASE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-burgundy)] px-4 py-2 text-[11px] uppercase tracking-[0.16em] text-[#FAF7F2] transition-colors hover:bg-[var(--accent-burgundy-hover)]"
            >
              <MessageCircle className="h-3.5 w-3.5" strokeWidth={1.5} />
              WhatsApp
            </a>
          </div>

          {/* Mobile Bag + WhatsApp pills */}
          <div className="flex items-center gap-1.5 lg:hidden">
            <button
              type="button"
              onClick={() => setIsOpen(true)}
              aria-label="Open boutique bag"
              className="inline-flex items-center gap-1 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-card)] px-2.5 py-1.5 text-[10px] font-medium text-[var(--text-espresso)]"
            >
              <ShoppingBag className="h-3 w-3" strokeWidth={1.5} />
              {items.length}
            </button>
            <a
              href={BOUTIQUE_WHATSAPP_BASE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-full bg-[var(--accent-burgundy)] px-3 py-1.5 text-[10px] uppercase tracking-[0.14em] text-[#FAF7F2]"
            >
              <MessageCircle className="h-3 w-3" strokeWidth={1.5} />
              Chat
            </a>
          </div>
        </div>
      </header>

      {/* Mobile Drawer outside sticky/backdrop-blur header */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[100] flex lg:hidden">
          <div
            className="fixed inset-0 bg-[#241A15]/50 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative z-10 flex h-full w-80 max-w-[84vw] flex-col justify-between bg-[#FAF7F2] p-6 shadow-2xl">
            <div>
              <div className="flex items-center justify-between pb-5 hairline-b">
                <BrandLogo variant="compact" />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="rounded-full p-2 text-[var(--text-espresso)] hover:bg-[var(--bg-cream)]"
                >
                  <X className="h-5 w-5" strokeWidth={1.5} />
                </button>
              </div>

              <nav className="mt-6 flex flex-col gap-2">
                {NAV_LINKS.map((item) => {
                  const active =
                    item.href === "/"
                      ? pathname === "/"
                      : pathname?.startsWith(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`rounded-xl px-4 py-3 font-editorial text-2xl ${
                        active
                          ? "bg-[var(--bg-cream)] text-[var(--accent-burgundy)]"
                          : "text-[var(--text-espresso)]"
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </nav>
            </div>

            <div className="pt-5 hairline-t">
              <a
                href={BOUTIQUE_WHATSAPP_BASE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[var(--accent-burgundy)] py-3.5 text-xs uppercase tracking-[0.18em] text-[#FAF7F2]"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
                Message on WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
