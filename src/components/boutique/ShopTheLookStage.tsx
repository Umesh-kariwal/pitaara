"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Check, RotateCw } from "lucide-react";
import { useBoutiqueBag } from "@/components/shop/BoutiqueBagContext";
import { buildFlyToHeaderBagArc, type FlyArc } from "@/lib/utils/fly-to-bag";
import { formatInr } from "@/lib/utils/format";

interface LookPiece {
  id: string;
  name: string;
  fabric: string;
  priceInr: number;
  sizes: string[];
  image: string;
  imageClassName?: string;
  hookOffsetClass?: string;
  category: string;
}

interface EditorialLook {
  id: string;
  title: string;
  subtitle: string;
  frontImage: string;
  backImage: string;
  pieces: LookPiece[];
}

const CURATED_LOOKS: EditorialLook[] = [
  {
    id: "look-lehenga",
    title: "Mehrunisa Wine Bridal Lehenga",
    subtitle: "THREE PIECES • SKIRT, CHOLI & VEIL",
    frontImage: "/images/studio/model-lehenga-front.jpg",
    backImage: "/images/studio/model-lehenga-back-v2.jpg",
    pieces: [
      {
        id: "look-lehenga-skirt",
        name: "Mehrunisa 16-Kali Skirt",
        fabric: "Mulberry Raw Silk • Zardozi Border",
        priceInr: 92000,
        sizes: ["XS", "S", "M", "L", "Custom"],
        image: "/images/studio/piece-wine-skirt-v2.jpg",
        hookOffsetClass: "-translate-y-1",
        category: "Bridal Lehengas",
      },
      {
        id: "look-lehenga-choli",
        name: "Zardozi Bridal Choli",
        fabric: "Raw Silk • Antique Zari Work",
        priceInr: 32000,
        sizes: ["XS", "S", "M", "L", "Custom"],
        image: "/images/studio/piece-wine-choli-v2.jpg",
        hookOffsetClass: "-translate-y-4 sm:-translate-y-5 scale-[1.06]",
        category: "Bridal Lehengas",
      },
      {
        id: "look-lehenga-veil",
        name: "Wine Sheer Organza Veil",
        fabric: "Pure Organza • Scalloped Edge",
        priceInr: 24000,
        sizes: ["2.5m", "3.0m"],
        image: "/images/studio/piece-wine-veil-v2.jpg",
        hookOffsetClass: "-translate-y-1",
        category: "Trousseau & Dupattas",
      },
    ],
  },
  {
    id: "look-saree",
    title: "Gulnaar Rose Organza Saree",
    subtitle: "THREE PIECES • SAREE, BLOUSE & PETTICOAT",
    frontImage: "/images/studio/model-saree-front.jpg",
    backImage: "/images/studio/model-saree-back.jpg",
    pieces: [
      {
        id: "look-saree-drape",
        name: "Gulnaar Organza Saree",
        fabric: "100% Silk Organza • Aari Florals",
        priceInr: 32000,
        sizes: ["5.5m", "Custom"],
        image: "/images/studio/piece-rose-saree.jpg",
        hookOffsetClass: "-translate-y-1",
        category: "Organza Sarees",
      },
      {
        id: "look-saree-blouse",
        name: "Rose Silk Tailored Blouse",
        fabric: "Pure Raw Silk • Floral Sleeve",
        priceInr: 10000,
        sizes: ["XS", "S", "M", "L", "Custom"],
        image: "/images/studio/piece-rose-blouse-v2.jpg",
        hookOffsetClass: "-translate-y-4 sm:-translate-y-5 scale-[1.06]",
        category: "Organza Sarees",
      },
      {
        id: "look-saree-petticoat",
        name: "Ivory Satin Petticoat",
        fabric: "Soft Mulberry Satin • Flared Hem",
        priceInr: 4500,
        sizes: ["XS", "S", "M", "L", "Custom"],
        image: "/images/studio/piece-petticoat.jpg",
        hookOffsetClass: "-translate-y-1",
        category: "Trousseau & Dupattas",
      },
    ],
  },
  {
    id: "look-emerald",
    title: "Noor Emerald Banarasi Saree",
    subtitle: "THREE PIECES • KATAN SAREE, BLOUSE & PETTICOAT",
    frontImage: "/images/studio/model-emerald-front.jpg",
    backImage: "/images/studio/model-emerald-back.jpg",
    pieces: [
      {
        id: "look-emerald-saree",
        name: "Noor Emerald Katan Saree",
        fabric: "Pure Banarasi Katan • Antique Zari",
        priceInr: 58000,
        sizes: ["5.5m", "Custom"],
        image: "/images/studio/piece-emerald-saree.jpg",
        hookOffsetClass: "-translate-y-1",
        category: "Banarasi Sarees",
      },
      {
        id: "look-emerald-blouse",
        name: "Emerald Gold Brocade Blouse",
        fabric: "Kadhua Brocade • Half-Sleeve",
        priceInr: 14500,
        sizes: ["XS", "S", "M", "L", "Custom"],
        image: "/images/studio/piece-emerald-blouse.jpg",
        hookOffsetClass: "-translate-y-4 sm:-translate-y-5 scale-[1.06]",
        category: "Banarasi Sarees",
      },
      {
        id: "look-emerald-petticoat",
        name: "Ivory Satin Petticoat",
        fabric: "Soft Mulberry Satin • Flared Hem",
        priceInr: 4500,
        sizes: ["XS", "S", "M", "L", "Custom"],
        image: "/images/studio/piece-petticoat.jpg",
        hookOffsetClass: "-translate-y-1",
        category: "Trousseau & Dupattas",
      },
    ],
  },
  {
    id: "look-ivory-anarkali",
    title: "Aarzoo Ivory Chanderi Anarkali",
    subtitle: "THREE PIECES • ANARKALI, DUPATTA & CHURIDAR",
    frontImage: "/images/studio/model-ivory-front.jpg",
    backImage: "/images/studio/model-ivory-front.jpg",
    pieces: [
      {
        id: "look-ivory-dress",
        name: "Aarzoo Chanderi Anarkali",
        fabric: "Handwoven Chanderi • Gold Mukaish",
        priceInr: 38500,
        sizes: ["XS", "S", "M", "L", "Custom"],
        image: "/images/studio/piece-ivory-anarkali.jpg",
        hookOffsetClass: "-translate-y-2",
        category: "Anarkalis",
      },
      {
        id: "look-ivory-dupatta-piece",
        name: "Ivory Organza Dupatta",
        fabric: "Sheer Silk Organza • Gold Border",
        priceInr: 11500,
        sizes: ["2.5m"],
        image: "/images/studio/piece-ivory-dupatta.jpg",
        hookOffsetClass: "-translate-y-1",
        category: "Trousseau & Dupattas",
      },
      {
        id: "look-ivory-churidar",
        name: "Ivory Silk Churidar",
        fabric: "Pure Mulmul & Silk • Comfort Fit",
        priceInr: 6500,
        sizes: ["XS", "S", "M", "L", "Custom"],
        image: "/images/studio/piece-petticoat.jpg",
        hookOffsetClass: "-translate-y-1",
        category: "Anarkalis",
      },
    ],
  },
  {
    id: "look-sage-sharara",
    title: "Zoya Sage Tissue Sharara",
    subtitle: "THREE PIECES • KURTI, SHARARA & DUPATTA",
    frontImage: "/images/studio/model-sage-front.jpg",
    backImage: "/images/studio/model-sage-back.jpg",
    pieces: [
      {
        id: "look-sage-kurti-piece",
        name: "Zoya Gota Patti Kurti",
        fabric: "Sage Tissue Silk • 3/4 Sleeves",
        priceInr: 19500,
        sizes: ["XS", "S", "M", "L", "Custom"],
        image: "/images/studio/piece-sage-kurti.jpg",
        hookOffsetClass: "-translate-y-2",
        category: "Sharara Sets",
      },
      {
        id: "look-sage-sharara-piece",
        name: "Flared Tissue Sharara",
        fabric: "Crushed Tissue Silk • Gathered Flare",
        priceInr: 21500,
        sizes: ["XS", "S", "M", "L", "Custom"],
        image: "/images/studio/piece-sage-sharara.jpg",
        hookOffsetClass: "-translate-y-1",
        category: "Sharara Sets",
      },
      {
        id: "look-sage-dupatta-piece",
        name: "Sage Gold-Border Dupatta",
        fabric: "Sheer Organza • Scalloped Edge",
        priceInr: 8500,
        sizes: ["2.5m"],
        image: "/images/studio/piece-sage-dupatta.jpg",
        hookOffsetClass: "-translate-y-1",
        category: "Trousseau & Dupattas",
      },
    ],
  },
  {
    id: "look-indowestern-cape",
    title: "Noor Ivory Cape Co-ord",
    subtitle: "THREE PIECES • CAPE, BUSTIER & TROUSERS",
    frontImage: "/images/lookbook-indowestern-ivory.jpg",
    backImage: "/images/studio/model-sage-back.jpg",
    pieces: [
      {
        id: "look-cape-bustier-piece",
        name: "Pearl Embroidered Bustier",
        fabric: "Champagne Raw Silk • Hand Pearl Work",
        priceInr: 18000,
        sizes: ["XS", "S", "M", "L", "Custom"],
        image: "/images/studio/piece-ivory-anarkali.jpg",
        hookOffsetClass: "-translate-y-2",
        category: "Indo-Western",
      },
      {
        id: "look-cape-trouser-piece",
        name: "Draped Wide-Leg Trousers",
        fabric: "Pure Crepe Silk • Tailored High Waist",
        priceInr: 14500,
        sizes: ["XS", "S", "M", "L", "Custom"],
        image: "/images/studio/piece-sage-sharara.jpg",
        hookOffsetClass: "-translate-y-1",
        category: "Indo-Western",
      },
      {
        id: "look-cape-overlay-piece",
        name: "Sheer Pearl-Border Cape",
        fabric: "Silk Organza • Sculpted Drape",
        priceInr: 16500,
        sizes: ["XS", "S", "M", "L"],
        image: "/images/studio/piece-ivory-dupatta.jpg",
        hookOffsetClass: "-translate-y-1",
        category: "Trousseau & Dupattas",
      },
    ],
  },
  {
    id: "look-velvet-kurta",
    title: "Shahi Plum Velvet Kurta Suit",
    subtitle: "THREE PIECES • KURTA, SALWAR & DUPATTA",
    frontImage: "/images/lookbook-velvet-kurta.jpg",
    backImage: "/images/studio/model-lehenga-back-v2.jpg",
    pieces: [
      {
        id: "look-velvet-kurta-piece",
        name: "Plum Zardozi Velvet Kurta",
        fabric: "Pure Silk Velvet • Antique Zari Neckline",
        priceInr: 28000,
        sizes: ["XS", "S", "M", "L", "Custom"],
        image: "/images/studio/piece-wine-choli-v2.jpg",
        hookOffsetClass: "-translate-y-2",
        category: "Kurta Sets",
      },
      {
        id: "look-velvet-salwar-piece",
        name: "Tailored Silk Velvet Salwar",
        fabric: "Silk Velvet • Tapered Comfort Fit",
        priceInr: 12000,
        sizes: ["XS", "S", "M", "L", "Custom"],
        image: "/images/studio/piece-wine-skirt-v2.jpg",
        hookOffsetClass: "-translate-y-1",
        category: "Kurta Sets",
      },
      {
        id: "look-velvet-dupatta-piece",
        name: "Plum Zari Organza Dupatta",
        fabric: "Pure Organza • Hand-Finished Border",
        priceInr: 11500,
        sizes: ["2.5m", "3.0m"],
        image: "/images/studio/piece-wine-veil-v2.jpg",
        hookOffsetClass: "-translate-y-1",
        category: "Trousseau & Dupattas",
      },
    ],
  },
];

