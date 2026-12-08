"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  RotateCcw,
} from "lucide-react";
import { useBoutiqueBag } from "@/components/shop/BoutiqueBagContext";
import { formatInr } from "@/lib/utils/format";
import {
  buildProductEnquiryMessage,
  buildWhatsAppUrl,
} from "@/lib/utils/whatsapp";
import type { Category, Product } from "@/types/boutique";

interface AtelierRailProps {
  products: Product[];
  categories: Category[];
  initialCategory?: string;
}

interface HangerVisual {
  src: string;
  offset: string;
}

const CATEGORY_HANGERS: Record<string, HangerVisual[]> = {
  "cat-bridal": [
    { src: "/images/studio/piece-wine-skirt-v2.jpg", offset: "-translate-y-1" },
    { src: "/images/studio/piece-wine-choli-v2.jpg", offset: "-translate-y-4 scale-[1.06]" },
    { src: "/images/studio/piece-wine-veil-v2.jpg", offset: "-translate-y-1" },
  ],
  "cat-festive": [
    { src: "/images/studio/piece-wine-skirt-v2.jpg", offset: "-translate-y-1" },
    { src: "/images/studio/piece-wine-choli-v2.jpg", offset: "-translate-y-4 scale-[1.06]" },
    { src: "/images/studio/piece-ivory-dupatta.jpg", offset: "-translate-y-1" },
  ],
  "cat-banarasi": [
    { src: "/images/studio/piece-emerald-saree.jpg", offset: "-translate-y-1" },
    { src: "/images/studio/piece-emerald-blouse.jpg", offset: "-translate-y-4 scale-[1.06]" },
    { src: "/images/studio/piece-petticoat.jpg", offset: "-translate-y-1" },
  ],
  "cat-organza": [
    { src: "/images/studio/piece-rose-saree.jpg", offset: "-translate-y-1" },
    { src: "/images/studio/piece-rose-blouse-v2.jpg", offset: "-translate-y-4 scale-[1.06]" },
    { src: "/images/studio/piece-petticoat.jpg", offset: "-translate-y-1" },
  ],
  "cat-anarkalis": [
    { src: "/images/studio/piece-ivory-anarkali.jpg", offset: "-translate-y-2" },
    { src: "/images/studio/piece-ivory-dupatta.jpg", offset: "-translate-y-1" },
    { src: "/images/studio/piece-petticoat.jpg", offset: "-translate-y-1" },
  ],
  "cat-shararas": [
    { src: "/images/studio/piece-sage-kurti.jpg", offset: "-translate-y-2" },
    { src: "/images/studio/piece-sage-sharara.jpg", offset: "-translate-y-1" },
    { src: "/images/studio/piece-sage-dupatta.jpg", offset: "-translate-y-1" },
  ],
  "cat-indowestern": [
    { src: "/images/studio/piece-wine-choli-v2.jpg", offset: "-translate-y-4 scale-[1.06]" },
    { src: "/images/studio/piece-wine-skirt-v2.jpg", offset: "-translate-y-1" },
    { src: "/images/studio/piece-emerald-blouse.jpg", offset: "-translate-y-4 scale-[1.06]" },
  ],
  "cat-trousseau": [
    { src: "/images/studio/piece-ivory-dupatta.jpg", offset: "-translate-y-1" },
    { src: "/images/studio/piece-wine-veil-v2.jpg", offset: "-translate-y-1" },
    { src: "/images/studio/piece-rose-saree.jpg", offset: "-translate-y-1" },
  ],
  "cat-kurta": [
    { src: "/images/studio/piece-ivory-dupatta.jpg", offset: "-translate-y-1" },
    { src: "/images/studio/piece-rose-blouse-v2.jpg", offset: "-translate-y-4 scale-[1.06]" },
    { src: "/images/studio/piece-petticoat.jpg", offset: "-translate-y-1" },
  ],
  "cat-jackets": [
    { src: "/images/studio/piece-wine-choli-v2.jpg", offset: "-translate-y-4 scale-[1.06]" },
    { src: "/images/studio/piece-emerald-blouse.jpg", offset: "-translate-y-4 scale-[1.06]" },
    { src: "/images/studio/piece-wine-veil-v2.jpg", offset: "-translate-y-1" },
  ],
};

