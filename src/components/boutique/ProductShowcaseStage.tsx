"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  Bookmark,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  Ruler,
  Scissors,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { useBoutiqueBag } from "@/components/shop/BoutiqueBagContext";
import { buildFlyToHeaderBagArc, type FlyArc } from "@/lib/utils/fly-to-bag";
import { formatInr } from "@/lib/utils/format";
import {
  buildProductEnquiryMessage,
  buildWhatsAppUrl,
} from "@/lib/utils/whatsapp";
import type { AvailabilityStatus, Product } from "@/types/boutique";

const COVER_TO_HANGER_MAP: Record<string, string> = {
  "/images/studio/model-lehenga-front.jpg": "/images/studio/piece-wine-skirt-v2.jpg",
  "/images/bridal-lehenga-1.jpg": "/images/studio/piece-wine-skirt-v2.jpg",
  "/images/studio/model-saree-front.jpg": "/images/studio/piece-rose-saree.jpg",
  "/images/rose-organza-1.jpg": "/images/studio/piece-rose-saree.jpg",
  "/images/studio/model-emerald-front.jpg": "/images/studio/piece-emerald-saree.jpg",
  "/images/saree-banarasi-1.jpg": "/images/studio/piece-emerald-saree.jpg",
  "/images/studio/model-ivory-front.jpg": "/images/studio/piece-ivory-anarkali.jpg",
  "/images/ivory-anarkali-1.jpg": "/images/studio/piece-ivory-anarkali.jpg",
  "/images/studio/model-sage-front.jpg": "/images/studio/piece-sage-kurti.jpg",
  "/images/emerald-sharara-1.jpg": "/images/studio/piece-sage-kurti.jpg",
  "/images/studio/model-coord-front.jpg": "/images/studio/piece-coord-vest.jpg",
  "/images/lookbook-coord-vest.jpg": "/images/studio/piece-coord-vest.jpg",
  "/images/studio/model-dress-front.jpg": "/images/studio/piece-dress-midi.jpg",
};

const CATEGORY_HANGER_MAP: Record<string, string> = {
  "cat-bridal": "/images/studio/piece-wine-skirt-v2.jpg",
  "cat-festive": "/images/studio/piece-wine-choli-v2.jpg",
  "cat-banarasi": "/images/studio/piece-emerald-saree.jpg",
  "cat-organza": "/images/studio/piece-rose-saree.jpg",
  "cat-anarkalis": "/images/studio/piece-ivory-anarkali.jpg",
  "cat-shararas": "/images/studio/piece-sage-kurti.jpg",
  "cat-indowestern": "/images/studio/piece-sage-sharara.jpg",
  "cat-trousseau": "/images/studio/piece-ivory-dupatta.jpg",
  "cat-kurta": "/images/studio/piece-rose-blouse-v2.jpg",
  "cat-jackets": "/images/studio/piece-emerald-blouse.jpg",
};

const AVAILABILITY_BADGE: Record<AvailabilityStatus, string> = {
  in_stock: "Ready to Ship • Dispatches in 48 hrs",
  made_to_order: "Made to Order • 2–3 Weeks Tailoring",
  low_stock: "Limited Edition • Few Pieces Left",
  sold_out: "Archive Piece • Enquire for Re-creation",
};

const SIZE_CHART = [
  { size: "XS", bust: 32, waist: 26, hip: 35 },
  { size: "S", bust: 34, waist: 28, hip: 37 },
  { size: "M", bust: 36, waist: 30, hip: 39 },
  { size: "L", bust: 38, waist: 32, hip: 41 },
  { size: "XL", bust: 40, waist: 34, hip: 43 },
];

function formatMeasure(inches: number, unit: "in" | "cm"): string {
  return unit === "in" ? `${inches}"` : `${Math.round(inches * 2.54)} cm`;
}

