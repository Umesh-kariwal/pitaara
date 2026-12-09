"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Check, ImagePlus, Pencil, Plus, Trash2, X } from "lucide-react";
import { slugify } from "@/lib/utils/format";
import type { Category } from "@/types/boutique";

export function CategoriesClient({
  initialCategories,
}: {
  initialCategories: Category[];
}) {
  const router = useRouter();
  const [categories, setCategories] = useState<Category[]>(initialCategories);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newName, setNewName] = useState("");
  const [newDesc, setNewDesc] = useState("");
  const [newImage, setNewImage] = useState("/images/lookbook-coord-vest.jpg");
  const [uploadingImg, setUploadingImg] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");
  const [editDesc, setEditDesc] = useState("");
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const persistCategory = async (cat: Category) => {
    const res = await fetch("/api/admin/categories", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(cat),
    });
    if (!res.ok) throw new Error("Save failed");
    router.refresh();
  };

  const handleImageUpload = async (
    file: File | undefined,
    onDone: (url: string) => void
  ) => {
    if (!file) return;
    setUploadingImg(true);
    setFeedback(null);
    try {
      const form = new FormData();
      form.append("file", file);
      form.append("folder", "pitaara/categories");
      const res = await fetch("/api/upload", { method: "POST", body: form });
      const data = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !data.url) {
        setFeedback(data.error || "Image upload failed. Please try again.");
        return;
      }
      onDone(data.url);
      setFeedback("Cover photo uploaded.");
    } catch {
      setFeedback("Network error while uploading image.");
    } finally {
      setUploadingImg(false);
    }
  };

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    setSaving(true);
    const item: Category = {
      id: `cat-${Date.now()}`,
      name: newName.trim(),
      slug: slugify(newName),
      description: newDesc.trim() || "Curated silhouettes.",
      image: newImage,
      displayOrder: categories.length + 1,
      isActive: true,
    };
    try {
      await persistCategory(item);
      setCategories((prev) => [...prev, item]);
      setNewName("");
      setNewDesc("");
      setShowAddForm(false);
      setFeedback(`Category "${item.name}" added and live on the website.`);
    } catch {
      setFeedback("Could not save category.");
    } finally {
      setSaving(false);
    }
  };

  const startEdit = (cat: Category) => {
    setEditingId(cat.id);
    setEditName(cat.name);
    setEditDesc(cat.description);
  };

  const saveEdit = async (cat: Category) => {
    if (!editName.trim()) return;
    setSaving(true);
    const updated: Category = {
      ...cat,
      name: editName.trim(),
      description: editDesc.trim(),
    };
    try {
      await persistCategory(updated);
      setCategories((prev) => prev.map((c) => (c.id === cat.id ? updated : c)));
      setEditingId(null);
      setFeedback(`Updated "${updated.name}".`);
    } catch {
      setFeedback("Failed to update category.");
    } finally {
      setSaving(false);
    }
  };

  const toggleActive = async (cat: Category) => {
    const updated = { ...cat, isActive: !cat.isActive };
    setCategories((prev) => prev.map((c) => (c.id === cat.id ? updated : c)));
    await persistCategory(updated);
    setFeedback(
      `"${cat.name}" is now ${updated.isActive ? "visible" : "hidden"} on the website.`
    );
  };

  const removeCategory = async (id: string) => {
    const res = await fetch(`/api/admin/categories?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setCategories((prev) => prev.filter((c) => c.id !== id));
      router.refresh();
      setFeedback("Category deleted.");
    }
  };

  return (
    <div className="max-w-3xl space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3 pb-5 hairline-b">
        <div>
          <h1 className="font-editorial text-3xl text-[var(--text-espresso)]">
            Categories
          </h1>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            Manage categories shown in the storefront header and shop filters.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowAddForm((prev) => !prev)}
          className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-burgundy)] px-5 py-2.5 text-xs uppercase tracking-[0.16em] text-[#FAF7F2]"
        >
          {showAddForm ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
          {showAddForm ? "Close" : "Add Category"}
        </button>
      </div>

      {feedback && (
        <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-cream)] px-4 py-3 text-xs text-[var(--text-espresso)]">
          {feedback}
        </div>
      )}

      {showAddForm && (
        <form
          onSubmit={handleAdd}
          className="space-y-4 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-card)] p-5"
        >
          <p className="text-xs uppercase tracking-[0.16em] text-[var(--text-umber)]">
            New Category
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            <input
              type="text"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="Category name (e.g., Resort Co-ords)"
              required
              className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-ivory)] px-3.5 py-2.5 text-sm focus:border-[var(--accent-burgundy)] focus:outline-none"
            />
            <input
              type="text"
              value={newDesc}
              onChange={(e) => setNewDesc(e.target.value)}
              placeholder="Short description (optional)"
              className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-ivory)] px-3.5 py-2.5 text-sm focus:border-[var(--accent-burgundy)] focus:outline-none"
            />
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative h-12 w-12 overflow-hidden rounded-full border border-[var(--border-hairline)] bg-[var(--bg-cream)]">
              <Image
                src={newImage}
                alt="Category cover preview"
                fill
                sizes="48px"
                className="object-cover object-top"
              />
            </div>
            <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[#FFFFFF] px-4 py-2 text-xs text-[var(--text-espresso)] hover:border-[var(--accent-burgundy)]">
              <ImagePlus className="h-3.5 w-3.5" />
              {uploadingImg ? "Uploading..." : "Change Cover Photo"}
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) =>
                  handleImageUpload(e.target.files?.[0], setNewImage)
                }
              />
            </label>
            <button
              type="submit"
              disabled={saving || uploadingImg}
              className="inline-flex items-center gap-2 rounded-full bg-[#241A15] px-5 py-2.5 text-xs uppercase tracking-[0.18em] text-[#FAF7F2] disabled:opacity-60"
            >
              <Check className="h-4 w-4" />
              {saving ? "Saving..." : "Save Category"}
            </button>
          </div>
        </form>
      )}

      <div className="space-y-3">
        {categories.map((cat) => {
          const isEditing = editingId === cat.id;
          return (
            <div
              key={cat.id}
              className="flex flex-col justify-between gap-3 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-card)] p-4 sm:flex-row sm:items-center"
            >
              <div className="flex min-w-0 flex-1 items-center gap-3">
                {cat.image && (
                  <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full bg-[var(--bg-cream)]">
                    <Image
                      src={cat.image}
                      alt={cat.name}
                      fill
                      sizes="48px"
                      className="object-cover object-top"
                    />
                  </div>
                )}
                {isEditing ? (
                  <div className="flex-1 space-y-2">
                    <input
                      type="text"
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      className="w-full rounded-lg border border-[var(--border-hairline)] bg-[#FFFFFF] px-3 py-1.5 text-sm"
                    />
                    <input
                      type="text"
                      value={editDesc}
                      onChange={(e) => setEditDesc(e.target.value)}
                      className="w-full rounded-lg border border-[var(--border-hairline)] bg-[#FFFFFF] px-3 py-1.5 text-xs"
                    />
                  </div>
                ) : (
                  <div className="min-w-0">
                    <h2 className="truncate font-editorial text-xl text-[var(--text-espresso)]">
                      {cat.name}
                    </h2>
                    <p className="truncate text-xs text-[var(--text-muted)]">
                      {cat.description}
                    </p>
                  </div>
                )}
              </div>

              <div className="flex items-center gap-2 self-end sm:self-center">
                {isEditing ? (
                  <>
                    <button
                      type="button"
                      onClick={() => saveEdit(cat)}
                      aria-label="Save category"
                      className="rounded-full bg-[var(--accent-burgundy)] p-2 text-[#FAF7F2]"
                    >
                      <Check className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingId(null)}
                      aria-label="Cancel edit"
                      className="rounded-full border border-[var(--border-hairline)] p-2"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => startEdit(cat)}
                      aria-label={`Edit ${cat.name}`}
                      className="rounded-full p-2 text-[var(--text-muted)] hover:bg-[var(--bg-cream)] hover:text-[var(--text-espresso)]"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleActive(cat)}
                      className={`rounded-full border px-3 py-1.5 text-[10px] uppercase tracking-[0.14em] ${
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
                      className="rounded-full p-2 text-[var(--text-muted)] hover:text-[var(--accent-burgundy)]"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
