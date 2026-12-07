"use client";

import { useState } from "react";
import Image from "next/image";
import { Star } from "lucide-react";
import type { Collection } from "@/types/boutique";

export function CollectionsClient({
  initialCollections,
}: {
  initialCollections: Collection[];
}) {
  const [collections, setCollections] =
    useState<Collection[]>(initialCollections);

  const toggleFeatured = (id: string) => {
    setCollections((prev) =>
      prev.map((c) => (c.id === id ? { ...c, isFeatured: !c.isFeatured } : c))
    );
  };

  return (
    <div className="max-w-4xl space-y-6">
      <div className="pb-5 hairline-b">
        <h1 className="font-editorial text-3xl text-[var(--text-espresso)]">
          Editorial Collections
        </h1>
        <p className="mt-1 text-xs text-[var(--text-muted)]">
          Choose which seasonal editions appear on your homepage.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {collections.map((col) => (
          <div
            key={col.id}
            className="flex flex-col justify-between border border-[var(--border-hairline)] bg-[var(--bg-card)] p-4"
          >
            <div>
              <div className="relative aspect-[3/4] overflow-hidden bg-[var(--bg-cream)]">
                <Image
                  src={col.coverImage}
                  alt={col.name}
                  fill
                  sizes="280px"
                  className="object-cover object-top"
                />
              </div>
              <p className="mt-3 text-[10px] uppercase tracking-[0.16em] text-[var(--accent-gold)]">
                {col.subtitle}
              </p>
              <h2 className="mt-1 font-editorial text-2xl text-[var(--text-espresso)]">
                {col.name}
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-umber)]">
                {col.description}
              </p>
            </div>

            <button
              type="button"
              onClick={() => toggleFeatured(col.id)}
              className={`mt-4 inline-flex w-full items-center justify-center gap-2 border py-2.5 text-xs uppercase tracking-[0.15em] ${
                col.isFeatured
                  ? "border-[var(--accent-burgundy)] bg-[var(--accent-burgundy)] text-[#FAF7F2]"
                  : "border-[var(--border-hairline)] text-[var(--text-umber)]"
              }`}
            >
              <Star className="h-3.5 w-3.5" />
              {col.isFeatured ? "Shown on Homepage" : "Feature on Homepage"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