export function ProductShowcaseStage({ product }: { product: Product }) {
  const primaryImg = product.images[0]?.url ?? "/images/bridal-lehenga-1.jpg";
  const alternateImg = product.images[1]?.url ?? primaryImg;
  const hangerPieceImg =
    COVER_TO_HANGER_MAP[primaryImg] ??
    CATEGORY_HANGER_MAP[product.categoryId] ??
    "/images/studio/piece-wine-skirt-v2.jpg";

  const gallerySlides = [
    { id: "front", label: "Front Look", src: primaryImg, isHanger: false },
    ...(alternateImg !== primaryImg
      ? [{ id: "back", label: "Back View", src: alternateImg, isHanger: false }]
      : []),
    { id: "hanger", label: "On Hanger", src: hangerPieceImg, isHanger: true },
  ];

  const [activeSlide, setActiveSlide] = useState(0);
  const [selectedSize, setSelectedSize] = useState(
    product.sizes[0] ?? "Custom Fit"
  );
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [sizeUnit, setSizeUnit] = useState<"in" | "cm">("in");
  const [openAccordion, setOpenAccordion] = useState<string | null>("craft");
  const [flying, setFlying] = useState<FlyArc | null>(null);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const pieceRef = useRef<HTMLDivElement | null>(null);

  const { addItem, hasItem, triggerBagPulse, isSaved, toggleSaved } =
    useBoutiqueBag();
  const saved = isSaved(product.id);

  const currentSlide = gallerySlides[activeSlide] ?? gallerySlides[0];
  const priceFormatted = formatInr(product.priceInr);
  const added = hasItem(product.id);

  const nextSlide = () =>
    setActiveSlide((prev) => (prev + 1) % gallerySlides.length);
  const prevSlide = () =>
    setActiveSlide((prev) => (prev - 1 + gallerySlides.length) % gallerySlides.length);

  const handleAddToBag = () => {
    addItem({
      id: product.id,
      name: product.name,
      category: product.categoryName,
      priceInr: product.priceInr,
      size: selectedSize,
      availableSizes: product.sizes,
      image: primaryImg,
    });

    const arc = buildFlyToHeaderBagArc(
      pieceRef.current,
      hangerPieceImg,
      `${product.id}-${Date.now()}`
    );

    if (arc) {
      setFlying(arc);
      setTimeout(() => {
        triggerBagPulse(`Added: ${product.name}`);
      }, 480);
      setTimeout(() => setFlying(null), 700);
    } else {
      triggerBagPulse(`Added: ${product.name}`);
    }
  };

  return (
    <section className="mx-auto max-w-[1440px] px-4 pt-3 pb-8 sm:px-6 lg:px-8">
      {/* Clean Breadcrumb Bar */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-[11px] uppercase tracking-[0.15em] text-[var(--text-umber)]">
        <div className="flex flex-wrap items-center gap-1.5">
          <Link href="/" className="hover:text-[var(--accent-burgundy)]">
            Home
          </Link>
          <span>/</span>
          <Link
            href={`/shop?category=${product.categoryId.replace("cat-", "")}`}
            className="hover:text-[var(--accent-burgundy)]"
          >
            {product.categoryName}
          </Link>
          <span className="hidden sm:inline">/</span>
          <span className="hidden text-[var(--text-espresso)] sm:inline">
            {product.name}
          </span>
        </div>
        <Link
          href={`/shop?category=${product.categoryId.replace("cat-", "")}`}
          className="inline-flex items-center gap-1 text-[var(--text-umber)] hover:text-[var(--accent-burgundy)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back
        </Link>
      </div>

      <div
        ref={stageRef}
        className="relative grid w-full overflow-hidden rounded-3xl bg-[#FFFFFF] lg:grid-cols-12"
      >
        {/* Flying Piece Animation -> Top Navbar Bag */}
        <AnimatePresence>
          {flying && (
            <motion.div
              key={flying.id}
              initial={{ x: flying.startX, y: flying.startY, scale: 1, opacity: 1 }}
              animate={{
                x: [flying.startX, flying.midX, flying.endX],
                y: [flying.startY, flying.midY, flying.endY],
                scale: [1, 0.72, 0.22],
                opacity: [1, 0.96, 0],
              }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.56, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none fixed left-0 top-0 z-[120] h-24 w-20 will-change-transform"
            >
              <Image
                src={hangerPieceImg}
                alt={product.name}
                fill
                sizes="80px"
                className="object-contain mix-blend-multiply brightness-[1.09] contrast-[1.05]"
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* LEFT: Editorial Gallery with Thumbnail Strip + Arrow Controls */}
        <div className="relative flex w-full min-w-0 flex-col bg-[#FFFFFF] p-4 sm:flex-row sm:gap-4 sm:p-6 lg:col-span-6">
          {/* Desktop Vertical Thumbnails */}
          <div className="hidden shrink-0 flex-col gap-2.5 sm:flex sm:w-18">
            {gallerySlides.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => setActiveSlide(idx)}
                aria-label={slide.label}
                className={`relative aspect-[3/4] w-full overflow-hidden rounded-xl border bg-[#FAF7F2] transition-all ${
                  idx === activeSlide
                    ? "border-[#241A15] ring-2 ring-[#241A15]/15"
                    : "border-[var(--border-hairline)] opacity-65 hover:opacity-100"
                }`}
              >
                <Image
                  src={slide.src}
                  alt={slide.label}
                  fill
                  sizes="72px"
                  className={
                    slide.isHanger
                      ? "object-contain p-1 mix-blend-multiply brightness-[1.08]"
                      : "object-cover object-top"
                  }
                />
              </button>
            ))}
          </div>

          {/* Main Large Portrait Stage */}
          <div className="relative flex-1 overflow-hidden rounded-2xl bg-[#FFFFFF]">
            <div ref={pieceRef} className="relative h-[410px] w-full sm:h-[560px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="relative h-full w-full"
                >
                  <Image
                    src={currentSlide.src}
                    alt={`${product.name} — ${currentSlide.label}`}
                    fill
                    priority
                    sizes="(max-width: 640px) 100vw, 520px"
                    className={
                      currentSlide.isHanger
                        ? "object-contain p-6 mix-blend-multiply brightness-[1.08] contrast-[1.04]"
                        : "object-contain object-bottom mix-blend-multiply brightness-[1.04] contrast-[1.02]"
                    }
                  />
                </motion.div>
              </AnimatePresence>

              {/* Left / Right Gallery Arrows */}
              {gallerySlides.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={prevSlide}
                    aria-label="Previous angle"
                    className="absolute left-3 top-1/2 z-20 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-[#FFFFFF]/90 text-[#241A15] shadow-sm backdrop-blur-xs transition-transform hover:scale-105"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={nextSlide}
                    aria-label="Next angle"
                    className="absolute right-3 top-1/2 z-20 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-[#FFFFFF]/90 text-[#241A15] shadow-sm backdrop-blur-xs transition-transform hover:scale-105"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </>
              )}

              {/* Subtle View Pill */}
              <span className="pointer-events-none absolute bottom-3 left-3 z-20 rounded-full bg-[#FFFFFF]/90 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--text-espresso)] shadow-xs">
                {currentSlide.label}
              </span>
            </div>
          </div>

          {/* Mobile Horizontal Thumbnails */}
          <div className="mt-3 flex justify-center gap-2.5 sm:hidden">
            {gallerySlides.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => setActiveSlide(idx)}
                aria-label={slide.label}
                className={`relative h-14 w-12 overflow-hidden rounded-lg border bg-[#FAF7F2] transition-all ${
                  idx === activeSlide
                    ? "border-[#241A15] ring-2 ring-[#241A15]/20"
                    : "border-[var(--border-hairline)] opacity-65"
                }`}
              >
                <Image
                  src={slide.src}
                  alt={slide.label}
                  fill
                  sizes="48px"
                  className={
                    slide.isHanger
                      ? "object-contain p-0.5 mix-blend-multiply"
                      : "object-cover object-top"
                  }
                />
              </button>
            ))}
          </div>
        </div>

        {/* RIGHT: High-Conversion Product Details, Size Guide & Trust Psychology */}
        <div className="flex w-full min-w-0 flex-col justify-between bg-[#FFFFFF] p-5 sm:p-8 lg:col-span-6">
          <div className="min-w-0 space-y-5">
            {/* Title + Wishlist Heart */}
            <div>
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[var(--accent-gold)]">
                    {product.categoryName}
                  </p>
                  <h1 className="mt-1 font-editorial text-2xl leading-tight text-[var(--text-espresso)] sm:text-4xl">
                    {product.name}
                  </h1>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    toggleSaved({
                      id: product.id,
                      slug: product.slug,
                      name: product.name,
                      categoryName: product.categoryName,
                      priceInr: product.priceInr,
                      image: primaryImg,
                      sizes: product.sizes,
                    })
                  }
                  aria-label={saved ? "Remove from saved" : "Save outfit"}
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[#FAF7F2] text-[var(--text-espresso)] transition-colors hover:border-[#241A15] active:scale-95"
                >
                  <Bookmark
                    className={`h-4 w-4 ${
                      saved
                        ? "fill-[var(--accent-burgundy)] text-[var(--accent-burgundy)]"
                        : ""
                    }`}
                  />
                </button>
              </div>

              <div className="mt-2.5 flex flex-wrap items-baseline gap-3">
                <p className="text-2xl font-semibold text-[var(--text-espresso)]">
                  {priceFormatted}
                </p>
                <span className="text-xs text-[var(--text-muted)]">
                  Inclusive of all taxes
                </span>
              </div>

              <p className="mt-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--accent-burgundy)]">
                {AVAILABILITY_BADGE[product.availability]}
              </p>
            </div>

            {/* Clean Editorial Description (Full text, zero truncation) */}
            <p className="text-sm leading-relaxed text-[var(--text-umber)]">
              {product.description}
            </p>

            {/* Size Selector + Size Guide Trigger */}
            <div>
              <div className="mb-2.5 flex items-center justify-between">
                <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--text-espresso)]">
                  Size:{" "}
                  <motion.span
                    key={selectedSize}
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2 }}
                    className="inline-block text-[var(--accent-burgundy)]"
                  >
                    {selectedSize}
                  </motion.span>
                </p>
                <button
                  type="button"
                  onClick={() => setSizeGuideOpen(true)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-umber)] underline underline-offset-4 hover:text-[var(--accent-burgundy)]"
                >
                  <Ruler className="h-3.5 w-3.5" />
                  Size Guide (IN / CM)
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((sz) => {
                  const isSelected = selectedSize === sz;
                  return (
                    <motion.button
                      key={sz}
                      type="button"
                      whileTap={{ scale: 0.93 }}
                      onClick={() => setSelectedSize(sz)}
                      className={`relative min-w-[46px] rounded-full border px-4 py-2 text-xs font-medium transition-colors ${
                        isSelected
                          ? "border-[#241A15] text-[#FAF7F2]"
                          : "border-[var(--border-hairline)] bg-[#FFFFFF] text-[var(--text-umber)] hover:border-[#241A15]"
                      }`}
                    >
                      {isSelected && (
                        <motion.span
                          layoutId="product-size-pill"
                          transition={{
                            type: "spring",
                            stiffness: 460,
                            damping: 32,
                          }}
                          className="absolute inset-0 rounded-full bg-[#241A15]"
                        />
                      )}
                      <span className="relative z-10">{sz}</span>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Stacked High-Contrast Luxury CTAs */}
            <div className="space-y-2.5 pt-1">
              <button
                type="button"
                onClick={handleAddToBag}
                className="flex w-full items-center justify-center gap-2 rounded-full border border-[#241A15] bg-[#FFFFFF] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#241A15] transition-colors hover:bg-[#FAF7F2]"
              >
                {added ? (
                  <>
                    <Check className="h-4 w-4" /> Added to Bag
                  </>
                ) : (
                  "Add to Bag"
                )}
              </button>

              <a
                href={buildWhatsAppUrl(
                  buildProductEnquiryMessage({
                    productName: product.name,
                    priceFormatted,
                    selectedSize,
                  })
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#241A15] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#FAF7F2] transition-colors hover:bg-[var(--accent-burgundy)]"
              >
                <MessageCircle className="h-4 w-4" />
                Enquire / Book Video Styling
              </a>
            </div>

            {/* 4-Icon Trust Strip (Conversion Psychology) */}
            <div className="grid grid-cols-2 gap-3 rounded-2xl border border-[var(--border-hairline)]/70 bg-[#FAF7F2]/50 p-3.5 sm:grid-cols-4">
              <div className="flex flex-col items-center text-center">
                <Scissors className="h-4 w-4 text-[var(--accent-burgundy)]" strokeWidth={1.6} />
                <span className="mt-1.5 text-[10px] font-medium uppercase tracking-[0.1em] text-[var(--text-espresso)]">
                  Custom Tailored
                </span>
              </div>
              <div className="flex flex-col items-center text-center">
                <Sparkles className="h-4 w-4 text-[var(--accent-burgundy)]" strokeWidth={1.6} />
                <span className="mt-1.5 text-[10px] font-medium uppercase tracking-[0.1em] text-[var(--text-espresso)]">
                  Handcrafted Zari
                </span>
              </div>
              <div className="flex flex-col items-center text-center">
                <MessageCircle className="h-4 w-4 text-[var(--accent-burgundy)]" strokeWidth={1.6} />
                <span className="mt-1.5 text-[10px] font-medium uppercase tracking-[0.1em] text-[var(--text-espresso)]">
                  1-on-1 Styling
                </span>
              </div>
              <div className="flex flex-col items-center text-center">
                <ShieldCheck className="h-4 w-4 text-[var(--accent-burgundy)]" strokeWidth={1.6} />
                <span className="mt-1.5 text-[10px] font-medium uppercase tracking-[0.1em] text-[var(--text-espresso)]">
                  Insured Delivery
                </span>
              </div>
            </div>

            {/* Clean Collapsible Craft & Delivery Details */}
            <div className="divide-y divide-[var(--border-hairline)]/70 border-t border-[var(--border-hairline)]/70">
              {[
                {
                  id: "craft",
                  title: "Fabric & Craftsmanship",
                  body: product.fabricAndCraft,
                },
                {
                  id: "shipping",
                  title: "Tailoring & Delivery Timeline",
                  body: "Complimentary custom-fit measurements via WhatsApp after order confirmation. Ready-to-ship pieces dispatch in 48 hours; bespoke pieces take 2–3 weeks with insured pan-India & worldwide shipping.",
                },
                {
                  id: "care",
                  title: "Garment Care",
                  body: "Strict dry clean only. Store wrapped in the complimentary PITAARA muslin garment bag away from direct moisture.",
                },
              ].map((item) => {
                const isOpen = openAccordion === item.id;
                return (
                  <div key={item.id} className="py-3">
                    <button
                      type="button"
                      onClick={() =>
                        setOpenAccordion(isOpen ? null : item.id)
                      }
                      className="flex w-full items-center justify-between text-left text-xs font-medium uppercase tracking-[0.14em] text-[var(--text-espresso)]"
                    >
                      {item.title}
                      <ChevronDown
                        className={`h-4 w-4 transition-transform ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="mt-2 text-xs leading-relaxed text-[var(--text-umber)]">
                        {item.body}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Size Guide Modal */}
      <AnimatePresence>
        {sizeGuideOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-xs"
            onClick={() => setSizeGuideOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-3xl bg-[#FAF7F2] p-6 shadow-xl"
            >
              <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-3">
                <div>
                  <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-[var(--accent-gold)]">
                    PITAARA Atelier
                  </p>
                  <h3 className="font-editorial text-2xl text-[var(--text-espresso)]">
                    Size &amp; Fit Guide
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  {/* IN / CM Segmented Toggle */}
                  <div className="inline-flex rounded-full border border-[var(--border-hairline)] bg-[#FFFFFF] p-0.5 text-[10px] font-semibold uppercase tracking-[0.12em]">
                    {(["in", "cm"] as const).map((unit) => (
                      <button
                        key={unit}
                        type="button"
                        onClick={() => setSizeUnit(unit)}
                        className={`relative rounded-full px-2.5 py-1 transition-colors ${
                          sizeUnit === unit
                            ? "text-[#FAF7F2]"
                            : "text-[var(--text-umber)]"
                        }`}
                      >
                        {sizeUnit === unit && (
                          <motion.span
                            layoutId="size-unit-pill"
                            transition={{
                              type: "spring",
                              stiffness: 450,
                              damping: 30,
                            }}
                            className="absolute inset-0 rounded-full bg-[#241A15]"
                          />
                        )}
                        <span className="relative z-10">{unit.toUpperCase()}</span>
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => setSizeGuideOpen(false)}
                    aria-label="Close size guide"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#FFFFFF] text-[var(--text-espresso)]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="mt-4 overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[#FFFFFF]">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#FAF7F2] text-[10px] uppercase tracking-[0.14em] text-[var(--text-umber)]">
                    <tr>
                      <th className="px-4 py-2.5">Size</th>
                      <th className="px-4 py-2.5">Bust</th>
                      <th className="px-4 py-2.5">Waist</th>
                      <th className="px-4 py-2.5">Hip</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border-hairline)]/60 text-[var(--text-espresso)]">
                    {SIZE_CHART.map((row) => {
                      const canPick = product.sizes.includes(row.size);
                      const isCurrent = selectedSize === row.size;
                      return (
                        <tr
                          key={row.size}
                          onClick={() => {
                            if (canPick) {
                              setSelectedSize(row.size);
                              setSizeGuideOpen(false);
                            }
                          }}
                          className={`${
                            canPick ? "cursor-pointer hover:bg-[#FAF7F2]" : ""
                          } ${isCurrent ? "bg-[#FAF7F2] font-semibold" : ""}`}
                        >
                          <td className="px-4 py-2.5 font-semibold">
                            {row.size}
                            {isCurrent && (
                              <span className="ml-1.5 text-[10px] text-[var(--accent-burgundy)]">
                                •
                              </span>
                            )}
                          </td>
                          <td className="px-4 py-2.5">
                            {formatMeasure(row.bust, sizeUnit)}
                          </td>
                          <td className="px-4 py-2.5">
                            {formatMeasure(row.waist, sizeUnit)}
                          </td>
                          <td className="px-4 py-2.5">
                            {formatMeasure(row.hip, sizeUnit)}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              <p className="mt-4 text-xs leading-relaxed text-[var(--text-umber)]">
                Need a made-to-measure fit? Select{" "}
                <span className="font-semibold text-[var(--text-espresso)]">
                  Custom Fit
                </span>{" "}
                and Preet&apos;s atelier team will collect your exact bust,
                waist, and blouse/lehenga length over WhatsApp.
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      {/* Mobile Sticky Bottom Purchase Bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 flex items-center gap-2.5 border-t border-[var(--border-hairline)] bg-[#FFFFFF]/95 px-4 py-3 backdrop-blur-md sm:hidden">
        <div className="min-w-0">
          <p className="text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
            {selectedSize}
          </p>
          <p className="text-sm font-semibold text-[var(--text-espresso)]">
            {priceFormatted}
          </p>
        </div>
        <button
          type="button"
          onClick={handleAddToBag}
          className="flex-1 rounded-full bg-[#241A15] py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FAF7F2]"
        >
          {added ? "Added ✓" : "Add to Bag"}
        </button>
        <a
          href={buildWhatsAppUrl(
            buildProductEnquiryMessage({
              productName: product.name,
              priceFormatted,
              selectedSize,
            })
          )}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Enquire on WhatsApp"
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--accent-burgundy)] text-[#FAF7F2]"
        >
          <MessageCircle className="h-4 w-4" />
        </a>
      </div>
    </section>
  );
}
