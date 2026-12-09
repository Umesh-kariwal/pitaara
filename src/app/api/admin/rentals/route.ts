import { NextResponse } from "next/server";
import {
  deleteRentalItemById,
  upsertRentalItem,
} from "@/lib/services/boutique.service";
import type { RentalItem } from "@/types/boutique";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as RentalItem;
    if (!body.id || !body.name?.trim()) {
      return NextResponse.json(
        { error: "Rental id and name are required." },
        { status: 400 }
      );
    }
    const saved = await upsertRentalItem(body);
    return NextResponse.json({ rental: saved });
  } catch (err) {
    console.error("[Admin Rentals POST]", err);
    return NextResponse.json(
      { error: "Failed to save rental item." },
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
        { error: "Rental id is required." },
        { status: 400 }
      );
    }
    await deleteRentalItemById(id);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[Admin Rentals DELETE]", err);
    return NextResponse.json(
      { error: "Failed to delete rental item." },
      { status: 500 }
    );
  }
}
