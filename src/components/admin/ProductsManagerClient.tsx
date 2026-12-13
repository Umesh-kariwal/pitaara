"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Pencil, Plus, Search, Star, Trash2 } from "lucide-react";
import { formatInr } from "@/lib/utils/format";
import type { Product } from "@/types/boutique";

interface ProductsManagerClientProps {
  initialProducts: Product[];
}

export function ProductsManagerClient({
  initialProducts,
}: ProductsManagerClientProps) {
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "published" | "draft">("all");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [page, setPage] = useState(1);
  const [deleteTarget, setDeleteTarget] = useState<Product | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  const PAGE_SIZE = 15;

  const categoryNames = useMemo(
    () => Array.from(new Set(products.map((p) => p.categoryName))).sort(),
    [products]
  );

  const filtered = useMemo(() => {
    return products.filter((p) => {
      if (statusFilter !== "all" && p.status !== statusFilter) return false;
      if (categoryFilter !== "all" && p.categoryName !== categoryFilter) return false;
      if (search.trim()) {
        const q = search.trim().toLowerCase();
        return (
          p.name.toLowerCase().includes(q) ||
          p.categoryName.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [products, search, statusFilter, categoryFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pagedProducts = filtered.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  const toggleFeatured = async (id: string) => {
    const target = products.find((p) => p.id === id);
    if (!target) return;
    const updated = { ...target, isFeatured: !target.isFeatured };
    setProducts((prev) => prev.map((p) => (p.id === id ? updated : p)));
    await fetch("/api/admin/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updated),
    });
    router.refresh();
    setFeedback(`"${target.name}" featured status saved.`);
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    const removedName = deleteTarget.name;
    const removedId = deleteTarget.id;
    const res = await fetch(
      `/api/admin/products/${encodeURIComponent(removedId)}`,
      { method: "DELETE" }
    );
    if (res.ok) {
      setProducts((prev) => prev.filter((p) => p.id !== removedId));
      setDeleteTarget(null);
      router.refresh();
      setFeedback(`"${removedName}" deleted from Neon PostgreSQL.`);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 pb-5 hairline-b sm:flex-row sm:items-center">
        <div>
          <h1 className="font-editorial text-3xl text-[var(--text-espresso)]">
            Outfits &amp; Products
          </h1>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            Add new creations, update prices, or toggle featured pieces.
          </p>
        </div>

        <Link
          href="/admin/products/new"
          className="inline-flex items-center justify-center gap-2 bg-[var(--accent-burgundy)] px-5 py-3 text-xs uppercase tracking-[0.18em] text-[#FAF7F2] hover:bg-[var(--accent-burgundy-hover)]"
        >
          <Plus className="h-4 w-4" strokeWidth={1.5} />
          Add Outfit
        </Link>
      </div>

      {feedback && (
        <div className="border border-[var(--border-hairline)] bg-[var(--bg-cream)] px-4 py-3 text-xs text-[var(--text-espresso)]">
          {feedback}
        </div>
      )}

      {/* Search & Status Tabs */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-sm">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]"
            strokeWidth={1.5}
          />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search outfits..."
            className="w-full border border-[var(--border-hairline)] bg-[var(--bg-card)] py-2.5 pl-9 pr-3 text-sm focus:border-[var(--accent-burgundy)] focus:outline-none"
          />
        </div>

        <div className="flex gap-2">
          {(["all", "published", "draft"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => {
                setStatusFilter(tab);
                setPage(1);
              }}
              className={`border px-3.5 py-2 text-xs uppercase tracking-[0.14em] ${
                statusFilter === tab
                  ? "border-[var(--accent-burgundy)] bg-[var(--accent-burgundy)] text-[#FAF7F2]"
                  : "border-[var(--border-hairline)] bg-[var(--bg-card)] text-[var(--text-umber)]"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Category Filter Pills (Organizes 130+ Outfits Cleanly) */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <button
          type="button"
          onClick={() => {
            setCategoryFilter("all");
            setPage(1);
          }}
          className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs ${
            categoryFilter === "all"
              ? "border-[#241A15] bg-[#241A15] text-[#FAF7F2]"
              : "border-[var(--border-hairline)] bg-[#FFFFFF] text-[var(--text-umber)]"
          }`}
        >
          All Categories ({products.length})
        </button>
        {categoryNames.map((catName) => (
          <button
            key={catName}
            type="button"
            onClick={() => {
              setCategoryFilter(catName);
              setPage(1);
            }}
            className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs ${
              categoryFilter === catName
                ? "border-[var(--accent-burgundy)] bg-[var(--accent-burgundy)] text-[#FAF7F2]"
                : "border-[var(--border-hairline)] bg-[#FFFFFF] text-[var(--text-umber)]"
            }`}
          >
            {catName}
          </button>
        ))}
      </div>

      {/* Product List (Paginated 15 per page — No Infinite Scroll Mess) */}
      <div className="space-y-3">
        {pagedProducts.map((product) => {
          const cover =
            product.images.find((i) => i.isCover) ?? product.images[0];
          return (
            <div
              key={product.id}
              className="flex flex-col justify-between gap-4 border border-[var(--border-hairline)] bg-[var(--bg-card)] p-4 sm:flex-row sm:items-center"
            >
              <div className="flex items-center gap-4">
                <div className="relative h-20 w-16 shrink-0 overflow-hidden bg-[var(--bg-cream)]">
                  {cover && (
                    <Image
                      src={cover.url}
                      alt={product.name}
                      fill
                      sizes="64px"
                      className="object-cover object-top"
                    />
                  )}
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                      {product.categoryName}
                    </span>
                    <span
                      className={`px-2 py-0.5 text-[10px] uppercase tracking-[0.14em] ${
                        product.status === "published"
                          ? "bg-[var(--bg-cream)] text-[var(--text-espresso)]"
                          : "bg-[var(--bg-parchment)] text-[var(--text-umber)]"
                      }`}
                    >
                      {product.status}
                    </span>
                  </div>
                  <h2 className="mt-1 font-editorial text-xl text-[var(--text-espresso)]">
                    {product.name}
                  </h2>
                  <p className="text-sm font-medium text-[var(--text-umber)]">
                    {formatInr(product.priceInr)}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 self-end sm:self-center">
                <button
                  type="button"
                  onClick={() => toggleFeatured(product.id)}
                  title="Toggle Featured"
                  className={`inline-flex items-center gap-1.5 border px-3 py-2 text-xs ${
                    product.isFeatured
                      ? "border-[var(--accent-gold)] bg-[var(--bg-cream)] text-[var(--accent-burgundy)]"
                      : "border-[var(--border-hairline)] text-[var(--text-muted)]"
                  }`}
                >
                  <Star className="h-3.5 w-3.5" strokeWidth={1.5} />
                  {product.isFeatured ? "Featured" : "Feature"}
                </button>

                <Link
                  href={`/admin/products/${product.id}`}
                  className="inline-flex items-center gap-1.5 border border-[var(--border-hairline)] px-3 py-2 text-xs text-[var(--text-espresso)] hover:border-[var(--text-espresso)]"
                >
                  <Pencil className="h-3.5 w-3.5" strokeWidth={1.5} />
                  Edit
                </Link>

                <button
                  type="button"
                  onClick={() => setDeleteTarget(product)}
                  aria-label={`Delete ${product.name}`}
                  className="border border-[var(--border-hairline)] p-2 text-[var(--text-muted)] hover:border-[var(--accent-burgundy)] hover:text-[var(--accent-burgundy)]"
                >
                  <Trash2 className="h-4 w-4" strokeWidth={1.5} />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Clean Pagination Controls */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between border-t border-[var(--border-hairline)] pt-4 text-xs text-[var(--text-umber)]">
          <span>
            Page {safePage} of {totalPages} ({filtered.length} outfits)
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="rounded-full border border-[var(--border-hairline)] bg-[#FFFFFF] px-4 py-1.5 text-xs disabled:opacity-40"
            >
              Previous
            </button>
            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="rounded-full border border-[var(--border-hairline)] bg-[#FFFFFF] px-4 py-1.5 text-xs disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
      )}

      {/* Confirmation Modal before Destructive Delete */}
      {deleteTarget && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#241A15]/45 p-4"
        >
          <div className="w-full max-w-md border border-[var(--border-hairline)] bg-[var(--bg-ivory)] p-6 shadow-xl">
            <h3 className="font-editorial text-2xl text-[var(--text-espresso)]">
              Remove Outfit?
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-umber)]">
              Are you sure you want to delete{" "}
              <span className="font-medium text-[var(--text-espresso)]">
                {deleteTarget.name}
              </span>
              ? This action cannot be undone.
            </p>
            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="flex-1 border border-[var(--border-hairline)] py-2.5 text-xs uppercase tracking-[0.16em]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmDelete}
                className="flex-1 bg-[var(--accent-burgundy)] py-2.5 text-xs uppercase tracking-[0.16em] text-[#FAF7F2]"
              >
                Confirm Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
