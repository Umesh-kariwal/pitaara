"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, Check } from "lucide-react";
import { MediaUploader } from "@/components/admin/MediaUploader";
import { ShowcasePiecesEditor } from "@/components/admin/ShowcasePiecesEditor";
import {
  productFormSchema,
  type ProductFormValues,
} from "@/lib/validation/schemas";
import type {
  Category,
  Collection,
  MediaAsset,
  Product,
  PublishStatus,
} from "@/types/boutique";

const STANDARD_SIZES = ["XS", "S", "M", "L", "XL", "Free Size", "Custom Fit"];

interface ProductFormProps {
  initialProduct?: Product | null;
  categories: Category[];
  collections: Collection[];
}

export function ProductForm({
  initialProduct,
  categories,
  collections,
}: ProductFormProps) {
  const router = useRouter();
  const [images, setImages] = useState<MediaAsset[]>(
    initialProduct?.images ?? []
  );
  const [savedNotice, setSavedNotice] = useState<string | null>(null);
  const [imageError, setImageError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<ProductFormValues>({
    resolver: zodResolver(productFormSchema),
    defaultValues: {
      name: initialProduct?.name ?? "",
      priceInr: initialProduct?.priceInr ?? 45000,
      categoryId: initialProduct?.categoryId ?? categories[0]?.id ?? "",
      collectionId: initialProduct?.collectionId ?? "",
      description: initialProduct?.description ?? "",
      fabricAndCraft: initialProduct?.fabricAndCraft ?? "",
      careInstructions: initialProduct?.careInstructions ?? "Dry clean only.",
      deliveryEstimate:
        initialProduct?.deliveryEstimate ?? "Made to order in 3–5 weeks",
      sizes: initialProduct?.sizes ?? ["S", "M", "L", "Custom Fit"],
      availability: initialProduct?.availability ?? "made_to_order",
      status: initialProduct?.status ?? "draft",
      isFeatured: initialProduct?.isFeatured ?? false,
      isNewArrival: initialProduct?.isNewArrival ?? true,
      isBestseller: initialProduct?.isBestseller ?? false,
    },
  });

  const selectedSizes = watch("sizes");
  const isFeatured = watch("isFeatured");

  const toggleSize = (size: string) => {
    const next = selectedSizes.includes(size)
      ? selectedSizes.filter((s) => s !== size)
      : [...selectedSizes, size];
    setValue("sizes", next, { shouldValidate: true });
  };

  const submitWithStatus = (targetStatus: PublishStatus) => {
    setValue("status", targetStatus);
    handleSubmit(async (values) => {
      if (images.length === 0) {
        setImageError("Please add at least one photo of the outfit.");
        return;
      }
      setImageError(null);
      setIsSaving(true);
      try {
        const res = await fetch("/api/admin/products", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            id: initialProduct?.id,
            slug: initialProduct?.slug,
            createdAt: initialProduct?.createdAt,
            ...values,
            status: targetStatus,
            images,
          }),
        });
        const data = (await res.json()) as { error?: string; product?: Product };
        if (!res.ok) {
          setImageError(data.error || "Could not save outfit.");
          setIsSaving(false);
          return;
        }
        setSavedNotice(
          targetStatus === "published"
            ? `"${values.name}" is now live on the PITAARA storefront!`
            : `"${values.name}" saved as a draft in Neon PostgreSQL.`
        );
        router.refresh();
      } catch {
        setImageError("Network error while saving.");
      } finally {
        setIsSaving(false);
      }
    })();
  };

  return (
    <div className="max-w-3xl space-y-6">
      <div className="flex items-center justify-between gap-4 pb-5 hairline-b">
        <div>
          <Link
            href="/admin/products"
            className="mb-2 inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-[var(--text-muted)] hover:text-[var(--text-espresso)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Products
          </Link>
          <h1 className="font-editorial text-3xl text-[var(--text-espresso)]">
            {initialProduct ? "Edit Outfit" : "Add New Outfit"}
          </h1>
        </div>
      </div>

      {savedNotice && (
        <div
          role="status"
          className="flex items-start gap-3 border border-[var(--accent-burgundy)]/30 bg-[var(--bg-cream)] p-4 text-sm text-[var(--text-espresso)]"
        >
          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-burgundy)]" />
          <span>{savedNotice}</span>
        </div>
      )}

      <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
        {/* SECTION 1: Essentials */}
        <section className="border border-[var(--border-hairline)] bg-[var(--bg-card)] p-5 sm:p-7">
          <h2 className="font-editorial text-2xl text-[var(--text-espresso)]">
            1. Outfit Essentials
          </h2>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            The name, price, and category customers see first.
          </p>

          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-xs uppercase tracking-[0.15em] text-[var(--text-umber)]">
                Outfit Name *
              </label>
              <input
                type="text"
                {...register("name")}
                placeholder="e.g., Mehrunisa Wine Zardozi Lehenga"
                className="w-full border border-[var(--border-hairline)] bg-[var(--bg-ivory)] px-3.5 py-2.5 text-sm focus:border-[var(--accent-burgundy)] focus:outline-none"
              />
              {errors.name && (
                <p className="mt-1 text-xs text-[var(--accent-burgundy)]">
                  {errors.name.message}
                </p>
              )}
            </div>

            <div>
              <label className="mb-1.5 block text-xs uppercase tracking-[0.15em] text-[var(--text-umber)]">
                Price (INR ₹) *
              </label>
              <input
                type="number"
                {...register("priceInr", { valueAsNumber: true })}
                className="w-full border border-[var(--border-hairline)] bg-[var(--bg-ivory)] px-3.5 py-2.5 text-sm focus:border-[var(--accent-burgundy)] focus:outline-none"
              />
              {errors.priceInr && (
                <p className="mt-1 text-xs text-[var(--accent-burgundy)]">
                  {errors.priceInr.message}
                </p>
              )}
            </div>

            <div>
              <label className="mb-1.5 block text-xs uppercase tracking-[0.15em] text-[var(--text-umber)]">
                Category *
              </label>
              <select
                {...register("categoryId")}
                className="w-full border border-[var(--border-hairline)] bg-[var(--bg-ivory)] px-3.5 py-2.5 text-sm focus:border-[var(--accent-burgundy)] focus:outline-none"
              >
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-xs uppercase tracking-[0.15em] text-[var(--text-umber)]">
                Collection (Optional)
              </label>
              <select
                {...register("collectionId")}
                className="w-full border border-[var(--border-hairline)] bg-[var(--bg-ivory)] px-3.5 py-2.5 text-sm focus:border-[var(--accent-burgundy)] focus:outline-none"
              >
                <option value="">None</option>
                {collections.map((col) => (
                  <option key={col.id} value={col.id}>
                    {col.name} — {col.subtitle}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </section>

        {/* SECTION 2: Photography */}
        <section className="border border-[var(--border-hairline)] bg-[var(--bg-card)] p-5 sm:p-7">
          <h2 className="font-editorial text-2xl text-[var(--text-espresso)]">
            2. Photos &amp; Cover Image
          </h2>
          <p className="mt-1 mb-5 text-xs text-[var(--text-muted)]">
            Upload multiple angles. Tap &ldquo;Cover&rdquo; to choose the main
            image shown in the shop.
          </p>

          <MediaUploader
            images={images}
            onChange={(next) => {
              setImages(next);
              if (next.length > 0) setImageError(null);
            }}
          />
          {imageError && (
            <p className="mt-2 text-xs text-[var(--accent-burgundy)]">
              {imageError}
            </p>
          )}
        </section>

        {/* SECTION 3: Story, Fabric & Sizing */}
        <section className="border border-[var(--border-hairline)] bg-[var(--bg-card)] p-5 sm:p-7">
          <h2 className="font-editorial text-2xl text-[var(--text-espresso)]">
            3. Story, Fabric &amp; Sizing
          </h2>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            Help clients understand the textile, embroidery, and available sizes.
          </p>

          <div className="mt-5 space-y-5">
            <div>
              <label className="mb-1.5 block text-xs uppercase tracking-[0.15em] text-[var(--text-umber)]">
                Outfit Description *
              </label>
              <textarea
                rows={4}
                {...register("description")}
                placeholder="Describe the silhouette, colour, dupatta, and occasion..."
                className="w-full border border-[var(--border-hairline)] bg-[var(--bg-ivory)] px-3.5 py-2.5 text-sm focus:border-[var(--accent-burgundy)] focus:outline-none"
              />
              {errors.description && (
                <p className="mt-1 text-xs text-[var(--accent-burgundy)]">
                  {errors.description.message}
                </p>
              )}
            </div>

            <div>
              <label className="mb-1.5 block text-xs uppercase tracking-[0.15em] text-[var(--text-umber)]">
                Fabric &amp; Craftsmanship *
              </label>
              <input
                type="text"
                {...register("fabricAndCraft")}
                placeholder="e.g., Pure Mulberry Raw Silk • Hand-embroidered antique zardozi"
                className="w-full border border-[var(--border-hairline)] bg-[var(--bg-ivory)] px-3.5 py-2.5 text-sm focus:border-[var(--accent-burgundy)] focus:outline-none"
              />
              {errors.fabricAndCraft && (
                <p className="mt-1 text-xs text-[var(--accent-burgundy)]">
                  {errors.fabricAndCraft.message}
                </p>
              )}
            </div>

            <div>
              <label className="mb-1.5 block text-xs uppercase tracking-[0.15em] text-[var(--text-umber)]">
                Delivery Estimate
              </label>
              <input
                type="text"
                {...register("deliveryEstimate")}
                className="w-full border border-[var(--border-hairline)] bg-[var(--bg-ivory)] px-3.5 py-2.5 text-sm focus:border-[var(--accent-burgundy)] focus:outline-none"
              />
            </div>

            <div>
              <span className="mb-2 block text-xs uppercase tracking-[0.15em] text-[var(--text-umber)]">
                Available Sizes *
              </span>
              <div className="flex flex-wrap gap-2">
                {STANDARD_SIZES.map((size) => {
                  const active = selectedSizes.includes(size);
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => toggleSize(size)}
                      className={`border px-3.5 py-2 text-xs transition-colors ${
                        active
                          ? "border-[var(--accent-burgundy)] bg-[var(--accent-burgundy)] text-[#FAF7F2]"
                          : "border-[var(--border-hairline)] bg-[var(--bg-ivory)] text-[var(--text-espresso)]"
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
              {errors.sizes && (
                <p className="mt-1 text-xs text-[var(--accent-burgundy)]">
                  {errors.sizes.message}
                </p>
              )}
            </div>
          </div>
        </section>

        <ShowcasePiecesEditor />

        {/* SECTION 5: Availability & Publishing */}
        <section className="border border-[var(--border-hairline)] bg-[var(--bg-card)] p-5 sm:p-7">
          <h2 className="font-editorial text-2xl text-[var(--text-espresso)]">
            5. Availability &amp; Publishing
          </h2>

          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs uppercase tracking-[0.15em] text-[var(--text-umber)]">
                Availability
              </label>
              <select
                {...register("availability")}
                className="w-full border border-[var(--border-hairline)] bg-[var(--bg-ivory)] px-3.5 py-2.5 text-sm focus:border-[var(--accent-burgundy)] focus:outline-none"
              >
                <option value="in_stock">Ready to Ship</option>
                <option value="made_to_order">Made to Order</option>
                <option value="low_stock">Limited Piece</option>
                <option value="sold_out">Sold Out / Archive</option>
              </select>
            </div>

            <div className="flex items-center justify-between border border-[var(--border-hairline)] bg-[var(--bg-ivory)] px-4 py-3">
              <div>
                <p className="text-sm font-medium text-[var(--text-espresso)]">
                  Feature on Homepage
                </p>
                <p className="text-xs text-[var(--text-muted)]">
                  Highlight in curated selections
                </p>
              </div>
              <input
                type="checkbox"
                checked={isFeatured}
                onChange={(e) => setValue("isFeatured", e.target.checked)}
                aria-label="Feature on Homepage"
                className="h-5 w-5 accent-[var(--accent-burgundy)]"
              />
            </div>
          </div>

          <div className="mt-7 flex flex-col gap-3 pt-5 hairline-t sm:flex-row">
            <button
              type="button"
              disabled={isSaving}
              onClick={() => submitWithStatus("draft")}
              className="flex-1 border border-[var(--text-espresso)] py-3.5 text-xs uppercase tracking-[0.18em] text-[var(--text-espresso)] hover:bg-[var(--bg-cream)] disabled:opacity-50"
            >
              {isSaving ? "Saving..." : "Save as Draft"}
            </button>
            <button
              type="button"
              disabled={isSaving}
              onClick={() => submitWithStatus("published")}
              className="flex-1 bg-[var(--accent-burgundy)] py-3.5 text-xs uppercase tracking-[0.18em] text-[#FAF7F2] hover:bg-[var(--accent-burgundy-hover)] disabled:opacity-50"
            >
              {isSaving ? "Publishing..." : "Publish Outfit"}
            </button>
          </div>
        </section>
      </form>
    </div>
  );
}
