import { NextResponse } from "next/server";
import { getPublishedProducts } from "@/lib/services/boutique.service";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q")?.trim() ?? "";

  const products = await getPublishedProducts({
    search: q || undefined,
    sort: "featured",
  });

  const results = products.slice(0, 8).map((p) => ({
    id: p.id,
    slug: p.slug,
    name: p.name,
    categoryName: p.categoryName,
    priceInr: p.priceInr,
    image: (p.images.find((i) => i.isCover) ?? p.images[0])?.url ?? "",
  }));

  return NextResponse.json({ results });
}
