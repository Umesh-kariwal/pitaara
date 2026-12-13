import { NextResponse } from "next/server";
import {
  deleteCollectionById,
  revalidateBoutiqueCache,
  upsertCollection,
} from "@/lib/services/boutique.service";
import type { Collection } from "@/types/boutique";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Collection;
    if (!body.id || !body.name?.trim()) {
      return NextResponse.json(
        { error: "Collection id and name are required." },
        { status: 400 }
      );
    }
    const saved = await upsertCollection(body);
    revalidateBoutiqueCache();
    return NextResponse.json({ collection: saved });
  } catch (err) {
    console.error("[Admin Collections POST]", err);
    return NextResponse.json(
      { error: "Failed to save collection." },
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
        { error: "Collection id is required." },
        { status: 400 }
      );
    }
    await deleteCollectionById(id);
    revalidateBoutiqueCache();
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[Admin Collections DELETE]", err);
    return NextResponse.json(
      { error: "Failed to delete collection." },
      { status: 500 }
    );
  }
}