const DEFAULT_HANGERS: HangerVisual[] = [
  { src: "/images/studio/piece-wine-skirt-v2.jpg", offset: "-translate-y-1" },
  { src: "/images/studio/piece-emerald-blouse.jpg", offset: "-translate-y-4 scale-[1.06]" },
  { src: "/images/studio/piece-ivory-anarkali.jpg", offset: "-translate-y-2" },
  { src: "/images/studio/piece-sage-kurti.jpg", offset: "-translate-y-2" },
  { src: "/images/studio/piece-rose-saree.jpg", offset: "-translate-y-1" },
  { src: "/images/studio/piece-wine-choli-v2.jpg", offset: "-translate-y-4 scale-[1.06]" },
  { src: "/images/studio/piece-sage-sharara.jpg", offset: "-translate-y-1" },
  { src: "/images/studio/piece-ivory-dupatta.jpg", offset: "-translate-y-1" },
  { src: "/images/studio/piece-emerald-saree.jpg", offset: "-translate-y-1" },
  { src: "/images/studio/piece-rose-blouse-v2.jpg", offset: "-translate-y-4 scale-[1.06]" },
  { src: "/images/studio/piece-sage-dupatta.jpg", offset: "-translate-y-1" },
  { src: "/images/studio/piece-wine-veil-v2.jpg", offset: "-translate-y-1" },
  { src: "/images/studio/piece-petticoat.jpg", offset: "-translate-y-1" },
];

