"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useBoutiqueBag, type BagItem } from "@/components/shop/BoutiqueBagContext";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { formatInr } from "@/lib/utils/format";
import { buildWhatsAppUrl } from "@/lib/utils/whatsapp";

function getSizeOptionsForItem(item: BagItem): string[] {
  if (item.availableSizes && item.availableSizes.length > 0) {
    return item.availableSizes;
  }
  if (item.size.includes("m")) {
    return ["2.5m", "3.0m"];
  }
  if (item.size.toLowerCase().includes("free")) {
    return ["Free Size (5.5m + Blouse)", "Custom Tailored Blouse"];
  }
  const defaults = ["XS", "S", "M", "L", "Custom Fit"];
  return defaults.includes(item.size) ? defaults : [item.size, ...defaults];
}

export function BoutiqueBagDrawer() {
  const {
    items,
    totalCount,
    isOpen,
    setIsOpen,
    updateItemSize,
    updateItemQuantity,
    removeItem,
    clearBag,
  } = useBoutiqueBag();

  const total = items.reduce(
    (sum, item) => sum + item.priceInr * (item.quantity ?? 1),
    0
  );

  const bagWhatsAppMessage = items.length
    ? `Hello PITAARA by PREET, I would like to enquire about my curated Boutique Bag (${totalCount} ${
        totalCount === 1 ? "piece" : "pieces"
      }):\n` +
      items
        .map(
          (item, i) =>
            `${i + 1}. ${item.name} (Size: ${item.size}, Qty: ${
              item.quantity ?? 1
            }) — ${formatInr(item.priceInr * (item.quantity ?? 1))}`
        )
        .join("\n") +
      `\nTotal Estimate: ${formatInr(total)}`
    : "";

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[110] flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-[#241A15]/45 backdrop-blur-xs"
            onClick={() => setIsOpen(false)}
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
              Bag ({totalCount})
            </span>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close boutique bag"
              className="rounded-full p-2 hover:bg-[var(--bg-cream)]"
            >
              <X className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </div>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-4 py-4 sm:px-6 sm:py-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <ShoppingBag
                className="mb-3 h-10 w-10 text-[var(--accent-gold)]"
                strokeWidth={1.2}
              />
              <p className="font-editorial text-2xl text-[var(--text-espresso)]">
                Your Boutique Bag is Empty
              </p>
              <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-[var(--text-muted)]">
                Add pieces from &ldquo;In This Look&rdquo; or lift a silhouette
                off &ldquo;The Rail&rdquo; to curate your ensemble.
              </p>
            </div>
          ) : (
            <div className="space-y-3.5">
              {items.map((item) => {
                const qty = item.quantity ?? 1;
                const sizeChoices = getSizeOptionsForItem(item);

                return (
                  <div
                    key={`${item.id}-${item.size}`}
                    className="rounded-2xl border border-[var(--border-hairline)] bg-[#FFFFFF] p-3.5 shadow-2xs"
                  >
                    <div className="flex items-start gap-3.5">
                      <div className="relative h-24 w-18 shrink-0 overflow-hidden rounded-xl bg-[var(--bg-cream)]">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          sizes="72px"
                          className="object-contain object-top mix-blend-multiply"
                        />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <p className="text-[10px] uppercase tracking-[0.14em] text-[var(--accent-gold)]">
                              {item.category}
                            </p>
                            <p className="truncate font-editorial text-lg leading-snug text-[var(--text-espresso)]">
                              {item.name}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeItem(item.id, item.size)}
                            aria-label={`Remove ${item.name}`}
                            className="rounded-full p-1.5 text-[var(--text-muted)] hover:bg-[var(--bg-cream)] hover:text-[var(--accent-burgundy)]"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>

                        {/* Inline Size Editor Pills */}
                        <div className="mt-2">
                          <p className="mb-1 text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                            Edit Size
                          </p>
                          <div className="flex flex-wrap gap-1">
                            {sizeChoices.map((sz) => {
                              const isCurrent = item.size === sz;
                              return (
                                <motion.button
                                  key={sz}
                                  type="button"
                                  whileTap={{ scale: 0.92 }}
                                  onClick={() =>
                                    updateItemSize(item.id, item.size, sz)
                                  }
                                  className={`relative rounded-md border px-2 py-0.5 text-[10px] font-medium transition-colors ${
                                    isCurrent
                                      ? "border-[#241A15] text-[#FAF7F2]"
                                      : "border-[var(--border-hairline)] bg-[#FAF7F2] text-[var(--text-umber)] hover:border-[#241A15]"
                                  }`}
                                >
                                  {isCurrent && (
                                    <motion.span
                                      layoutId={`bag-size-${item.id}-${item.size}`}
                                      transition={{
                                        type: "spring",
                                        stiffness: 460,
                                        damping: 32,
                                      }}
                                      className="absolute inset-0 rounded-[5px] bg-[#241A15]"
                                    />
                                  )}
                                  <span className="relative z-10">{sz}</span>
                                </motion.button>
                              );
                            })}
                          </div>
                        </div>

                        {/* Quantity Stepper + Line Total */}
                        <div className="mt-3 flex items-center justify-between">
                          <div className="inline-flex items-center rounded-full border border-[var(--border-hairline)] bg-[#FAF7F2]">
                            <button
                              type="button"
                              onClick={() =>
                                updateItemQuantity(item.id, item.size, -1)
                              }
                              aria-label="Decrease quantity"
                              className="px-2.5 py-1 text-[var(--text-espresso)] hover:text-[var(--accent-burgundy)]"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="min-w-[20px] text-center text-xs font-semibold text-[var(--text-espresso)]">
                              {qty}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                updateItemQuantity(item.id, item.size, 1)
                              }
                              aria-label="Increase quantity"
                              className="px-2.5 py-1 text-[var(--text-espresso)] hover:text-[var(--accent-burgundy)]"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>

                          <p className="text-sm font-semibold text-[var(--text-espresso)]">
                            {formatInr(item.priceInr * qty)}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="space-y-4 bg-[var(--bg-cream)] px-5 py-5 hairline-t sm:px-6">
            <div className="flex items-baseline justify-between">
              <span className="text-xs uppercase tracking-[0.16em] text-[var(--text-umber)]">
                Estimated Total
              </span>
              <span className="font-editorial text-2xl font-medium text-[var(--text-espresso)]">
                {formatInr(total)}
              </span>
            </div>

            <a
              href={buildWhatsAppUrl(bagWhatsAppMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[var(--accent-burgundy)] py-3.5 text-xs uppercase tracking-[0.18em] text-[#FAF7F2] transition-colors hover:bg-[var(--accent-burgundy-hover)]"
            >
              <MessageCircle className="h-4 w-4" />
              Send Bag on WhatsApp
            </a>

            <button
              type="button"
              onClick={clearBag}
              className="w-full text-center text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)] hover:text-[var(--text-espresso)]"
            >
              Clear Bag
            </button>
          </div>
        )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
