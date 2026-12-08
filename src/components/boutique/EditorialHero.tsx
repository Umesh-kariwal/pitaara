"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

const HERO_SLIDES = [
  {
    src: "/images/lookbook-rajputi-poshak.jpg",
    eyebrow: "Udaipur Signature • Royal Rajputi Poshak",
    title: "The Rajputi Poshak",
    ctaHref: "/shop?category=festive-lehengas",
    ctaLabel: "Shop Poshak",
  },
  {
    src: "/images/bridal-lehenga-1.jpg",
    eyebrow: "Bridal Couture • Handcrafted Zardozi",
    title: "The Royal Trousseau",
    ctaHref: "/shop?category=bridal-lehengas",
    ctaLabel: "Shop Bridal",
  },
  {
    src: "/images/saree-banarasi-1.jpg",
    eyebrow: "Viraasat • Pure Katan Silk",
    title: "Heritage Banarasi",
    ctaHref: "/shop?category=banarasi-sarees",
    ctaLabel: "Shop Sarees",
  },
  {
    src: "/images/lookbook-sharara-emerald.jpg",
    eyebrow: "Mehendi & Sangeet • Tissue Gota Patti",
    title: "The Emerald Sharara",
    ctaHref: "/shop?category=sharara-sets",
    ctaLabel: "Shop Shararas",
  },
  {
    src: "/images/lookbook-indowestern-ivory.jpg",
    eyebrow: "Cocktail Edit • Pearl Cape Co-ord",
    title: "Modern Indo-Western",
    ctaHref: "/shop?category=indo-western",
    ctaLabel: "Shop Co-ords",
  },
  {
    src: "/images/lookbook-velvet-kurta.jpg",
    eyebrow: "Winter Atelier • Silk Velvet Zardozi",
    title: "Royal Kurta Suits",
    ctaHref: "/shop?category=kurta-sets",
    ctaLabel: "Shop Suits",
  },
  {
    src: "/images/rose-organza-1.jpg",
    eyebrow: "Gulnaar • Hand-Painted Organza",
    title: "Pastel Organza",
    ctaHref: "/shop?category=organza-sarees",
    ctaLabel: "Shop Organza",
  },
];

export function EditorialHero() {
  const [slideIdx, setSlideIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const current = HERO_SLIDES[slideIdx];
  const desktopOffset = slideIdx % 2 === 0 ? 0 : 3;
  const desktopPanels = HERO_SLIDES.slice(desktopOffset, desktopOffset + 3);

  return (
    <section className="relative w-full overflow-hidden bg-[#241A15]">
      {/* DESKTOP: 3-Panel Editorial Lookbook Triptych (Cycles across 6 looks) */}
      <div className="relative hidden h-[540px] w-full md:grid md:grid-cols-3 lg:h-[600px]">
        {desktopPanels.map((panel) => (
          <Link
            key={panel.src}
            href={panel.ctaHref}
            className="group relative h-full w-full overflow-hidden border-r border-white/10 last:border-r-0"
          >
            <Image
              src={panel.src}
              alt={panel.title}
              fill
              priority
              sizes="33vw"
              className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          </Link>
        ))}

        {/* Editorial Bottom Scrim + Headline */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1B120E]/82 via-[#1B120E]/15 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 mx-auto flex max-w-[1440px] items-end justify-between px-8 pb-10">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#E6D5B8]">
              Udaipur Atelier • Royal Poshak, Bridal &amp; Custom Couture
            </p>
            <h1 className="mt-2 font-editorial text-5xl uppercase tracking-wide text-[#FAF7F2] lg:text-6xl">
              The Royal Trousseau Edit
            </h1>
          </div>
          <div className="pointer-events-auto flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSlideIdx((prev) => (prev === 0 ? 3 : 0))}
              aria-label="Switch triptych edit"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#FAF7F2]/40 bg-[#241A15]/45 text-[#FAF7F2] backdrop-blur-xs hover:bg-[#241A15]/75"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 rounded-full bg-[#FAF7F2] px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#241A15] transition-transform hover:scale-[1.02] active:scale-[0.97]"
            >
              Explore Collection
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <a
              href="#showcase-builder"
              className="inline-flex items-center gap-2 rounded-full border border-[#FAF7F2]/50 bg-[#241A15]/45 px-5 py-3 text-xs font-medium uppercase tracking-[0.18em] text-[#FAF7F2] backdrop-blur-xs transition-colors hover:bg-[#241A15]/75 active:scale-[0.97]"
            >
              Style a Look
            </a>
          </div>
        </div>
      </div>

      {/* MOBILE: Full-Bleed 6-Slide Couture Hero */}
      <div className="relative h-[68vh] min-h-[440px] max-h-[580px] w-full md:hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.src}
            initial={{ opacity: 0.35, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0.35 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="relative h-full w-full"
          >
            <Image
              src={current.src}
              alt={current.title}
              fill
              priority
              sizes="100vw"
              className="object-cover object-top"
            />
          </motion.div>
        </AnimatePresence>

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1B120E]/85 via-[#1B120E]/20 to-transparent" />

        {/* Subtle Left / Right Slide Controls */}
        <button
          type="button"
          onClick={() =>
            setSlideIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
          }
          aria-label="Previous look"
          className="absolute left-3 top-1/2 z-20 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-[#241A15]/35 text-[#FAF7F2] backdrop-blur-xs"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length)}
          aria-label="Next look"
          className="absolute right-3 top-1/2 z-20 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-[#241A15]/35 text-[#FAF7F2] backdrop-blur-xs"
        >
          <ChevronRight className="h-4 w-4" />
        </button>

        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 px-5 pb-7">
          <div className="min-w-0">
            <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#E6D5B8]">
              {current.eyebrow}
            </p>
            <h1 className="mt-1 font-editorial text-4xl uppercase leading-[0.98] tracking-wide text-[#FAF7F2]">
              {current.title}
            </h1>
            <div className="mt-4 flex items-center gap-2.5">
              <Link
                href={current.ctaHref}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#FAF7F2] px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#241A15] active:scale-[0.97]"
              >
                {current.ctaLabel}
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <a
                href="#showcase-builder"
                className="inline-flex items-center rounded-full border border-[#FAF7F2]/55 bg-[#241A15]/40 px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#FAF7F2] backdrop-blur-xs active:scale-[0.97]"
              >
                Style Look
              </a>
            </div>
          </div>

          {/* 6 Slide Dots */}
          <div className="flex shrink-0 flex-col gap-1.5 pb-1">
            {HERO_SLIDES.map((s, idx) => (
              <button
                key={s.src}
                type="button"
                onClick={() => setSlideIdx(idx)}
                aria-label={`View slide ${idx + 1}`}
                className={`w-1.5 rounded-full transition-all ${
                  idx === slideIdx
                    ? "h-5 bg-[#FAF7F2]"
                    : "h-1.5 bg-[#FAF7F2]/45"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