export function AtelierRail({
  products,
  categories,
  initialCategory = "all",
}: AtelierRailProps) {
  const railRef = useRef<HTMLDivElement | null>(null);
  const lastScrollLeft = useRef(0);
  const swayTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [activeCategory, setActiveCategory] = useState<string>(initialCategory);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedSize, setSelectedSize] = useState<string>("M");
  const [swayDeg, setSwayDeg] = useState(0);
  const { addItem, hasItem, setIsOpen } = useBoutiqueBag();

  useEffect(() => {
    return () => {
      if (swayTimerRef.current) clearTimeout(swayTimerRef.current);
    };
  }, []);

  const handleRailScroll = () => {
    const el = railRef.current;
    if (!el) return;
    const current = el.scrollLeft;
    const delta = current - lastScrollLeft.current;
    lastScrollLeft.current = current;

    if (Math.abs(delta) > 1) {
      // Opposite inertia tilt: scrolling right swings garments gently left, then settles back to 0deg
      const clamped = Math.max(-6, Math.min(6, -delta * 0.35));
      setSwayDeg(clamped);
    }

    if (swayTimerRef.current) clearTimeout(swayTimerRef.current);
    swayTimerRef.current = setTimeout(() => {
      setSwayDeg(0);
    }, 110);
  };

  const railProducts = useMemo(() => {
    const base =
      activeCategory === "all"
        ? products.filter((p) => p.isFeatured || p.isNewArrival)
        : products.filter((p) => p.categoryId === activeCategory);
    return base.slice(0, 24);
  }, [products, activeCategory]);

  const scrollRail = (dir: -1 | 1) => {
    railRef.current?.scrollBy({ left: dir * 320, behavior: "smooth" });
  };

  const getHangerVisual = (product: Product, index: number): HangerVisual => {
    const pool =
      activeCategory === "all"
        ? DEFAULT_HANGERS
        : CATEGORY_HANGERS[product.categoryId] ?? DEFAULT_HANGERS;
    return pool[index % pool.length];
  };

  const handleCategoryChange = (catId: string) => {
    setActiveCategory(catId);
    setSelectedProduct(null);
    railRef.current?.scrollTo({ left: 0, behavior: "smooth" });
  };

  const openGarment = (product: Product) => {
    setSelectedProduct(product);
    setSelectedSize(product.sizes[0] ?? "Custom Fit");
  };

  return (
    <section className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-3xl bg-[#FFFFFF] px-4 py-8 sm:px-8 sm:py-10">
        {/* Top Row: Title + Instructions */}
        <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-[var(--accent-gold)]">
              PITAARA Atelier • Interactive Rack
            </p>
            <h2 className="mt-1 font-editorial text-4xl tracking-tight text-[var(--text-espresso)] sm:text-5xl">
              The Rail
            </h2>
          </div>

          <p className="max-w-xs text-[11px] uppercase leading-relaxed tracking-[0.14em] text-[var(--text-umber)]">
            Tap any silhouette to lift it off the rail, select your size, and
            add to your bag.
          </p>
        </div>

        {/* Category Filter Pills — Actively updates garments on The Rail */}
        <div className="mb-6 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <button
            type="button"
            onClick={() => handleCategoryChange("all")}
            className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
              activeCategory === "all"
                ? "bg-[var(--accent-burgundy)] text-[#FAF7F2]"
                : "bg-[#F5F0E8] text-[var(--text-umber)] hover:bg-[#EAE1D3]"
            }`}
          >
            Curated Highlights
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => handleCategoryChange(cat.id)}
              className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                activeCategory === cat.id
                  ? "bg-[var(--accent-burgundy)] text-[#FAF7F2]"
                  : "bg-[#F5F0E8] text-[var(--text-umber)] hover:bg-[#EAE1D3]"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* FOCUSED GARMENT INSPECTION VIEW */}
        <AnimatePresence mode="wait">
          {selectedProduct ? (
            <motion.div
              key={selectedProduct.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="grid items-center gap-8 rounded-2xl bg-[#FAF7F2] p-5 sm:p-8 lg:grid-cols-12"
            >
              {/* Left: Isolated Garment on Hanger */}
              <div className="flex flex-col items-center lg:col-span-6">
                <div className="relative aspect-[3/4] w-64 overflow-hidden sm:w-72">
                  <Image
                    src={
                      getHangerVisual(
                        selectedProduct,
                        Math.max(
                          0,
                          railProducts.findIndex(
                            (p) => p.id === selectedProduct.id
                          )
                        )
                      ).src
                    }
                    alt={selectedProduct.name}
                    fill
                    sizes="300px"
                    className="object-contain object-top mix-blend-multiply brightness-[1.09] contrast-[1.05]"
                  />
                </div>
              </div>

              {/* Right: Details, Sizes & Bag Actions */}
              <div className="space-y-4 lg:col-span-6">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] uppercase tracking-[0.18em] text-[var(--accent-gold)]">
                    {selectedProduct.categoryName}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedProduct(null)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[#FFFFFF] px-3.5 py-1.5 text-[11px] uppercase tracking-[0.14em] text-[var(--text-umber)] hover:border-[var(--text-espresso)] hover:text-[var(--text-espresso)]"
                  >
                    <RotateCcw className="h-3 w-3" />
                    Hang It Back
                  </button>
                </div>

                <h3 className="font-editorial text-3xl text-[var(--text-espresso)] sm:text-4xl">
                  {selectedProduct.name}
                </h3>

                <p className="text-xl font-semibold text-[var(--text-espresso)]">
                  {formatInr(selectedProduct.priceInr)}
                </p>

                <p className="text-sm leading-relaxed text-[var(--text-umber)]">
                  {selectedProduct.fabricAndCraft}
                </p>

                <div>
                  <p className="mb-2 text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                    Select Size
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {selectedProduct.sizes.map((sz) => (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => setSelectedSize(sz)}
                        className={`rounded-full border px-3.5 py-1.5 text-xs transition-colors ${
                          selectedSize === sz
                            ? "border-[var(--accent-burgundy)] bg-[var(--accent-burgundy)] text-[#FAF7F2]"
                            : "border-[var(--border-hairline)] bg-[#FFFFFF] text-[var(--text-espresso)]"
                        }`}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      addItem({
                        id: selectedProduct.id,
                        name: selectedProduct.name,
                        category: selectedProduct.categoryName,
                        priceInr: selectedProduct.priceInr,
                        size: selectedSize,
                        availableSizes: selectedProduct.sizes,
                        image: getHangerVisual(selectedProduct, 0).src,
                      });
                      setIsOpen(true);
                    }}
                    className="inline-flex items-center gap-2 rounded-full bg-[#241A15] px-6 py-3 text-xs font-medium uppercase tracking-[0.16em] text-[#FAF7F2] hover:bg-[var(--accent-burgundy)]"
                  >
                    {hasItem(selectedProduct.id) ? (
                      <>
                        <Check className="h-3.5 w-3.5" /> Added to Bag
                      </>
                    ) : (
                      "Add to Bag"
                    )}
                  </button>

                  <a
                    href={buildWhatsAppUrl(
                      buildProductEnquiryMessage({
                        productName: selectedProduct.name,
                        priceFormatted: formatInr(selectedProduct.priceInr),
                        selectedSize,
                      })
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-burgundy)] px-5 py-3 text-xs font-medium uppercase tracking-[0.16em] text-[#FAF7F2] hover:bg-[var(--accent-burgundy-hover)]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    Enquire on WhatsApp
                  </a>
                </div>
              </div>
            </motion.div>
          ) : (
            /* THE HORIZONTAL RAIL WITH WIND-SWAY HANGERS */
            <div className="relative pt-1">
              <div className="pointer-events-none absolute left-0 right-0 top-[21px] z-20 h-[2px] bg-[#241A15]/45" />

              <button
                type="button"
                onClick={() => scrollRail(-1)}
                aria-label="Scroll rail left"
                className="hidden sm:flex absolute left-1 top-1/2 z-20 h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-[#FAF7F2]/90 text-[var(--text-espresso)] shadow-md backdrop-blur-xs hover:bg-[var(--accent-burgundy)] hover:text-[#FAF7F2]"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => scrollRail(1)}
                aria-label="Scroll rail right"
                className="hidden sm:flex absolute right-1 top-1/2 z-20 h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-[#FAF7F2]/90 text-[var(--text-espresso)] shadow-md backdrop-blur-xs hover:bg-[var(--accent-burgundy)] hover:text-[#FAF7F2]"
              >
                <ChevronRight className="h-5 w-5" />
              </button>

              <div
                ref={railRef}
                onScroll={handleRailScroll}
                className="flex gap-5 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-7"
              >
                {railProducts.map((product, idx) => {
                  const visual = getHangerVisual(product, idx);
                  return (
                    <button
                      key={product.id}
                      type="button"
                      onClick={() => openGarment(product)}
                      className="group relative flex w-44 shrink-0 flex-col items-center text-left sm:w-52"
                    >
                      <div
                        style={{
                          transform: `rotate(${swayDeg}deg)`,
                          transformOrigin: "top center",
                        }}
                        className="relative aspect-[3/4] w-full overflow-hidden transition-transform duration-300 ease-out will-change-transform"
                      >
                        <Image
                          src={visual.src}
                          alt={product.name}
                          fill
                          sizes="220px"
                          className={`object-contain object-top mix-blend-multiply brightness-[1.09] contrast-[1.05] transition-transform duration-500 group-hover:scale-[1.04] ${visual.offset}`}
                        />

                        <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--accent-burgundy)] text-[10px] font-medium uppercase tracking-[0.16em] text-[#FAF7F2] shadow-lg">
                            View
                          </span>
                        </div>
                      </div>

                      <div className="mt-2 w-full px-1">
                        <p className="truncate font-editorial text-lg text-[var(--text-espresso)] group-hover:text-[var(--accent-burgundy)]">
                          {product.name}
                        </p>
                        <p className="text-xs font-semibold text-[var(--text-umber)]">
                          {formatInr(product.priceInr)}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
