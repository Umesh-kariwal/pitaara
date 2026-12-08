"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, MessageCircle, Search, ShoppingBag, X } from "lucide-react";
import { useBoutiqueBag } from "@/components/shop/BoutiqueBagContext";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { BOUTIQUE_WHATSAPP_BASE_URL } from "@/lib/utils/whatsapp";

const QUICK_SEARCHES = [
  "Bridal Lehenga",
  "Banarasi Saree",
  "Organza",
  "Anarkali",
  "Sharara",
  "Zardozi",
];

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
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const { totalCount, setIsOpen, bagPulseKey, toastMessage } = useBoutiqueBag();

  const submitSearch = (q: string) => {
    const trimmed = q.trim();
    setSearchOpen(false);
    router.push(
      trimmed ? `/shop?search=${encodeURIComponent(trimmed)}` : "/shop"
    );
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-[var(--bg-ivory)]/95 backdrop-blur-md hairline-b">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Mobile left controls: Menu + Quick Search */}
          <div className="flex items-center gap-1 lg:hidden">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[var(--text-espresso)] hover:bg-[var(--bg-cream)]"
            >
              <Menu className="h-5 w-5" strokeWidth={1.5} />
            </button>
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search outfits"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[var(--text-espresso)] hover:bg-[var(--bg-cream)]"
            >
              <Search className="h-4 w-4" strokeWidth={1.6} />
            </button>
          </div>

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
              onClick={() => setSearchOpen(true)}
              aria-label="Search outfits"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[var(--text-umber)] hover:bg-[var(--bg-cream)] hover:text-[var(--text-espresso)]"
            >
              <Search className="h-4 w-4" strokeWidth={1.5} />
            </button>
            <motion.button
              key={`desktop-bag-${bagPulseKey}`}
              data-bag-target="true"
              type="button"
              initial={bagPulseKey > 0 ? { scale: 1.25 } : false}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 420, damping: 18 }}
              onClick={() => setIsOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-card)] px-3.5 py-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--text-espresso)] hover:border-[var(--accent-burgundy)]"
            >
              <ShoppingBag className="h-3.5 w-3.5" strokeWidth={1.5} />
              Bag ({totalCount})
            </motion.button>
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

          {/* Mobile Bag + WhatsApp icon controls (symmetrical with left Menu + Search) */}
          <div className="flex items-center gap-1 lg:hidden">
            <motion.button
              key={`mobile-bag-${bagPulseKey}`}
              data-bag-target="true"
              type="button"
              initial={bagPulseKey > 0 ? { scale: 1.32 } : false}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 420, damping: 18 }}
              onClick={() => setIsOpen(true)}
              aria-label="Open boutique bag"
              className="relative inline-flex h-9 w-9 items-center justify-center rounded-full text-[var(--text-espresso)] transition-colors hover:bg-[var(--bg-cream)] active:scale-95"
            >
              <ShoppingBag className="h-[19px] w-[19px]" strokeWidth={1.6} />
              {totalCount > 0 && (
                <span className="absolute right-0.5 top-0.5 inline-flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[var(--accent-burgundy)] px-1 text-[9px] font-semibold text-[#FAF7F2]">
                  {totalCount}
                </span>
              )}
            </motion.button>
            <a
              href={BOUTIQUE_WHATSAPP_BASE_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp Concierge"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--accent-burgundy)] text-[#FAF7F2] active:scale-95"
            >
              <MessageCircle className="h-4 w-4" strokeWidth={1.6} />
            </a>
          </div>
        </div>
      </header>

      {/* Mobile Left Slide-In Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-[100] flex lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-[#241A15]/50 backdrop-blur-xs"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 360, damping: 34 }}
              className="relative z-10 flex h-full w-80 max-w-[84vw] flex-col justify-between bg-[#FAF7F2] p-6 shadow-2xl"
            >
              <div>
                <div className="flex items-center justify-between pb-5 hairline-b">
                  <BrandLogo variant="compact" />
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close navigation menu"
                    className="rounded-full p-2 text-[var(--text-espresso)] hover:bg-[var(--bg-cream)] active:scale-95"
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
                        className={`rounded-xl px-4 py-3 font-editorial text-2xl transition-colors active:scale-[0.98] ${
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
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[var(--accent-burgundy)] py-3.5 text-xs uppercase tracking-[0.18em] text-[#FAF7F2] active:scale-[0.98]"
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
                  Message on WhatsApp
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Instant Search Overlay (Mobile & Desktop) */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[105] flex items-start justify-center bg-[#241A15]/45 px-4 pt-20 backdrop-blur-xs"
            onClick={() => setSearchOpen(false)}
          >
            <motion.div
              initial={{ y: -12, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -12, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-3xl bg-[#FAF7F2] p-5 shadow-2xl sm:p-6"
            >
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  submitSearch(searchQuery);
                }}
                className="flex items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[#FFFFFF] px-4 py-2.5"
              >
                <Search className="h-4 w-4 text-[var(--text-muted)]" />
                <input
                  type="search"
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search lehengas, sarees, wine, zardozi..."
                  className="flex-1 bg-transparent text-sm text-[var(--text-espresso)] outline-none placeholder:text-[var(--text-muted)]"
                />
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  aria-label="Close search"
                  className="rounded-full p-1 text-[var(--text-muted)] hover:text-[var(--text-espresso)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </form>

              <div className="mt-4">
                <p className="mb-2 text-[10px] font-medium uppercase tracking-[0.18em] text-[var(--accent-gold)]">
                  Popular Searches
                </p>
                <div className="flex flex-wrap gap-2">
                  {QUICK_SEARCHES.map((term) => (
                    <button
                      key={term}
                      type="button"
                      onClick={() => submitSearch(term)}
                      className="rounded-full border border-[var(--border-hairline)] bg-[#FFFFFF] px-3.5 py-1.5 text-xs text-[var(--text-espresso)] hover:border-[var(--accent-burgundy)] hover:text-[var(--accent-burgundy)]"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Non-Blocking Compact Bag Toast (replaces giant overlay bag on mobile) */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 24, opacity: 0 }}
            className="fixed bottom-20 left-1/2 z-[95] -translate-x-1/2 sm:bottom-6"
          >
            <button
              type="button"
              onClick={() => setIsOpen(true)}
              className="flex items-center gap-2.5 whitespace-nowrap rounded-full bg-[#241A15] px-4 py-2.5 text-xs text-[#FAF7F2] shadow-xl"
            >
              <ShoppingBag className="h-3.5 w-3.5 text-[#C9B382]" />
              <span>{toastMessage}</span>
              <span className="font-semibold text-[#C9B382]">View Bag →</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