export function ShopTheLookStage({
  initialLookIndex = 0,
}: {
  initialLookIndex?: number;
} = {}) {
  const [lookIndex, setLookIndex] = useState(
    initialLookIndex % CURATED_LOOKS.length
  );
  const [isBackView, setIsBackView] = useState(false);
  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>({});
  const [flyingPieces, setFlyingPieces] = useState<FlyArc[]>([]);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const pieceRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const wheelCooldownRef = useRef<number>(0);
  const dragStartX = useRef<number | null>(null);

  const { addItem, addMany, hasItem, triggerBagPulse } = useBoutiqueBag();

  const currentLook = CURATED_LOOKS[lookIndex];
  const prevLook =
    CURATED_LOOKS[(lookIndex - 1 + CURATED_LOOKS.length) % CURATED_LOOKS.length];
  const nextLook = CURATED_LOOKS[(lookIndex + 1) % CURATED_LOOKS.length];

  const getSize = (piece: LookPiece) =>
    selectedSizes[piece.id] ?? piece.sizes[0] ?? "Custom";

  const totalEnsemblePrice = currentLook.pieces.reduce(
    (sum, p) => sum + p.priceInr,
    0
  );

  const switchLook = (nextIdx: number) => {
    setLookIndex(nextIdx);
    setIsBackView(false);
  };

  const flyToTopBag = (addedTitle: string, piecesToFly: LookPiece[]) => {
    const flights: FlyArc[] = [];
    piecesToFly.forEach((piece, idx) => {
      const arc = buildFlyToHeaderBagArc(
        pieceRefs.current[piece.id] ?? null,
        piece.image,
        `${piece.id}-${Date.now()}-${idx}`,
        idx * 0.09
      );
      if (arc) flights.push(arc);
    });

    if (flights.length > 0) {
      setFlyingPieces(flights);
      setTimeout(() => {
        triggerBagPulse(`Added: ${addedTitle}`);
      }, 480);
      setTimeout(() => {
        setFlyingPieces([]);
      }, 900);
    } else {
      triggerBagPulse(`Added: ${addedTitle}`);
    }
  };

  const handleAddPiece = (piece: LookPiece) => {
    addItem({
      id: piece.id,
      name: piece.name,
      category: piece.category,
      priceInr: piece.priceInr,
      size: getSize(piece),
      availableSizes: piece.sizes,
      image: piece.image,
    });
    flyToTopBag(piece.name, [piece]);
  };

  const handleCompleteLook = () => {
    addMany(
      currentLook.pieces.map((p) => ({
        id: p.id,
        name: p.name,
        category: p.category,
        priceInr: p.priceInr,
        size: getSize(p),
        availableSizes: p.sizes,
        image: p.image,
      }))
    );
    flyToTopBag(currentLook.title, currentLook.pieces);
  };

  const handleWheelSwitch = (e: React.WheelEvent<HTMLDivElement>) => {
    const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (Math.abs(delta) < 12) return;

    const now = Date.now();
    if (now - wheelCooldownRef.current < 420) return;
    wheelCooldownRef.current = now;

    switchLook((lookIndex + 1) % CURATED_LOOKS.length);
  };

  const activeModelImg = isBackView
    ? currentLook.backImage
    : currentLook.frontImage;

  return (
    <section className="mx-auto max-w-[1440px] px-4 pt-3 pb-10 sm:px-6 lg:px-8">
      <div
        ref={stageRef}
        className="relative grid w-full overflow-hidden rounded-3xl bg-[#FFFFFF] lg:grid-cols-12"
      >
        {/* Parabolic Fly-Into-Header-Bag Animation (Hanger -> Top Navbar Bag) */}
        <AnimatePresence>
          {flyingPieces.map((fp) => (
            <motion.div
              key={fp.id}
              initial={{
                x: fp.startX,
                y: fp.startY,
                scale: 1,
                opacity: 1,
                rotate: 0,
              }}
              animate={{
                x: [fp.startX, fp.midX, fp.endX],
                y: [fp.startY, fp.midY, fp.endY],
                scale: [1, 0.72, 0.22],
                opacity: [1, 0.96, 0],
                rotate: [0, -8, 6],
              }}
              exit={{ opacity: 0 }}
              transition={{
                duration: 0.56,
                delay: fp.delay ?? 0,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="pointer-events-none fixed left-0 top-0 z-[120] h-24 w-20 will-change-transform"
            >
              <Image
                src={fp.image}
                alt="Adding garment to bag"
                fill
                sizes="80px"
                className="object-contain mix-blend-multiply brightness-[1.09] contrast-[1.05]"
              />
            </motion.div>
          ))}
        </AnimatePresence>

        {/* LEFT: Seamless Pure White Studio Model Stage */}
        <div
          onWheel={handleWheelSwitch}
          onPointerDown={(e) => {
            dragStartX.current = e.clientX;
          }}
          onPointerUp={(e) => {
            if (dragStartX.current !== null) {
              const diff = e.clientX - dragStartX.current;
              if (Math.abs(diff) > 40) {
                switchLook((lookIndex + 1) % CURATED_LOOKS.length);
              }
              dragStartX.current = null;
            }
          }}
          className="relative flex min-h-[340px] w-full min-w-0 select-none flex-col items-center justify-center overflow-hidden bg-[#FFFFFF] px-4 pt-4 pb-3 sm:min-h-[560px] sm:py-6 lg:col-span-6"
        >
          {/* Ghost Left Model */}
          <button
            type="button"
            onClick={() =>
              switchLook(
                (lookIndex - 1 + CURATED_LOOKS.length) % CURATED_LOOKS.length
              )
            }
            aria-label={`Switch to ${prevLook.title}`}
            className="hidden sm:block absolute left-2 top-1/2 -translate-y-1/2 h-64 w-40 cursor-pointer opacity-35 transition-opacity hover:opacity-75"
          >
            <Image
              src={prevLook.frontImage}
              alt={prevLook.title}
              fill
              sizes="160px"
              className="object-contain object-bottom mix-blend-multiply brightness-[1.09] contrast-[1.05]"
            />
          </button>

          {/* Ghost Right Model */}
          <button
            type="button"
            onClick={() => switchLook((lookIndex + 1) % CURATED_LOOKS.length)}
            aria-label={`Switch to ${nextLook.title}`}
            className="hidden sm:block absolute right-2 top-1/2 -translate-y-1/2 h-64 w-40 cursor-pointer opacity-35 transition-opacity hover:opacity-75"
          >
            <Image
              src={nextLook.frontImage}
              alt={nextLook.title}
              fill
              sizes="160px"
              className="object-contain object-bottom mix-blend-multiply brightness-[1.09] contrast-[1.05]"
            />
          </button>

          {/* Mobile-Only Top Cue Bar */}
          <div className="mb-1 flex w-full items-center justify-between sm:hidden">
            <span className="rounded-full bg-[#FAF7F2] px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--accent-gold)]">
              Look {lookIndex + 1} of {CURATED_LOOKS.length}
            </span>
            <button
              type="button"
              onClick={() => setIsBackView((prev) => !prev)}
              className="inline-flex items-center gap-1 rounded-full border border-[var(--border-hairline)] bg-[#FAF7F2] px-3 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--text-espresso)]"
            >
              <RotateCw className="h-3 w-3 text-[var(--accent-burgundy)]" />
              {isBackView ? "Front View" : "Back View"}
            </button>
          </div>

          {/* Center Cutout Model — Click silently to Turn Front <-> Back */}
          <button
            type="button"
            onClick={() => setIsBackView((prev) => !prev)}
            aria-label={
              isBackView ? "Turn model to front view" : "Turn model to back view"
            }
            className="relative z-10 h-[350px] w-[250px] cursor-pointer focus:outline-none sm:h-[500px] sm:w-[360px]"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={`${currentLook.id}-${isBackView ? "back" : "front"}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="relative h-full w-full"
              >
                <Image
                  src={activeModelImg}
                  alt={`${currentLook.title} (${isBackView ? "Back" : "Front"} View)`}
                  fill
                  priority
                  sizes="(max-width: 640px) 250px, 360px"
                  className="object-contain object-bottom mix-blend-multiply brightness-[1.09] contrast-[1.05]"
                />
              </motion.div>
            </AnimatePresence>
          </button>

          {/* Mobile-Only Named Look Switcher Strip */}
          <div className="mt-3 flex w-full items-center gap-2 overflow-x-auto border-t border-[var(--border-hairline)]/60 pt-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:hidden">
            {CURATED_LOOKS.map((look, idx) => {
              const active = idx === lookIndex;
              const shortName = look.title.split(" ")[0];
              return (
                <button
                  key={look.id}
                  type="button"
                  onClick={() => switchLook(idx)}
                  aria-label={`View ${look.title}`}
                  className={`flex shrink-0 items-center gap-2 rounded-full border py-1 pl-1 pr-3 text-[11px] font-medium transition-all ${
                    active
                      ? "border-[var(--accent-burgundy)] bg-[var(--accent-burgundy)] text-[#FAF7F2]"
                      : "border-[var(--border-hairline)] bg-[#FAF7F2] text-[var(--text-espresso)]"
                  }`}
                >
                  <span className="relative h-7 w-7 overflow-hidden rounded-full bg-[#FFFFFF]">
                    <Image
                      src={look.frontImage}
                      alt={look.title}
                      fill
                      sizes="28px"
                      className="object-cover object-top"
                    />
                  </span>
                  <span>{shortName}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* RIGHT: "IN THIS LOOK • THREE PIECES" — Isolated Hanger Garments Directly On Rail */}
        <div className="flex w-full min-w-0 flex-col justify-between bg-[#FFFFFF] p-4 sm:p-8 lg:col-span-6">
          <div className="min-w-0">
            <div className="flex flex-wrap items-end justify-between gap-2 pb-3">
              <div className="min-w-0">
                <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[var(--accent-gold)]">
                  In This Look
                </p>
                <p className="mt-0.5 text-[11px] uppercase tracking-[0.14em] text-[var(--text-umber)] sm:text-xs sm:tracking-[0.16em]">
                  {currentLook.subtitle}
                </p>
              </div>
              <p className="text-xs font-medium text-[var(--text-espresso)]">
                {currentLook.title}
              </p>
            </div>

            {/* Single Horizontal Rail Bar */}
            <div className="relative mt-2">
              <div className="pointer-events-none absolute left-0 right-0 top-[14px] z-20 h-[2px] bg-[#241A15]/45" />

              <div className="flex snap-x snap-mandatory gap-3.5 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:grid sm:grid-cols-3 sm:gap-5 sm:overflow-visible sm:pb-0">
                {currentLook.pieces.map((piece) => {
                  const activeSize = getSize(piece);
                  const added = hasItem(piece.id);

                  return (
                    <div
                      key={piece.id}
                      className="flex w-[162px] shrink-0 snap-start flex-col justify-between sm:w-auto"
                    >
                      <div>
                        {/* Isolated Garment on Wooden Hanger — Zero boxes, Zero faces */}
                        <div
                          ref={(el) => {
                            pieceRefs.current[piece.id] = el;
                          }}
                          className="relative aspect-[3/4] w-full overflow-hidden"
                        >
                          <Image
                            src={piece.image}
                            alt={piece.name}
                            fill
                            sizes="180px"
                            className={`object-contain object-top mix-blend-multiply brightness-[1.09] contrast-[1.05] transition-transform duration-500 hover:scale-105 ${
                              piece.hookOffsetClass ?? ""
                            } ${piece.imageClassName ?? ""}`}
                          />
                        </div>

                        <h3 className="mt-2 line-clamp-1 font-editorial text-base text-[var(--text-espresso)] sm:text-lg">
                          {piece.name}
                        </h3>
                        <p className="line-clamp-1 text-[10px] text-[var(--text-muted)] sm:text-[11px]">
                          {piece.fabric}
                        </p>
                        <p className="mt-1 text-xs font-semibold text-[var(--text-espresso)] sm:text-sm">
                          {formatInr(piece.priceInr)}
                        </p>

                        <div className="mt-2 flex flex-wrap gap-1">
                          {piece.sizes.slice(0, 4).map((sz) => {
                            const isSelected = activeSize === sz;
                            return (
                              <motion.button
                                key={sz}
                                type="button"
                                whileTap={{ scale: 0.92 }}
                                onClick={() =>
                                  setSelectedSizes((prev) => ({
                                    ...prev,
                                    [piece.id]: sz,
                                  }))
                                }
                                className={`relative rounded-md border px-1.5 py-0.5 text-[10px] transition-colors ${
                                  isSelected
                                    ? "border-[#241A15] text-[#FAF7F2]"
                                    : "border-[var(--border-hairline)] bg-[#FFFFFF] text-[var(--text-umber)]"
                                }`}
                              >
                                {isSelected && (
                                  <motion.span
                                    layoutId={`piece-size-${piece.id}`}
                                    transition={{
                                      type: "spring",
                                      stiffness: 480,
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

                      <button
                        type="button"
                        onClick={() => handleAddPiece(piece)}
                        className={`mt-3 flex w-full items-center justify-center gap-1 rounded-full py-2 text-[10px] font-medium uppercase tracking-[0.14em] transition-colors sm:text-[11px] ${
                          added
                            ? "bg-[var(--accent-burgundy)] text-[#FAF7F2]"
                            : "bg-[#241A15] text-[#FAF7F2] hover:bg-[var(--accent-burgundy)]"
                        }`}
                      >
                        {added ? (
                          <>
                            <Check className="h-3 w-3" /> Added
                          </>
                        ) : (
                          "Add"
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mt-5 flex w-full flex-col gap-3 rounded-2xl bg-[#241A15] px-4 py-4 text-[#FAF7F2] sm:mt-6 sm:flex-row sm:items-center sm:justify-between sm:px-5">
            <div>
              <p className="text-[10px] uppercase tracking-[0.18em] text-[#C9B382]">
                Complete The Look
              </p>
              <p className="font-editorial text-2xl">
                {formatInr(totalEnsemblePrice)}
              </p>
            </div>
            <button
              type="button"
              onClick={handleCompleteLook}
              className="w-full rounded-full bg-[var(--accent-burgundy)] px-5 py-3 text-center text-[11px] font-medium uppercase tracking-[0.16em] text-[#FAF7F2] transition-colors hover:bg-[#742533] sm:w-auto sm:px-6 sm:text-xs sm:tracking-[0.18em]"
            >
              Add All 3 Pieces to Bag
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
