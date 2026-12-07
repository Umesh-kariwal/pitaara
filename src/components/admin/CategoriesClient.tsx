"use client";

import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { slugify } from "@/lib/utils/format";
import type { Category } from "@/types/boutique";

export function CategoriesClient({
  initialCategories,
}: {
  initialCategories: Category[];
}) {
  const [categories, setCategories] = useState<Category[]>(initialCategories);
  const [newName, setNewName] = useState("");
  const [newDesc, setNewDesc] = useState("");
  const [feedback, setFeedback] = useState<string | null>(null);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    const item: Category = {
      id: `cat-${Date.now()}`,
      name: newName.trim(),
      slug: slugify(newName),
      description: newDesc.trim() || "Curated silhouettes.",
      displayOrder: categories.length + 1,
      isActive: true,
    };
    setCategories((prev) => [...prev, item]);
    setNewName("");
    setNewDesc("");
    setFeedback(`Category "${item.name}" added to preview.`);
  };

  const toggleActive = (id: string) => {
    setCategories((prev) =>
      prev.map((c) => (c.id === id ? { ...c, isActive: !c.isActive } : c))
    );
  };

  const removeCategory = (id: string) => {
    setCategories((prev) => prev.filter((c) => c.id !== id));
    setFeedback("Category removed from preview.");
  };

  return (
    <div className="max-w-3xl space-y-6">
      <div className="pb-5 hairline-b">
        <h1 className="font-editorial text-3xl text-[var(--text-espresso)]">
          Categories
        </h1>
        <p className="mt-1 text-xs text-[var(--text-muted)]">
          Organize how outfits appear in the shop navigation.
        </p>
      </div>

      {feedback && (
        <div className="border border-[var(--border-hairline)] bg-[var(--bg-cream)] px-4 py-3 text-xs">
          {feedback}
        </div>
      )}

      <form
        onSubmit={handleAdd}
        className="space-y-4 border border-[var(--border-hairline)] bg-[var(--bg-card)] p-5"
      >
        <p className="text-xs uppercase tracking-[0.16em] text-[var(--text-umber)]">
          Add New Category
        </p>
        <div className="grid gap-3 sm:grid-cols-2">
          <input
            type="text"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="Category name (e.g., Bridal Dupattas)"
            required
            className="border border-[var(--border-hairline)] bg-[var(--bg-ivory)] px-3.5 py-2.5 text-sm focus:border-[var(--accent-burgundy)] focus:outline-none"
          />
          <input
            type="text"
            value={newDesc}
            onChange={(e) => setNewDesc(e.target.value)}
            placeholder="Short description (optional)"
            className="border border-[var(--border-hairline)] bg-[var(--bg-ivory)] px-3.5 py-2.5 text-sm focus:border-[var(--accent-burgundy)] focus:outline-none"
          />
        </div>
        <button
          type="submit"
          className="inline-flex items-center gap-2 bg-[var(--accent-burgundy)] px-5 py-2.5 text-xs uppercase tracking-[0.18em] text-[#FAF7F2]"
        >
          <Plus className="h-4 w-4" />
          Add Category
        </button>
      </form>

      <div className="space-y-3">
        {categories.map((cat) => (
          <div
            key={cat.id}
            className="flex flex-col justify-between gap-3 border border-[var(--border-hairline)] bg-[var(--bg-card)] p-4 sm:flex-row sm:items-center"
          >
            <div>
              <h2 className="font-editorial text-xl text-[var(--text-espresso)]">
                {cat.name}
              </h2>
              <p className="text-xs text-[var(--text-muted)]">{cat.description}</p>
            </div>
            <div className="flex items-center gap-3 self-end sm:self-center">
              <button
                type="button"
                onClick={() => toggleActive(cat.id)}
                className={`border px-3 py-1.5 text-xs uppercase tracking-[0.14em] ${
                  cat.isActive
                    ? "border-[var(--accent-burgundy)] bg-[var(--bg-cream)] text-[var(--accent-burgundy)]"
                    : "border-[var(--border-hairline)] text-[var(--text-muted)]"
                }`}
              >
                {cat.isActive ? "Visible" : "Hidden"}
              </button>
              <button
                type="button"
                onClick={() => removeCategory(cat.id)}
                aria-label={`Delete ${cat.name}`}
                className="p-2 text-[var(--text-muted)] hover:text-[var(--accent-burgundy)]"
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
