"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, Check, MessageCircle } from "lucide-react";
import { PitaaraBagVisual } from "@/components/boutique/PitaaraBagVisual";
import { useBoutiqueBag } from "@/components/shop/BoutiqueBagContext";
import { formatInr } from "@/lib/utils/format";
import {
  buildProductEnquiryMessage,
  buildWhatsAppUrl,
} from "@/lib/utils/whatsapp";
import type { Product } from "@/types/boutique";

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

export function ProductShowcaseStage({ product }: { product: Product }) {
  const [showAlternate, setShowAlternate] = useState(false);
  const [selectedSize, setSelectedSize] = useState(
    product.sizes[0] ?? "Custom Fit"
  );
  const [bagVisible, setBagVisible] = useState(false);
  const [bagPulseKey, setBagPulseKey] = useState(0);
  const [flying, setFlying] = useState<{
    id: string;
    startX: number;
    startY: number;
    midX: number;
    midY: number;
    endX: number;
    endY: number;
  } | null>(null);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const pieceRef = useRef<HTMLDivElement | null>(null);
  const bagAnchorRef = useRef<HTMLDivElement | null>(null);
  const hideTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const { items, addItem, hasItem, setIsOpen } = useBoutiqueBag();

  useEffect(() => {
    return () => {
      if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    };
  }, []);

  const primaryImg = product.images[0]?.url ?? "/images/bridal-lehenga-1.jpg";
  const alternateImg = product.images[1]?.url ?? primaryImg;
  const activeImg = showAlternate ? alternateImg : primaryImg;
  const hangerPieceImg =
    CATEGORY_HANGER_MAP[product.categoryId] ??
    "/images/studio/piece-wine-skirt-v2.jpg";

  const priceFormatted = formatInr(product.priceInr);
  const added = hasItem(product.id);

  const handleAddToBag = () => {
    addItem({
      id: product.id,
      name: product.name,
      category: product.categoryName,
      priceInr: product.priceInr,
      size: selectedSize,
      image: primaryImg,
    });

    setBagVisible(true);
    setBagPulseKey((k) => k + 1);

    if (pieceRef.current && bagAnchorRef.current && stageRef.current) {
      const stageRect = stageRef.current.getBoundingClientRect();
      const srcRect = pieceRef.current.getBoundingClientRect();
      const bagRect = bagAnchorRef.current.getBoundingClientRect();
      const startX = srcRect.left - stageRect.left + srcRect.width / 2 - 46;
      const startY = srcRect.top - stageRect.top + 16;
      const endX = bagRect.left - stageRect.left + bagRect.width / 2 - 46;
      const endY = bagRect.top - stageRect.top + 18;

      setFlying({
        id: `${product.id}-${Date.now()}`,
        startX,
        startY,
        midX: (startX + endX) / 2,
        midY: Math.min(startY, endY) - 55,
        endX,
        endY,
      });

      setTimeout(() => setFlying(null), 700);
    }

    if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    hideTimerRef.current = setTimeout(() => {
      setBagVisible(false);
    }, 2800);
  };

  return (
    <section className="mx-auto max-w-[1440px] px-4 pt-3 pb-8 sm:px-6 lg:px-8">
      <div className="mb-3">
        <Link
          href={`/shop?category=${product.categoryId.replace("cat-", "")}`}
          className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-[var(--text-umber)] hover:text-[var(--accent-burgundy)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to {product.categoryName}
        </Link>
      </div>

      <div
        ref={stageRef}
        className="relative grid w-full overflow-hidden rounded-3xl bg-[#FFFFFF] lg:grid-cols-12"
      >
        {/* Flying Piece Animation */}
        <AnimatePresence>
          {flying && (
            <motion.div
              key={flying.id}
              initial={{ x: flying.startX, y: flying.startY, scale: 1, opacity: 1 }}
              animate={{
                x: [flying.startX, flying.midX, flying.endX],
                y: [flying.startY, flying.midY, flying.endY],
                scale: [1, 0.72, 0.24],
                opacity: [1, 0.96, 0],
              }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute left-0 top-0 z-40 h-32 w-24 will-change-transform"
            >
              <Image
                src={hangerPieceImg}
                alt={product.name}
                fill
                sizes="96px"
                className="object-contain mix-blend-multiply brightness-[1.09] contrast-[1.05]"
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* LEFT: Exact Selected Product Model View (Click to toggle alternate angle) */}
        <div className="relative flex min-h-[380px] w-full min-w-0 items-center justify-center bg-[#FFFFFF] px-4 py-6 sm:min-h-[540px] lg:col-span-6">
          <button
            type="button"
            onClick={() => setShowAlternate((prev) => !prev)}
            aria-label="Toggle alternate view"
            className="relative z-10 h-[400px] w-[290px] cursor-pointer focus:outline-none sm:h-[490px] sm:w-[360px]"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeImg}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="relative h-full w-full"
              >
                <Image
                  src={activeImg}
                  alt={product.name}
                  fill
                  priority
                  sizes="360px"
                  className="object-contain object-bottom mix-blend-multiply brightness-[1.06] contrast-[1.03]"
                />
              </motion.div>
            </AnimatePresence>
          </button>

          {/* Temporary Rising PITAARA Bag */}
          <div
            ref={bagAnchorRef}
            className="pointer-events-none absolute bottom-3 right-3 z-30 h-44 w-44 sm:right-6"
          >
            <AnimatePresence>
              {bagVisible && (
                <div className="pointer-events-auto">
                  <PitaaraBagVisual
                    itemCount={items.length}
                    lastAddedName={product.name}
                    pulseKey={bagPulseKey}
                    onClick={() => setIsOpen(true)}
                  />
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* RIGHT: Exact Product Details, Hanger Piece, Sizes & Actions */}
        <div className="flex w-full min-w-0 flex-col justify-between bg-[#FFFFFF] p-5 sm:p-8 lg:col-span-6">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
              <div>
                <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[var(--accent-gold)]">
                  {product.categoryName}
                </p>
                <h1 className="mt-1 font-editorial text-3xl text-[var(--text-espresso)] sm:text-4xl">
                  {product.name}
                </h1>
              </div>
              <p className="text-xl font-semibold text-[var(--text-espresso)]">
                {priceFormatted}
              </p>
            </div>

            {/* Rail Bar + Hanger Preview of the Piece */}
            <div className="relative mt-3 pt-1">
              <div className="pointer-events-none absolute left-0 right-0 top-[14px] z-20 h-[2px] bg-[#241A15]/45" />
              <div className="grid items-center gap-6 sm:grid-cols-12">
                <div
                  ref={pieceRef}
                  className="relative aspect-[3/4] w-44 justify-self-center overflow-hidden sm:col-span-5"
                >
                  <Image
                    src={hangerPieceImg}
                    alt={`${product.name} hanger view`}
                    fill
                    sizes="180px"
                    className="object-contain object-top mix-blend-multiply brightness-[1.09] contrast-[1.05] -translate-y-1"
                  />
                </div>

                <div className="space-y-4 sm:col-span-7">
                  <p className="text-sm leading-relaxed text-[var(--text-umber)]">
                    {product.description}
                  </p>
                  <p className="text-xs text-[var(--text-muted)]">
                    {product.fabricAndCraft}
                  </p>

                  <div>
                    <p className="mb-2 text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                      Select Size
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {product.sizes.map((sz) => (
                        <button
                          key={sz}
                          type="button"
                          onClick={() => setSelectedSize(sz)}
                          className={`rounded-full border px-3.5 py-1.5 text-xs transition-colors ${
                            selectedSize === sz
                              ? "border-[#241A15] bg-[#241A15] text-[#FAF7F2]"
                              : "border-[var(--border-hairline)] bg-[#FFFFFF] text-[var(--text-umber)]"
                          }`}
                        >
                          {sz}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-3 rounded-2xl bg-[#241A15] p-4 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="button"
              onClick={handleAddToBag}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#FAF7F2] px-6 py-3 text-xs font-medium uppercase tracking-[0.18em] text-[#241A15] hover:bg-[#EAE1D3]"
            >
              {added ? (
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
                  productName: product.name,
                  priceFormatted,
                  selectedSize,
                })
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[var(--accent-burgundy)] px-6 py-3 text-xs font-medium uppercase tracking-[0.18em] text-[#FAF7F2] hover:bg-[#742533]"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              Enquire on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
