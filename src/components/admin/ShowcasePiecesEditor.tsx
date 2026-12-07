"use client";

import { useState } from "react";
import Image from "next/image";
import { ImagePlus, Plus, Trash2 } from "lucide-react";
import { validateImageFile } from "@/lib/services/media.service";

export interface ShowcasePieceDraft {
  id: string;
  name: string;
  priceInr: number;
  imagePreview?: string;
}

export function ShowcasePiecesEditor() {
  const [frontPreview, setFrontPreview] = useState<string | null>(null);
  const [backPreview, setBackPreview] = useState<string | null>(null);
  const [pieces, setPieces] = useState<ShowcasePieceDraft[]>([
    { id: "p-1", name: "Main Outfit / Lehenga / Saree", priceInr: 45000 },
    { id: "p-2", name: "Blouse / Choli / Kurti", priceInr: 12000 },
    { id: "p-3", name: "Dupatta / Veil / Petticoat", priceInr: 8000 },
  ]);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const handleImagePick = async (
    file: File | undefined,
    onSuccess: (url: string) => void
  ) => {
    if (!file) return;
    const check = validateImageFile(file);
    if (!check.valid) {
      setUploadError(check.error ?? "Invalid image");
      return;
    }
    setUploadError(null);
    try {
      const form = new FormData();
      form.append("file", file);
      form.append("folder", "pitaara/hangers");
      const res = await fetch("/api/upload", { method: "POST", body: form });
      if (res.ok) {
        const data = (await res.json()) as { url: string };
        onSuccess(data.url);
        return;
      }
      const errBody = (await res.json().catch(() => ({}))) as { error?: string };
      setUploadError(errBody.error || "Upload failed.");
    } catch {
      onSuccess(URL.createObjectURL(file));
    }
  };

  const addPiece = () => {
    if (pieces.length >= 3) return;
    setPieces((prev) => [
      ...prev,
      { id: `p-${Date.now()}`, name: "", priceInr: 5000 },
    ]);
  };

  const removePiece = (id: string) => {
    setPieces((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-card)] p-5 sm:p-7">
      <h2 className="font-editorial text-2xl text-[var(--text-espresso)]">
        4. Interactive Showcase &amp; Hanger Pieces (Optional)
      </h2>
      <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
        Upload pure white or transparent-background photos so the model and
        individual pieces hang cleanly on <strong>The Rail</strong> without
        background boxes.
      </p>

      {uploadError && (
        <p className="mt-3 text-xs text-[var(--accent-burgundy)]">
          {uploadError}
        </p>
      )}

      {/* Front & Back Model Cutouts */}
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        {[
          {
            label: "Model Front View (White BG)",
            preview: frontPreview,
            setPreview: setFrontPreview,
          },
          {
            label: "Model Back View (White BG)",
            preview: backPreview,
            setPreview: setBackPreview,
          },
        ].map((slot) => (
          <label
            key={slot.label}
            className="flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-[var(--border-hairline)] bg-[#FFFFFF] p-4 text-center hover:border-[var(--accent-burgundy)]"
          >
            {slot.preview ? (
              <div className="relative aspect-[3/4] w-28 overflow-hidden">
                <Image
                  src={slot.preview}
                  alt={slot.label}
                  fill
                  unoptimized
                  className="object-contain mix-blend-multiply"
                />
              </div>
            ) : (
              <ImagePlus
                className="mb-2 h-6 w-6 text-[var(--accent-burgundy)]"
                strokeWidth={1.5}
              />
            )}
            <span className="mt-1 text-xs font-medium text-[var(--text-espresso)]">
              {slot.label}
            </span>
            <span className="text-[10px] text-[var(--text-muted)]">
              Tap to upload
            </span>
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="hidden"
              onChange={(e) =>
                handleImagePick(e.target.files?.[0], slot.setPreview)
              }
            />
          </label>
        ))}
      </div>

      {/* Individual Hanger Pieces */}
      <div className="mt-6 space-y-3">
        <div className="flex items-center justify-between">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-[var(--text-umber)]">
            Pieces Hanging on Right Rail (Max 3)
          </p>
          {pieces.length < 3 && (
            <button
              type="button"
              onClick={addPiece}
              className="inline-flex items-center gap-1 rounded-full bg-[var(--bg-cream)] px-3 py-1 text-xs font-medium text-[var(--accent-burgundy)]"
            >
              <Plus className="h-3.5 w-3.5" /> Add Piece
            </button>
          )}
        </div>

        {pieces.map((piece, idx) => (
          <div
            key={piece.id}
            className="grid items-center gap-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-ivory)] p-3 sm:grid-cols-12"
          >
            <label className="flex cursor-pointer items-center justify-center rounded-lg border border-dashed border-[var(--border-hairline)] bg-[#FFFFFF] p-2 sm:col-span-3">
              {piece.imagePreview ? (
                <div className="relative aspect-[3/4] w-14">
                  <Image
                    src={piece.imagePreview}
                    alt={piece.name || `Piece ${idx + 1}`}
                    fill
                    unoptimized
                    className="object-contain mix-blend-multiply"
                  />
                </div>
              ) : (
                <span className="text-[10px] text-[var(--text-muted)]">
                  + Hanger Photo
                </span>
              )}
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                className="hidden"
                onChange={(e) =>
                  handleImagePick(e.target.files?.[0], (url) => {
                    setPieces((prev) =>
                      prev.map((p) =>
                        p.id === piece.id ? { ...p, imagePreview: url } : p
                      )
                    );
                  })
                }
              />
            </label>

            <div className="sm:col-span-5">
              <input
                type="text"
                value={piece.name}
                onChange={(e) =>
                  setPieces((prev) =>
                    prev.map((p) =>
                      p.id === piece.id ? { ...p, name: e.target.value } : p
                    )
                  )
                }
                placeholder="Piece name (e.g., Zardozi Choli)"
                className="w-full rounded-lg border border-[var(--border-hairline)] bg-[#FFFFFF] px-3 py-2 text-xs focus:border-[var(--accent-burgundy)] focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-2 sm:col-span-4">
              <input
                type="number"
                value={piece.priceInr}
                onChange={(e) =>
                  setPieces((prev) =>
                    prev.map((p) =>
                      p.id === piece.id
                        ? { ...p, priceInr: Number(e.target.value) || 0 }
                        : p
                    )
                  )
                }
                placeholder="Price ₹"
                className="w-full rounded-lg border border-[var(--border-hairline)] bg-[#FFFFFF] px-3 py-2 text-xs focus:border-[var(--accent-burgundy)] focus:outline-none"
              />
              {pieces.length > 1 && (
                <button
                  type="button"
                  onClick={() => removePiece(piece.id)}
                  aria-label="Remove piece"
                  className="p-1.5 text-[var(--text-muted)] hover:text-[var(--accent-burgundy)]"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
