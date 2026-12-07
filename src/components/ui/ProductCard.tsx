"use client";

import { memo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart, MessageCircle } from "lucide-react";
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
  const [saved, setSaved] = useState(false);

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

        {/* Top-left compact status pill */}
        <span className="pointer-events-none absolute left-2.5 top-2.5 rounded-full bg-[var(--bg-ivory)]/92 px-2.5 py-1 text-[9px] font-medium uppercase tracking-[0.12em] text-[var(--text-espresso)] backdrop-blur-xs sm:text-[10px]">
          {AVAILABILITY_LABEL[product.availability]}
        </span>

        {/* Top-right Instagram-style Wishlist Heart */}
        <button
          type="button"
          onClick={() => setSaved((prev) => !prev)}
          aria-label={saved ? "Remove from saved" : "Save outfit"}
          className="absolute right-2.5 top-2.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--bg-ivory)]/90 text-[var(--text-espresso)] shadow-xs backdrop-blur-xs transition-transform hover:scale-105"
        >
          <Heart
            className={`h-4 w-4 ${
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
          className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-burgundy)]/95 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.12em] text-[#FAF7F2] opacity-95 shadow-sm transition-all hover:bg-[var(--accent-burgundy-hover)] sm:opacity-0 sm:group-hover:opacity-100"
        >
          <MessageCircle className="h-3 w-3" strokeWidth={1.6} />
          <span className="hidden sm:inline">Enquire</span>
        </a>
      </div>

      {/* Minimal, Scannable 2-Line Caption */}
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
      </div>
    </article>
  );
});
