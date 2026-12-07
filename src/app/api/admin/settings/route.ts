import { NextResponse } from "next/server";
import { saveBrandSettings } from "@/lib/services/boutique.service";
import type { BrandSettings } from "@/types/boutique";

export async function PUT(request: Request) {
  try {
    const body = (await request.json()) as BrandSettings;
    const saved = await saveBrandSettings(body);
    return NextResponse.json({ settings: saved });
  } catch (err) {
    console.error("[Admin Settings PUT]", err);
    return NextResponse.json(
      { error: "Failed to save brand settings." },
      { status: 500 }
    );
  }
}
