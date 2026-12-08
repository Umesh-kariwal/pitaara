"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { ProductCard } from "@/components/ui/ProductCard";
import type { Category, Collection, Product } from "@/types/boutique";

interface ShopCatalogClientProps {
  initialProducts: Product[];
  categories: Category[];
  collections: Collection[];
  initialCategory?: string;
  initialCollection?: string;
  initialAvailability?: string;
  initialSearch?: string;
  initialSort?: string;
}

const PAGE_SIZE = 16;

export function ShopCatalogClient({
  initialProducts,
  categories,
  collections,
  initialCategory = "all",
  initialCollection = "all",
  initialAvailability = "all",
  initialSearch = "",
  initialSort = "featured",
}: ShopCatalogClientProps) {
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedCollection, setSelectedCollection] =
    useState(initialCollection);
  const [selectedAvailability, setSelectedAvailability] =
    useState(initialAvailability);
  const [priceBand, setPriceBand] = useState<
    "all" | "under_5k" | "5k_45k" | "above_45k"
  >("all");
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [sortBy, setSortBy] = useState(initialSort);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    setSelectedCategory(initialCategory);
    setSelectedCollection(initialCollection);
    setSelectedAvailability(initialAvailability);
    setSearchQuery(initialSearch);
    setSortBy(initialSort);
    setVisibleCount(PAGE_SIZE);
  }, [
    initialCategory,
    initialCollection,
    initialAvailability,
    initialSearch,
    initialSort,
  ]);

  const filteredProducts = useMemo(() => {
    let list = initialProducts.filter((p) => p.status === "published");

    if (selectedCategory !== "all") {
      const cat = categories.find((c) => c.slug === selectedCategory);
      if (cat) {
        list = list.filter((p) => p.categoryId === cat.id);
      }
    }

    if (selectedCollection !== "all") {
      const col = collections.find((c) => c.slug === selectedCollection);
      if (col) {
        list = list.filter((p) => p.collectionId === col.id);
      }
    }

    if (selectedAvailability !== "all") {
      list = list.filter((p) => p.availability === selectedAvailability);
    }

    if (priceBand === "under_5k") {
      list = list.filter((p) => p.priceInr < 5000);
    } else if (priceBand === "5k_45k") {
      list = list.filter((p) => p.priceInr >= 5000 && p.priceInr <= 45000);
    } else if (priceBand === "above_45k") {
      list = list.filter((p) => p.priceInr > 45000);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.categoryName.toLowerCase().includes(q) ||
          p.fabricAndCraft.toLowerCase().includes(q)
      );
    }

    switch (sortBy) {
      case "price_asc":
        return [...list].sort((a, b) => a.priceInr - b.priceInr);
      case "price_desc":
        return [...list].sort((a, b) => b.priceInr - a.priceInr);
      case "newest":
        return [...list].sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
      case "featured":
      default: {
        // Interleave across categories so the front page shows diverse outfits in every row
        const buckets = new Map<string, Product[]>();
        const ordered = [...list].sort(
          (a, b) => Number(b.isFeatured) - Number(a.isFeatured)
        );
        for (const item of ordered) {
          const arr = buckets.get(item.categoryId) ?? [];
          arr.push(item);
          buckets.set(item.categoryId, arr);
        }
        const interleaved: Product[] = [];
        const keys = Array.from(buckets.keys());
        let added = true;
        let round = 0;
        while (added) {
          added = false;
          for (const k of keys) {
            const group = buckets.get(k);
            if (group && round < group.length) {
              interleaved.push(group[round]);
              added = true;
            }
          }
          round += 1;
        }
        return interleaved;
      }
    }
  }, [
    initialProducts,
    categories,
    collections,
    selectedCategory,
    selectedCollection,
    selectedAvailability,
    priceBand,
    searchQuery,
    sortBy,
  ]);

  const visibleProducts = filteredProducts.slice(0, visibleCount);
  const remaining = Math.max(0, filteredProducts.length - visibleCount);

  const selectCategory = (slug: string) => {
    setSelectedCategory(slug);
    setVisibleCount(PAGE_SIZE);
  };

  const clearFilters = () => {
    setSelectedCategory("all");
    setSelectedCollection("all");
    setSelectedAvailability("all");
    setPriceBand("all");
    setSearchQuery("");
    setSortBy("featured");
    setVisibleCount(PAGE_SIZE);
  };

  const hasActiveFilters =
    selectedCategory !== "all" ||
    selectedCollection !== "all" ||
    selectedAvailability !== "all" ||
    priceBand !== "all" ||
    searchQuery.trim() !== "";

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-5 sm:px-6 lg:px-8 lg:py-7">
      {/* 1. Instagram-Style Visual Category Story Strip (Instant Tap, Zero Reading Needed) */}
      <div className="flex gap-4 overflow-x-auto pb-3 pt-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <button
          type="button"
          onClick={() => selectCategory("all")}
          className="flex shrink-0 flex-col items-center gap-1.5"
        >
          <div
            className={`relative h-16 w-16 overflow-hidden rounded-full p-0.5 transition-all sm:h-18 sm:w-18 ${
              selectedCategory === "all"
                ? "ring-2 ring-[var(--accent-burgundy)] ring-offset-2 ring-offset-[var(--bg-ivory)]"
                : "opacity-80 hover:opacity-100"
            }`}
          >
            <Image
              src="/images/lookbook-coord-vest.jpg"
              alt="All Outfits"
              fill
              sizes="72px"
              className="rounded-full object-cover object-top"
            />
          </div>
          <span
            className={`text-[11px] tracking-wide ${
              selectedCategory === "all"
                ? "font-semibold text-[var(--accent-burgundy)]"
                : "text-[var(--text-umber)]"
            }`}
          >
            All ({initialProducts.length})
          </span>
        </button>

        {categories.map((cat) => {
          const active = selectedCategory === cat.slug;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => selectCategory(cat.slug)}
              className="flex shrink-0 flex-col items-center gap-1.5"
            >
              <div
                className={`relative h-16 w-16 overflow-hidden rounded-full p-0.5 transition-all sm:h-18 sm:w-18 ${
                  active
                    ? "ring-2 ring-[var(--accent-burgundy)] ring-offset-2 ring-offset-[var(--bg-ivory)]"
                    : "opacity-85 hover:opacity-100"
                }`}
              >
                <Image
                  src={cat.image ?? "/images/bridal-lehenga-1.jpg"}
                  alt={cat.name}
                  fill
                  sizes="72px"
                  className="rounded-full object-cover object-top"
                />
              </div>
              <span
                className={`max-w-[78px] truncate text-[11px] tracking-wide ${
                  active
                    ? "font-semibold text-[var(--accent-burgundy)]"
                    : "text-[var(--text-umber)]"
                }`}
              >
                {cat.name}
              </span>
            </button>
          );
        })}
      </div>

      {/* 2. Compact Search & Filter Bar (Rounded Pills) */}
      <div className="mt-3 flex flex-col gap-2.5 border-t border-[var(--border-hairline)] pt-3.5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-1 items-center gap-2.5">
          <div className="relative flex-1 max-w-md">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]"
              strokeWidth={1.5}
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search lehenga, saree, anarkali..."
              aria-label="Search products"
              className="w-full rounded-full border border-[var(--border-hairline)] bg-[var(--bg-card)] py-2 pl-10 pr-4 text-sm text-[var(--text-espresso)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-burgundy)] focus:outline-none"
            />
          </div>

          <button
            type="button"
            onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)}
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-card)] px-4 py-2 text-xs font-medium text-[var(--text-espresso)] lg:hidden"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" strokeWidth={1.5} />
            Filter
          </button>
        </div>

        {/* Desktop Quick Pill Filters (Replaces Native Select Popups) */}
        <div className="hidden flex-wrap items-center gap-2 lg:flex">
          {[
            { id: "all", label: "All Prices" },
            { id: "under_5k", label: "Under ₹5,000" },
            { id: "5k_45k", label: "₹5k – ₹45k" },
            { id: "above_45k", label: "Bridal ₹45k+" },
          ].map((band) => (
            <button
              key={band.id}
              type="button"
              onClick={() =>
                setPriceBand(band.id as typeof priceBand)
              }
              className={`rounded-full border px-3 py-1.5 text-xs transition-colors ${
                priceBand === band.id
                  ? "border-[#241A15] bg-[#241A15] text-[#FAF7F2]"
                  : "border-[var(--border-hairline)] bg-[#FFFFFF] text-[var(--text-umber)] hover:border-[#241A15]"
              }`}
            >
              {band.label}
            </button>
          ))}

          {[
            { id: "in_stock", label: "Ready to Ship" },
            { id: "made_to_order", label: "Made to Order" },
          ].map((av) => (
            <button
              key={av.id}
              type="button"
              onClick={() =>
                setSelectedAvailability(
                  selectedAvailability === av.id ? "all" : av.id
                )
              }
              className={`rounded-full border px-3 py-1.5 text-xs transition-colors ${
                selectedAvailability === av.id
                  ? "border-[var(--accent-burgundy)] bg-[var(--accent-burgundy)] text-[#FAF7F2]"
                  : "border-[var(--border-hairline)] bg-[#FFFFFF] text-[var(--text-umber)] hover:border-[var(--accent-burgundy)]"
              }`}
            >
              {av.label}
            </button>
          ))}

          {[
            { id: "price_asc", label: "Low → High" },
            { id: "price_desc", label: "High → Low" },
          ].map((st) => (
            <button
              key={st.id}
              type="button"
              onClick={() =>
                setSortBy(sortBy === st.id ? "featured" : st.id)
              }
              className={`rounded-full border px-3 py-1.5 text-xs transition-colors ${
                sortBy === st.id
                  ? "border-[#241A15] bg-[#241A15] text-[#FAF7F2]"
                  : "border-[var(--border-hairline)] bg-[#FFFFFF] text-[var(--text-umber)]"
              }`}
            >
              {st.label}
            </button>
          ))}

          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex items-center gap-1 rounded-full bg-[var(--bg-cream)] px-3 py-1.5 text-xs font-medium text-[var(--accent-burgundy)]"
            >
              <X className="h-3.5 w-3.5" />
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Mobile Slide-Up Boutique Filter Sheet */}
      <AnimatePresence>
        {mobileFiltersOpen && (
          <div className="fixed inset-0 z-[105] flex items-end lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-[#241A15]/45 backdrop-blur-xs"
              onClick={() => setMobileFiltersOpen(false)}
            />
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", stiffness: 360, damping: 34 }}
              className="relative z-10 w-full rounded-t-3xl bg-[#FAF7F2] p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-3">
                <h3 className="font-editorial text-2xl text-[var(--text-espresso)]">
                  Refine Collection
                </h3>
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(false)}
                  aria-label="Close filters"
                  className="rounded-full p-2 hover:bg-[var(--bg-cream)]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-4 space-y-4">
                <div>
                  <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--accent-gold)]">
                    Price Range
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {[
                      { id: "all", label: "All Prices" },
                      { id: "under_5k", label: "Under ₹5,000" },
                      { id: "5k_45k", label: "₹5,000 – ₹45,000" },
                      { id: "above_45k", label: "Bridal ₹45,000+" },
                    ].map((band) => (
                      <button
                        key={band.id}
                        type="button"
                        onClick={() =>
                          setPriceBand(band.id as typeof priceBand)
                        }
                        className={`rounded-full border px-3.5 py-1.5 text-xs ${
                          priceBand === band.id
                            ? "border-[#241A15] bg-[#241A15] text-[#FAF7F2]"
                            : "border-[var(--border-hairline)] bg-[#FFFFFF] text-[var(--text-espresso)]"
                        }`}
                      >
                        {band.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--accent-gold)]">
                    Availability
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {[
                      { id: "all", label: "All" },
                      { id: "in_stock", label: "Ready to Ship" },
                      { id: "made_to_order", label: "Made to Order" },
                      { id: "low_stock", label: "Limited" },
                    ].map((av) => (
                      <button
                        key={av.id}
                        type="button"
                        onClick={() => setSelectedAvailability(av.id)}
                        className={`rounded-full border px-3.5 py-1.5 text-xs ${
                          selectedAvailability === av.id
                            ? "border-[var(--accent-burgundy)] bg-[var(--accent-burgundy)] text-[#FAF7F2]"
                            : "border-[var(--border-hairline)] bg-[#FFFFFF] text-[var(--text-espresso)]"
                        }`}
                      >
                        {av.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--accent-gold)]">
                    Sort By
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {[
                      { id: "featured", label: "Curated" },
                      { id: "price_asc", label: "Price: Low → High" },
                      { id: "price_desc", label: "Price: High → Low" },
                      { id: "newest", label: "Newest" },
                    ].map((st) => (
                      <button
                        key={st.id}
                        type="button"
                        onClick={() => setSortBy(st.id)}
                        className={`rounded-full border px-3.5 py-1.5 text-xs ${
                          sortBy === st.id
                            ? "border-[#241A15] bg-[#241A15] text-[#FAF7F2]"
                            : "border-[var(--border-hairline)] bg-[#FFFFFF] text-[var(--text-espresso)]"
                        }`}
                      >
                        {st.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 flex gap-3">
                <button
                  type="button"
                  onClick={() => {
                    clearFilters();
                    setMobileFiltersOpen(false);
                  }}
                  className="flex-1 rounded-full border border-[#241A15] py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#241A15]"
                >
                  Reset
                </button>
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(false)}
                  className="flex-1 rounded-full bg-[var(--accent-burgundy)] py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF7F2]"
                >
                  Show {filteredProducts.length} Outfits
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 3. Clear Results Summary Bar */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-umber)]">
        <p>
          Showing{" "}
          <span className="font-semibold text-[var(--text-espresso)]">
            {visibleProducts.length}
          </span>{" "}
          of{" "}
          <span className="font-semibold text-[var(--text-espresso)]">
            {filteredProducts.length}
          </span>{" "}
          creations
          {searchQuery.trim() ? ` for "${searchQuery.trim()}"` : ""}
        </p>
        {selectedCategory !== "all" && (
          <span className="rounded-full bg-[var(--bg-cream)] px-3 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--accent-burgundy)]">
            {categories.find((c) => c.slug === selectedCategory)?.name ??
              selectedCategory}
          </span>
        )}
      </div>

      {/* 4. Product Grid — Immediately Visible Above the Fold */}
      {filteredProducts.length === 0 ? (
        <div className="my-12 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-cream)] px-6 py-14 text-center">
          <p className="font-editorial text-2xl text-[var(--text-espresso)]">
            No outfits match your selection.
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="mt-5 rounded-full bg-[var(--accent-burgundy)] px-6 py-2.5 text-xs uppercase tracking-[0.16em] text-[#FAF7F2]"
          >
            Show All Outfits
          </button>
        </div>
      ) : (
        <>
          <div className="mt-5 grid grid-cols-2 gap-x-3.5 gap-y-7 sm:grid-cols-3 sm:gap-x-5 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-9">
            {visibleProducts.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                priority={index < 4}
              />
            ))}
          </div>

          {remaining > 0 && (
            <div className="mt-12 flex flex-col items-center gap-2">
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                className="rounded-full border border-[var(--text-espresso)] bg-[var(--bg-card)] px-8 py-3 text-xs font-medium uppercase tracking-[0.18em] text-[var(--text-espresso)] transition-colors hover:bg-[var(--accent-burgundy)] hover:border-[var(--accent-burgundy)] hover:text-[#FAF7F2]"
              >
                Load More Outfits ({remaining} remaining)
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
