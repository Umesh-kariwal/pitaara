"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Check } from "lucide-react";
import { brandSettingsSchema } from "@/lib/validation/schemas";
import type { BrandSettings } from "@/types/boutique";
import type { z } from "zod";

type BrandFormValues = z.infer<typeof brandSettingsSchema>;

export function BrandSettingsClient({
  initialSettings,
}: {
  initialSettings: BrandSettings;
}) {
  const router = useRouter();
  const [savedMsg, setSavedMsg] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<BrandFormValues>({
    resolver: zodResolver(brandSettingsSchema),
    defaultValues: {
      brandName: initialSettings.brandName,
      tagline: initialSettings.tagline,
      whatsappNumber: initialSettings.whatsappNumber,
      instagramHandle: initialSettings.instagramHandle,
      email: initialSettings.email,
      atelierAddress: initialSettings.atelierAddress,
      atelierHours: initialSettings.atelierHours,
    },
  });

  const onSubmit = async (values: BrandFormValues) => {
    setSaving(true);
    setSavedMsg(null);
    try {
      const payload: BrandSettings = {
        ...initialSettings,
        ...values,
        whatsappUrl: `https://wa.me/${values.whatsappNumber.replace(/[^0-9]/g, "")}`,
        instagramUrl: `https://instagram.com/${values.instagramHandle.replace(/^@/, "")}`,
      };
      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        setSavedMsg(
          `Saved! Website contact & Preet's Visiting Card (including 2-page PDF) are now updated.`
        );
        router.refresh();
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-3xl space-y-6">
      <div className="pb-5 hairline-b">
        <h1 className="font-editorial text-3xl text-[var(--text-espresso)]">
          Brand Settings
        </h1>
        <p className="mt-1 text-xs text-[var(--text-muted)]">
          Keep your boutique contact details, WhatsApp, and studio hours up to
          date.
        </p>
      </div>

      {savedMsg && (
        <div className="flex items-start gap-2.5 border border-[var(--accent-burgundy)]/30 bg-[var(--bg-cream)] p-4 text-sm">
          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-burgundy)]" />
          <span>{savedMsg}</span>
        </div>
      )}

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-5 border border-[var(--border-hairline)] bg-[var(--bg-card)] p-5 sm:p-7"
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs uppercase tracking-[0.15em] text-[var(--text-umber)]">
              Brand Name
            </label>
            <input
              type="text"
              {...register("brandName")}
              className="w-full border border-[var(--border-hairline)] bg-[var(--bg-ivory)] px-3.5 py-2.5 text-sm focus:border-[var(--accent-burgundy)] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs uppercase tracking-[0.15em] text-[var(--text-umber)]">
              WhatsApp Number
            </label>
            <input
              type="text"
              {...register("whatsappNumber")}
              className="w-full border border-[var(--border-hairline)] bg-[var(--bg-ivory)] px-3.5 py-2.5 text-sm focus:border-[var(--accent-burgundy)] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs uppercase tracking-[0.15em] text-[var(--text-umber)]">
              Instagram Handle
            </label>
            <input
              type="text"
              {...register("instagramHandle")}
              className="w-full border border-[var(--border-hairline)] bg-[var(--bg-ivory)] px-3.5 py-2.5 text-sm focus:border-[var(--accent-burgundy)] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs uppercase tracking-[0.15em] text-[var(--text-umber)]">
              Contact Email
            </label>
            <input
              type="email"
              {...register("email")}
              className="w-full border border-[var(--border-hairline)] bg-[var(--bg-ivory)] px-3.5 py-2.5 text-sm focus:border-[var(--accent-burgundy)] focus:outline-none"
            />
            {errors.email && (
              <p className="mt-1 text-xs text-[var(--accent-burgundy)]">
                {errors.email.message}
              </p>
            )}
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-xs uppercase tracking-[0.15em] text-[var(--text-umber)]">
            Atelier Address
          </label>
          <input
            type="text"
            {...register("atelierAddress")}
            className="w-full border border-[var(--border-hairline)] bg-[var(--bg-ivory)] px-3.5 py-2.5 text-sm focus:border-[var(--accent-burgundy)] focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs uppercase tracking-[0.15em] text-[var(--text-umber)]">
            Studio Hours
          </label>
          <input
            type="text"
            {...register("atelierHours")}
            className="w-full border border-[var(--border-hairline)] bg-[var(--bg-ivory)] px-3.5 py-2.5 text-sm focus:border-[var(--accent-burgundy)] focus:outline-none"
          />
        </div>

        <button
          type="submit"
          disabled={saving}
          className="rounded-full bg-[var(--accent-burgundy)] px-7 py-3.5 text-xs uppercase tracking-[0.2em] text-[#FAF7F2] hover:bg-[var(--accent-burgundy-hover)] disabled:opacity-60"
        >
          {saving ? "Saving..." : "Save Brand Settings"}
        </button>
      </form>
    </div>
  );
}
