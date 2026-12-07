"use client";

import Image from "next/image";
import { MessageCircle, ShoppingBag, Trash2, X } from "lucide-react";
import { useBoutiqueBag } from "@/components/shop/BoutiqueBagContext";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { formatInr } from "@/lib/utils/format";
import { buildWhatsAppUrl } from "@/lib/utils/whatsapp";

export function BoutiqueBagDrawer() {
  const { items, isOpen, setIsOpen, removeItem, clearBag } = useBoutiqueBag();

  if (!isOpen) return null;

  const total = items.reduce((sum, item) => sum + item.priceInr, 0);

  const bagWhatsAppMessage = items.length
    ? `Hello PITAARA by PREET, I would like to enquire about my curated Boutique Bag (${items.length} ${
        items.length === 1 ? "piece" : "pieces"
      }):\n` +
      items
        .map(
          (item, i) =>
            `${i + 1}. ${item.name} (Size: ${item.size}) — ${formatInr(
              item.priceInr
            )}`
        )
        .join("\n") +
      `\nTotal Estimate: ${formatInr(total)}`
    : "";

  return (
    <div className="fixed inset-0 z-[110] flex justify-end">
      <div
        className="fixed inset-0 bg-[#241A15]/45 backdrop-blur-xs"
        onClick={() => setIsOpen(false)}
      />

      <div className="relative z-10 flex h-full w-full max-w-md flex-col justify-between bg-[#FAF7F2] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 hairline-b">
          <BrandLogo variant="compact" />
          <div className="flex items-center gap-3">
            <span className="text-xs uppercase tracking-[0.16em] text-[var(--text-umber)]">
              Bag ({items.length})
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
        <div className="flex-1 overflow-y-auto px-6 py-5">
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
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={`${item.id}-${item.size}`}
                  className="flex items-center gap-4 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-card)] p-3"
                >
                  <div className="relative h-20 w-16 shrink-0 overflow-hidden rounded-xl bg-[var(--bg-cream)]">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="64px"
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] uppercase tracking-[0.14em] text-[var(--accent-gold)]">
                      {item.category}
                    </p>
                    <p className="truncate font-editorial text-lg text-[var(--text-espresso)]">
                      {item.name}
                    </p>
                    <p className="text-xs text-[var(--text-umber)]">
                      Size: {item.size} • {formatInr(item.priceInr)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeItem(item.id, item.size)}
                    aria-label={`Remove ${item.name}`}
                    className="rounded-full p-2 text-[var(--text-muted)] hover:bg-[var(--bg-cream)] hover:text-[var(--accent-burgundy)]"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="space-y-4 bg-[var(--bg-cream)] px-6 py-5 hairline-t">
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
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[var(--accent-burgundy)] py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-[#FAF7F2] hover:bg-[var(--accent-burgundy-hover)]"
            >
              <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
              Send Bag on WhatsApp
            </a>

            <button
              type="button"
              onClick={clearBag}
              className="block w-full text-center text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)] hover:text-[var(--text-espresso)]"
            >
              Clear Bag
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
