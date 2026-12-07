import type { MetadataRoute } from "next";
import { PUBLIC_CONFIG } from "@/lib/config/env";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/admin/"],
      },
    ],
    sitemap: `${PUBLIC_CONFIG.siteUrl}/sitemap.xml`,
  };
}
