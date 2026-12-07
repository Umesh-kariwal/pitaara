"use client";

import { useRef, useState, type DragEvent } from "react";
import Image from "next/image";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  ImagePlus,
  Star,
  Trash2,
} from "lucide-react";
import {
  createLocalPreviewAsset,
  validateImageFile,
} from "@/lib/services/media.service";
import type { MediaAsset } from "@/types/boutique";

interface MediaUploaderProps {
  images: MediaAsset[];
  onChange: (nextImages: MediaAsset[]) => void;
}

export function MediaUploader({ images, onChange }: MediaUploaderProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleFiles = async (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    setErrorMessage(null);

    const newAssets: MediaAsset[] = [];
    setUploadProgress(20);

    for (let i = 0; i < fileList.length; i += 1) {
      const file = fileList[i];
      const validation = validateImageFile(file);
      if (!validation.valid) {
        setErrorMessage(validation.error ?? "Could not add image.");
        continue;
      }

      try {
        const form = new FormData();
        form.append("file", file);
        form.append("folder", "pitaara/products");
        const res = await fetch("/api/upload", { method: "POST", body: form });
        if (res.ok) {
          const data = (await res.json()) as { url: string };
          newAssets.push({
            id: `cloud-${Date.now()}-${i}`,
            url: data.url,
            alt: file.name.replace(/\.[^.]+$/, ""),
            isCover: images.length === 0 && newAssets.length === 0,
            order: images.length + newAssets.length + 1,
          });
          continue;
        }
        const errBody = (await res.json().catch(() => ({}))) as { error?: string };
        setErrorMessage(errBody.error || "Upload failed. Check Cloudinary config.");
      } catch {
        newAssets.push(
          createLocalPreviewAsset(
            file,
            images.length + newAssets.length + 1,
            images.length === 0 && newAssets.length === 0
          )
        );
      }
    }

    setUploadProgress(100);
    if (newAssets.length > 0) {
      onChange([...images, ...newAssets]);
    }
    setTimeout(() => setUploadProgress(null), 350);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    handleFiles(e.dataTransfer.files);
  };

  const setCover = (id: string) => {
    onChange(
      images.map((img) => ({
        ...img,
        isCover: img.id === id,
      }))
    );
  };

  const moveImage = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= images.length) return;
    const copy = [...images];
    const [item] = copy.splice(index, 1);
    copy.splice(target, 0, item);
    onChange(copy.map((img, i) => ({ ...img, order: i + 1 })));
  };

  const removeImage = (id: string) => {
    const remaining = images.filter((img) => img.id !== id);
    if (remaining.length > 0 && !remaining.some((img) => img.isCover)) {
      remaining[0] = { ...remaining[0], isCover: true };
    }
    onChange(remaining.map((img, i) => ({ ...img, order: i + 1 })));
  };

  return (
    <div className="space-y-4">
      {/* Dropzone / Mobile Gallery Trigger */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
        className={`flex cursor-pointer flex-col items-center justify-center border border-dashed px-6 py-8 text-center transition-colors ${
          isDragging
            ? "border-[var(--accent-burgundy)] bg-[var(--bg-cream)]"
            : "border-[var(--border-hairline)] bg-[var(--bg-ivory)] hover:border-[var(--accent-gold)]"
        }`}
      >
        <ImagePlus
          className="mb-3 h-7 w-7 text-[var(--accent-burgundy)]"
          strokeWidth={1.5}
        />
        <p className="text-sm font-medium text-[var(--text-espresso)]">
          Tap to choose photos from your phone or drag &amp; drop here
        </p>
        <p className="mt-1 text-xs text-[var(--text-muted)]">
          JPG, PNG, or WebP up to 10 MB each. Portrait (3:4) photos look best.
        </p>
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/avif"
          multiple
          className="hidden"
          onChange={(e) => handleFiles(e.target.files)}
        />
      </div>

      {/* Upload Progress */}
      {uploadProgress !== null && (
        <div className="space-y-1">
          <div className="flex justify-between text-xs text-[var(--text-umber)]">
            <span>Preparing preview...</span>
            <span>{uploadProgress}%</span>
          </div>
          <div className="h-1.5 w-full overflow-hidden bg-[var(--bg-parchment)]">
            <div
              className="h-full bg-[var(--accent-burgundy)] transition-all duration-200"
              style={{ width: `${uploadProgress}%` }}
            />
          </div>
        </div>
      )}

      {/* Clear Error Feedback */}
      {errorMessage && (
        <div
          role="alert"
          className="flex items-start gap-2.5 border border-[var(--accent-burgundy)]/30 bg-[var(--accent-burgundy)]/5 p-3 text-xs text-[var(--accent-burgundy)]"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Image Previews with Reorder, Cover Select & Remove */}
      {images.length > 0 && (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          {images.map((img, idx) => (
            <div
              key={img.id}
              className={`border bg-[var(--bg-card)] p-2 ${
                img.isCover
                  ? "border-[var(--accent-burgundy)]"
                  : "border-[var(--border-hairline)]"
              }`}
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-[var(--bg-cream)]">
                <Image
                  src={img.url}
                  alt={img.alt || "Outfit preview"}
                  fill
                  unoptimized={img.url.startsWith("blob:")}
                  sizes="200px"
                  className="object-cover object-top"
                />
                {img.isCover && (
                  <span className="absolute left-2 top-2 bg-[var(--accent-burgundy)] px-2 py-0.5 text-[10px] uppercase tracking-[0.14em] text-[#FAF7F2]">
                    Cover Photo
                  </span>
                )}
              </div>

              <div className="mt-2 flex items-center justify-between gap-1">
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => moveImage(idx, -1)}
                    disabled={idx === 0}
                    aria-label="Move photo left"
                    className="p-1.5 text-[var(--text-umber)] hover:text-[var(--text-espresso)] disabled:opacity-30"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveImage(idx, 1)}
                    disabled={idx === images.length - 1}
                    aria-label="Move photo right"
                    className="p-1.5 text-[var(--text-umber)] hover:text-[var(--text-espresso)] disabled:opacity-30"
                  >
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>

                <div className="flex items-center gap-1">
                  {!img.isCover && (
                    <button
                      type="button"
                      onClick={() => setCover(img.id)}
                      title="Set as cover photo"
                      className="inline-flex items-center gap-1 px-2 py-1 text-[11px] text-[var(--accent-burgundy)] hover:bg-[var(--bg-cream)]"
                    >
                      <Star className="h-3 w-3" />
                      Cover
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => removeImage(img.id)}
                    aria-label="Remove photo"
                    className="p-1.5 text-[var(--text-muted)] hover:text-[var(--accent-burgundy)]"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
