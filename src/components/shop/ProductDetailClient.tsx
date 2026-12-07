"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { formatInr } from "@/lib/utils/format";
import {
  buildProductEnquiryMessage,
  buildWhatsAppUrl,
} from "@/lib/utils/whatsapp";
import type { AvailabilityStatus, Product } from "@/types/boutique";

const AVAILABILITY_TEXT: Record<AvailabilityStatus, string> = {
  in_stock: "Ready to Ship",
  made_to_order: "Made to Order",
  low_stock: "Limited Piece — Few Left",
  sold_out: "Archive Piece",
};

interface ProductDetailClientProps {
  product: Product;
}

export function ProductDetailClient({ product }: ProductDetailClientProps) {
  const sortedImages = [...product.images].sort((a, b) => a.order - b.order);
  const coverIndex = Math.max(
    0,
    sortedImages.findIndex((i) => i.isCover)
  );
  const [activeIndex, setActiveIndex] = useState(coverIndex);
  const [selectedSize, setSelectedSize] = useState(
    product.sizes[0] ?? "Custom Fit"
  );

  const activeImage = sortedImages[activeIndex] ?? sortedImages[0];
  const priceFormatted = formatInr(product.priceInr);
  const whatsappHref = buildWhatsAppUrl(
    buildProductEnquiryMessage({
      productName: product.name,
      priceFormatted,
      selectedSize,
    })
  );

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
      {/* Left: Photography Gallery */}
      <div className="lg:col-span-7">
        <div className="flex flex-col-reverse gap-4 sm:flex-row">
          {sortedImages.length > 1 && (
            <div className="flex gap-3 overflow-x-auto sm:w-20 sm:flex-col sm:overflow-visible">
              {sortedImages.map((img, idx) => (
                <button
                  key={img.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`View image ${idx + 1} of ${product.name}`}
                  className={`relative aspect-[3/4] w-16 shrink-0 overflow-hidden rounded-xl bg-[var(--bg-cream)] transition-opacity sm:w-full ${
                    idx === activeIndex
                      ? "ring-2 ring-[var(--accent-burgundy)] opacity-100"
                      : "opacity-65 hover:opacity-100"
                  }`}
                >
                  <Image
                    src={img.url}
                    alt={img.alt}
                    fill
                    sizes="80px"
                    className="object-cover object-top"
                  />
                </button>
              ))}
            </div>
          )}

          <div className="relative aspect-[3/4] flex-1 overflow-hidden rounded-2xl bg-[var(--bg-cream)]">
            {activeImage && (
              <Image
                src={activeImage.url}
                alt={activeImage.alt || product.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-cover object-top"
              />
            )}
          </div>
        </div>
      </div>

      {/* Right: Product Details & Enquiry */}
      <div className="lg:col-span-5">
        <div className="lg:sticky lg:top-28">
          <div className="flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-[0.18em]">
            <Link
              href="/shop"
              className="text-[var(--text-muted)] hover:text-[var(--text-espresso)]"
            >
              {product.categoryName}
            </Link>
            {product.collectionName && (
              <>
                <span className="text-[var(--text-muted)]">/</span>
                <span className="text-[var(--accent-gold)]">
                  {product.collectionName}
                </span>
              </>
            )}
          </div>

          <h1 className="mt-3 font-editorial text-3xl leading-tight text-[var(--text-espresso)] sm:text-4xl">
            {product.name}
          </h1>

          <div className="mt-4 flex flex-wrap items-baseline justify-between gap-3 pb-6 hairline-b">
            <p className="text-xl font-medium text-[var(--text-espresso)]">
              {priceFormatted}
            </p>
            <span className="text-xs uppercase tracking-[0.16em] text-[var(--accent-burgundy)]">
              {AVAILABILITY_TEXT[product.availability]}
            </span>
          </div>

          <p className="mt-6 text-sm leading-relaxed text-[var(--text-umber)] sm:text-base">
            {product.description}
          </p>

          {/* Size Selection */}
          {product.sizes.length > 0 && (
            <div className="mt-8">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-xs uppercase tracking-[0.18em] text-[var(--text-espresso)]">
                  Select Size
                </span>
                <Link
                  href="/custom-design"
                  className="text-xs text-[var(--accent-burgundy)] underline underline-offset-4"
                >
                  Need Custom Measurements?
                </Link>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {product.sizes.map((size) => {
                  const active = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`min-w-[3.25rem] rounded-full border px-4 py-2 text-xs tracking-wide transition-colors ${
                        active
                          ? "border-[var(--accent-burgundy)] bg-[var(--accent-burgundy)] text-[#FAF7F2]"
                          : "border-[var(--border-hairline)] bg-[var(--bg-card)] text-[var(--text-espresso)] hover:border-[var(--text-espresso)]"
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Primary WhatsApp CTA */}
          <div className="mt-8 space-y-3">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2.5 rounded-full bg-[var(--accent-burgundy)] px-6 py-4 text-xs uppercase tracking-[0.2em] text-[#FAF7F2] transition-colors hover:bg-[var(--accent-burgundy-hover)]"
            >
              <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
              Enquire on WhatsApp
            </a>
            <Link
              href="/custom-design"
              className="block w-full rounded-full border border-[var(--text-espresso)] py-3.5 text-center text-xs uppercase tracking-[0.2em] text-[var(--text-espresso)] transition-colors hover:bg-[var(--text-espresso)] hover:text-[#FAF7F2]"
            >
              Request Color or Fit Customization
            </Link>
            <Link
              href="/"
              className="block w-full rounded-full bg-[var(--bg-cream)] py-3 text-center text-xs uppercase tracking-[0.18em] text-[var(--accent-burgundy)] transition-colors hover:bg-[var(--bg-parchment)]"
            >
              Open Interactive Showcase
            </Link>
          </div>

          {/* Craftsmanship & Care Details */}
          <div className="mt-10 divide-y divide-[var(--border-hairline)] hairline-t hairline-b">
            <div className="py-4">
              <h2 className="text-xs uppercase tracking-[0.18em] text-[var(--text-espresso)]">
                Fabric & Craftsmanship
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-umber)]">
                {product.fabricAndCraft}
              </p>
            </div>
            <div className="py-4">
              <h2 className="text-xs uppercase tracking-[0.18em] text-[var(--text-espresso)]">
                Delivery & Timeline
              </h2>
              <p className="mt-1.5 text-sm text-[var(--text-umber)]">
                {product.deliveryEstimate}
              </p>
            </div>
            <div className="py-4">
              <h2 className="text-xs uppercase tracking-[0.18em] text-[var(--text-espresso)]">
                Garment Care
              </h2>
              <p className="mt-1.5 text-sm text-[var(--text-umber)]">
                {product.careInstructions}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
