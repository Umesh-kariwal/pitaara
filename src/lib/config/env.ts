/**
 * Server-side environment configuration placeholders.
 *
 * SECURITY BOUNDARY:
 * - Never import this file into Client Components ("use client").
 * - In Phase 2 (backend integration), Neon PostgreSQL and Cloudinary
 *   credentials will be read strictly from process.env on the server.
 * - Cloudinary API secrets must NEVER be exposed to the browser; client uploads
 *   will request short-lived signed parameters from an authenticated Route Handler.
 */

export function getServerEnv() {
  return {
    databaseUrl: process.env.DATABASE_URL ?? "",
    cloudinaryCloudName: process.env.CLOUDINARY_CLOUD_NAME ?? "",
    cloudinaryApiKey: process.env.CLOUDINARY_API_KEY ?? "",
    cloudinaryApiSecret: process.env.CLOUDINARY_API_SECRET ?? "",
    adminSessionSecret: process.env.ADMIN_SESSION_SECRET ?? "",
  } as const;
}

export const PUBLIC_CONFIG = {
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "+91 73004 07899",
  whatsappUrl:
    process.env.NEXT_PUBLIC_WHATSAPP_URL ??
    "https://api.whatsapp.com/send?phone=917300407899",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://pitaarabypreet.com",
} as const;
