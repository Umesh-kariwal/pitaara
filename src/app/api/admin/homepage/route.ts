import { NextResponse } from "next/server";
import {
  revalidateBoutiqueCache,
  saveHomepageConfig,
} from "@/lib/services/boutique.service";
import type { HomepageConfig } from "@/types/boutique";

export async function PUT(request: Request) {
  try {
    const body = (await request.json()) as HomepageConfig;
    const saved = await saveHomepageConfig(body);
    revalidateBoutiqueCache();
    return NextResponse.json({ config: saved });
  } catch (err) {
    console.error("[Admin Homepage PUT]", err);
    return NextResponse.json(
      { error: "Failed to save homepage settings." },
      { status: 500 }
    );
  }
}
