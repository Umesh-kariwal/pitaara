"use client";

import { memo } from "react";
import Image from "next/image";
import Link from "next/link";
import { Bookmark, MessageCircle } from "lucide-react";
import { useBoutiqueBag } from "@/components/shop/BoutiqueBagContext";
import { formatInr } from "@/lib/utils/format";
import {
  buildProductEnquiryMessage,
  buildWhatsAppUrl,
} from "@/lib/utils/whatsapp";
import type { AvailabilityStatus, Product } from "@/types/boutique";

const AVAILABILITY_LABEL: Record<AvailabilityStatus, string> = {
  in_stock: "Ready to Ship",
  made_to_order: "Made to Order",
  low_stock: "Limited",
  sold_out: "Archive",
};

interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

export const ProductCard = memo(function ProductCard({
  product,
  priority = false,
}: ProductCardProps) {
  const { isSaved, toggleSaved } = useBoutiqueBag();
  const saved = isSaved(product.id);

  const cover =
    product.images.find((img) => img.isCover) ?? product.images[0];
  const priceFormatted = formatInr(product.priceInr);

  const waHref = buildWhatsAppUrl(
    buildProductEnquiryMessage({
      productName: product.name,
      priceFormatted,
    })
  );

  return (
    <article className="group flex flex-col">
      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl bg-[var(--bg-cream)] shadow-xs transition-shadow duration-300 group-hover:shadow-md">
        <Link
          href={`/shop/${product.slug}`}
          className="relative block h-full w-full"
        >
          {cover && (
            <Image
              src={cover.url}
              alt={cover.alt || product.name}
              fill
              priority={priority}
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          )}
        </Link>

        {/* Top-right Saved Bookmark Button */}
        <button
          type="button"
          onClick={() =>
            toggleSaved({
              id: product.id,
              slug: product.slug,
              name: product.name,
              categoryName: product.categoryName,
              priceInr: product.priceInr,
              image: cover?.url ?? "/images/bridal-lehenga-1.jpg",
              sizes: product.sizes,
            })
          }
          aria-label={saved ? "Remove from saved" : "Save outfit"}
          className="absolute right-2 top-2 inline-flex h-7 w-7 items-center justify-center rounded-full bg-[var(--bg-ivory)]/90 text-[var(--text-espresso)] shadow-xs backdrop-blur-xs transition-transform hover:scale-105 active:scale-95 sm:right-2.5 sm:top-2.5 sm:h-8 sm:w-8"
        >
          <Bookmark
            className={`h-3.5 w-3.5 sm:h-4 sm:w-4 ${
              saved
                ? "fill-[var(--accent-burgundy)] text-[var(--accent-burgundy)]"
                : ""
            }`}
            strokeWidth={1.6}
          />
        </button>

        {/* Bottom-right Quick WhatsApp Pill */}
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Enquire about ${product.name} on WhatsApp`}
          className="absolute bottom-2 right-2 inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-burgundy)]/95 px-2.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.12em] text-[#FAF7F2] opacity-95 shadow-sm transition-all hover:bg-[var(--accent-burgundy-hover)] sm:bottom-2.5 sm:right-2.5 sm:px-3 sm:opacity-0 sm:group-hover:opacity-100"
        >
          <MessageCircle className="h-3 w-3" strokeWidth={1.6} />
          <span className="hidden sm:inline">Enquire</span>
        </a>
      </div>

      {/* Minimal, Scannable Caption with Unobstructed Status */}
      <div className="mt-2.5 px-0.5">
        <Link
          href={`/shop/${product.slug}`}
          className="block truncate font-editorial text-lg leading-snug text-[var(--text-espresso)] transition-colors group-hover:text-[var(--accent-burgundy)] sm:text-xl"
        >
          {product.name}
        </Link>
        <div className="mt-0.5 flex items-center justify-between gap-2">
          <p className="text-sm font-semibold text-[var(--text-espresso)]">
            {priceFormatted}
          </p>
          <span className="truncate text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
            {product.categoryName}
          </span>
        </div>
        <p className="mt-0.5 text-[9px] font-medium uppercase tracking-[0.14em] text-[var(--accent-gold)] sm:text-[10px]">
          {AVAILABILITY_LABEL[product.availability]}
        </p>
      </div>
    </article>
  );
});
