import type { MediaAsset } from "@/types/boutique";

/**
 * Media & Cloudinary Architecture Boundary (Phase 1)
 * ---------------------------------------------------------------------------
 * - Validates image MIME types and file size before previewing.
 * - Does NOT fake Cloudinary uploads or expose any API secret.
 * - Phase 2 Production Contract:
 *   1. Client requests signed upload params from POST /api/admin/media/sign.
 *   2. Client uploads directly to Cloudinary over HTTPS.
 *   3. Server persists { cloudinaryPublicId, url, width, height } in Neon DB.
 *   4. Permanent product deletion records an audit/deletion job, checks
 *      reference counts so shared assets are never deleted, and performs
 *      idempotent server-side Cloudinary destruction with retry handling.
 */

export const ACCEPTED_IMAGE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
] as const;

export const MAX_IMAGE_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB

export interface ImageValidationResult {
  valid: boolean;
  error?: string;
}

export function validateImageFile(file: File): ImageValidationResult {
  if (
    !ACCEPTED_IMAGE_TYPES.includes(
      file.type as (typeof ACCEPTED_IMAGE_TYPES)[number]
    )
  ) {
    return {
      valid: false,
      error: `"${file.name}" is not a supported format. Please upload JPG, PNG, WebP, or AVIF.`,
    };
  }

  if (file.size > MAX_IMAGE_SIZE_BYTES) {
    return {
      valid: false,
      error: `"${file.name}" exceeds the 10 MB limit. Please choose a smaller photo.`,
    };
  }

  return { valid: true };
}

export function createLocalPreviewAsset(
  file: File,
  order: number,
  isCover = false
): MediaAsset {
  const objectUrl = URL.createObjectURL(file);
  return {
    id: `local-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    url: objectUrl,
    alt: file.name.replace(/\.[^/.]+$/, "").replace(/[-_]/g, " "),
    isCover,
    order,
  };
}
