import { NextResponse } from "next/server";
import {
  deleteProductById,
  revalidateBoutiqueCache,
} from "@/lib/services/boutique.service";

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    await deleteProductById(id);
    revalidateBoutiqueCache();
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[Admin Product DELETE]", err);
    return NextResponse.json(
      { error: "Failed to delete product." },
      { status: 500 }
    );
  }
}
