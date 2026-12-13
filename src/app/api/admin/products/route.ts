import { NextResponse } from "next/server";
import {
  getCategories,
  getCollections,
  revalidateBoutiqueCache,
  upsertProduct,
} from "@/lib/services/boutique.service";
import type { MediaAsset, Product } from "@/types/boutique";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<Product>;
    if (!body.name || !body.categoryId || !body.priceInr) {
      return NextResponse.json(
        { error: "Name, category, and price are required." },
        { status: 400 }
      );
    }

    const [categories, collections] = await Promise.all([
      getCategories(false),
      getCollections(false),
    ]);

    const category = categories.find((c) => c.id === body.categoryId);
    const collection = collections.find((c) => c.id === body.collectionId);

    const now = new Date().toISOString();
    const id = body.id?.trim() || `prod-${Date.now()}`;
    const baseSlug = body.name
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, "")
      .trim()
      .replace(/\s+/g, "-");
    const slug = body.slug?.trim() || `${baseSlug}-${id.slice(-4)}`;

    const images: MediaAsset[] = Array.isArray(body.images)
      ? body.images
      : [];

    const product: Product = {
      id,
      name: body.name.trim(),
      slug,
      priceInr: Number(body.priceInr),
      categoryId: body.categoryId,
      categoryName: category?.name ?? body.categoryName ?? "Couture",
      collectionId: body.collectionId || undefined,
      collectionName: collection?.name || undefined,
      description: body.description?.trim() ?? "",
      fabricAndCraft: body.fabricAndCraft?.trim() ?? "",
      careInstructions: body.careInstructions?.trim() || "Dry clean only.",
      deliveryEstimate:
        body.deliveryEstimate?.trim() || "Made to order in 3–5 weeks",
      sizes:
        Array.isArray(body.sizes) && body.sizes.length > 0
          ? body.sizes
          : ["S", "M", "L", "Custom Fit"],
      availability: body.availability ?? "made_to_order",
      status: body.status ?? "draft",
      isFeatured: Boolean(body.isFeatured),
      isNewArrival: Boolean(body.isNewArrival),
      isBestseller: Boolean(body.isBestseller),
      isDesignerSelection: Boolean(body.isDesignerSelection),
      images,
      createdAt: body.createdAt ?? now,
      updatedAt: now,
    };

    const saved = await upsertProduct(product);
    revalidateBoutiqueCache();
    return NextResponse.json({ product: saved });
  } catch (err) {
    console.error("[Admin Products POST]", err);
    return NextResponse.json(
      { error: "Failed to save product." },
      { status: 500 }
    );
  }
}
