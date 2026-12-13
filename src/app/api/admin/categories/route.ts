import { NextResponse } from "next/server";
import {
  deleteCategoryById,
  revalidateBoutiqueCache,
  upsertCategory,
} from "@/lib/services/boutique.service";
import type { Category } from "@/types/boutique";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Category;
    if (!body.id || !body.name?.trim()) {
      return NextResponse.json(
        { error: "Category id and name are required." },
        { status: 400 }
      );
    }
    const saved = await upsertCategory(body);
    revalidateBoutiqueCache();
    return NextResponse.json({ category: saved });
  } catch (err) {
    console.error("[Admin Categories POST]", err);
    return NextResponse.json(
      { error: "Failed to save category." },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id")?.trim();
    if (!id) {
      return NextResponse.json(
        { error: "Category id is required." },
        { status: 400 }
      );
    }
    await deleteCategoryById(id);
    revalidateBoutiqueCache();
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[Admin Categories DELETE]", err);
    return NextResponse.json(
      { error: "Failed to delete category." },
      { status: 500 }
    );
  }
}
