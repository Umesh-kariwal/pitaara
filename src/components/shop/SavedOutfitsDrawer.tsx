"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Bookmark, ShoppingBag, Trash2, X } from "lucide-react";
import { useBoutiqueBag } from "@/components/shop/BoutiqueBagContext";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { formatInr } from "@/lib/utils/format";

export function SavedOutfitsDrawer() {
  const {
    savedItems,
    isSavedOpen,
    setIsSavedOpen,
    toggleSaved,
    addItem,
    triggerBagPulse,
  } = useBoutiqueBag();

  return (
    <AnimatePresence>
      {isSavedOpen && (
        <div className="fixed inset-0 z-[110] flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-[#241A15]/45 backdrop-blur-xs"
            onClick={() => setIsSavedOpen(false)}
          />

          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 360, damping: 34 }}
            className="relative z-10 flex h-full w-full max-w-md flex-col justify-between bg-[#FAF7F2] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 hairline-b sm:px-6">
              <BrandLogo variant="compact" />
              <div className="flex items-center gap-3">
                <span className="text-xs uppercase tracking-[0.16em] text-[var(--text-umber)]">
                  Saved ({savedItems.length})
                </span>
                <button
                  type="button"
                  onClick={() => setIsSavedOpen(false)}
                  aria-label="Close saved outfits"
                  className="rounded-full p-2 hover:bg-[var(--bg-cream)] active:scale-95"
                >
                  <X className="h-5 w-5" strokeWidth={1.5} />
                </button>
              </div>
            </div>

            {/* Saved List */}
            <div className="flex-1 overflow-y-auto px-4 py-4 sm:px-6 sm:py-5">
              {savedItems.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <Bookmark
                    className="mb-3 h-10 w-10 text-[var(--accent-gold)]"
                    strokeWidth={1.2}
                  />
                  <p className="font-editorial text-2xl text-[var(--text-espresso)]">
                    No Saved Outfits Yet
                  </p>
                  <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-[var(--text-muted)]">
                    Tap the bookmark icon on any lehenga, saree, or anarkali to
                    save your favourites for later.
                  </p>
                  <Link
                    href="/shop"
                    onClick={() => setIsSavedOpen(false)}
                    className="mt-5 rounded-full bg-[#241A15] px-6 py-2.5 text-xs uppercase tracking-[0.16em] text-[#FAF7F2]"
                  >
                    Explore Collection
                  </Link>
                </div>
              ) : (
                <div className="space-y-3.5">
                  {savedItems.map((outfit) => (
                    <div
                      key={outfit.id}
                      className="flex items-center gap-3.5 rounded-2xl border border-[var(--border-hairline)] bg-[#FFFFFF] p-3"
                    >
                      <Link
                        href={`/shop/${outfit.slug}`}
                        onClick={() => setIsSavedOpen(false)}
                        className="relative h-22 w-17 shrink-0 overflow-hidden rounded-xl bg-[var(--bg-cream)]"
                      >
                        <Image
                          src={outfit.image}
                          alt={outfit.name}
                          fill
                          sizes="68px"
                          className="object-cover object-top"
                        />
                      </Link>
                      <div className="min-w-0 flex-1">
                        <p className="text-[10px] uppercase tracking-[0.14em] text-[var(--accent-gold)]">
                          {outfit.categoryName}
                        </p>
                        <Link
                          href={`/shop/${outfit.slug}`}
                          onClick={() => setIsSavedOpen(false)}
                          className="block truncate font-editorial text-lg text-[var(--text-espresso)] hover:text-[var(--accent-burgundy)]"
                        >
                          {outfit.name}
                        </Link>
                        <p className="text-xs font-semibold text-[var(--text-espresso)]">
                          {formatInr(outfit.priceInr)}
                        </p>

                        <div className="mt-2 flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              addItem({
                                id: outfit.id,
                                name: outfit.name,
                                category: outfit.categoryName,
                                priceInr: outfit.priceInr,
                                size: outfit.sizes[0] ?? "Custom Fit",
                                availableSizes: outfit.sizes,
                                image: outfit.image,
                              });
                              triggerBagPulse(`Added: ${outfit.name}`);
                            }}
                            className="inline-flex items-center gap-1 rounded-full bg-[#241A15] px-3 py-1 text-[10px] font-medium uppercase tracking-[0.12em] text-[#FAF7F2] hover:bg-[var(--accent-burgundy)]"
                          >
                            <ShoppingBag className="h-3 w-3" />
                            Move to Bag
                          </button>
                          <button
                            type="button"
                            onClick={() => toggleSaved(outfit)}
                            aria-label={`Remove ${outfit.name} from saved`}
                            className="rounded-full p-1.5 text-[var(--text-muted)] hover:bg-[var(--bg-cream)] hover:text-[var(--accent-burgundy)]"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
