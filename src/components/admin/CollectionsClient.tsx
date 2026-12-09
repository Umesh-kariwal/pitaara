"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Plus, Star, Trash2 } from "lucide-react";
import { slugify } from "@/lib/utils/format";
import type { Collection } from "@/types/boutique";

export function CollectionsClient({
  initialCollections,
}: {
  initialCollections: Collection[];
}) {
  const router = useRouter();
  const [collections, setCollections] =
    useState<Collection[]>(initialCollections);
  const [name, setName] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [description, setDescription] = useState("");
  const [coverImage, setCoverImage] = useState("/images/lookbook-coord-vest.jpg");
  const [feedback, setFeedback] = useState<string | null>(null);

  const persistCollection = async (col: Collection) => {
    await fetch("/api/admin/collections", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(col),
    });
    router.refresh();
  };

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    const col: Collection = {
      id: `col-${Date.now()}`,
      name: name.trim(),
      slug: slugify(name),
      subtitle: subtitle.trim() || "Seasonal Edit",
      description: description.trim() || "Curated silhouettes by Preet Kaur.",
      coverImage,
      isFeatured: true,
    };
    await persistCollection(col);
    setCollections((prev) => [...prev, col]);
    setName("");
    setSubtitle("");
    setDescription("");
    setFeedback(`Collection "${col.name}" added.`);
  };

  const toggleFeatured = async (col: Collection) => {
    const updated = { ...col, isFeatured: !col.isFeatured };
    setCollections((prev) => prev.map((c) => (c.id === col.id ? updated : c)));
    await persistCollection(updated);
    setFeedback(`Updated "${col.name}".`);
  };

  const removeCollection = async (id: string) => {
    const res = await fetch(`/api/admin/collections?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setCollections((prev) => prev.filter((c) => c.id !== id));
      router.refresh();
      setFeedback("Collection deleted.");
    }
  };

  return (
    <div className="max-w-4xl space-y-6">
      <div className="pb-5 hairline-b">
        <h1 className="font-editorial text-3xl text-[var(--text-espresso)]">
          Editorial Collections
        </h1>
        <p className="mt-1 text-xs text-[var(--text-muted)]">
          Create, feature, or remove seasonal edits.
        </p>
      </div>

      {feedback && (
        <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-cream)] px-4 py-3 text-xs">
          {feedback}
        </div>
      )}

      <form
        onSubmit={handleAdd}
        className="space-y-3 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-card)] p-5"
      >
        <p className="text-xs uppercase tracking-[0.16em] text-[var(--text-umber)]">
          New Collection
        </p>
        <div className="grid gap-3 sm:grid-cols-2">
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Collection Name (e.g., Monsoon Linen)"
            className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-ivory)] px-3.5 py-2.5 text-sm"
          />
          <input
            type="text"
            value={subtitle}
            onChange={(e) => setSubtitle(e.target.value)}
            placeholder="Subtitle (e.g., Co-ords & Wrap Dresses)"
            className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-ivory)] px-3.5 py-2.5 text-sm"
          />
        </div>
        <input
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Short editorial description"
          className="w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-ivory)] px-3.5 py-2.5 text-sm"
        />
        <div className="flex flex-wrap items-center gap-3">
          <label className="cursor-pointer rounded-full border border-[var(--border-hairline)] bg-[#FFFFFF] px-4 py-2 text-xs">
            Upload Cover
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={async (e) => {
                const file = e.target.files?.[0];
                if (!file) return;
                const form = new FormData();
                form.append("file", file);
                form.append("folder", "pitaara/collections");
                const r = await fetch("/api/upload", { method: "POST", body: form });
                if (r.ok) {
                  const d = (await r.json()) as { url: string };
                  setCoverImage(d.url);
                }
              }}
            />
          </label>
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-burgundy)] px-5 py-2 text-xs uppercase tracking-[0.16em] text-[#FAF7F2]"
          >
            <Plus className="h-4 w-4" /> Add Collection
          </button>
        </div>
      </form>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {collections.map((col) => (
          <div
            key={col.id}
            className="flex flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-card)] p-4"
          >
            <div>
              <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-[var(--bg-cream)]">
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

            <div className="mt-4 flex items-center gap-2">
              <button
                type="button"
                onClick={() => toggleFeatured(col)}
                className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border py-2 text-[11px] uppercase tracking-[0.14em] ${
                  col.isFeatured
                    ? "border-[var(--accent-burgundy)] bg-[var(--accent-burgundy)] text-[#FAF7F2]"
                    : "border-[var(--border-hairline)] text-[var(--text-umber)]"
                }`}
              >
                <Star className="h-3.5 w-3.5" />
                {col.isFeatured ? "Featured" : "Feature"}
              </button>
              <button
                type="button"
                onClick={() => removeCollection(col.id)}
                aria-label={`Delete ${col.name}`}
                className="rounded-full border border-[var(--border-hairline)] p-2 text-[var(--text-muted)] hover:text-[var(--accent-burgundy)]"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
