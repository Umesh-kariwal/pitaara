"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Check } from "lucide-react";
import { homepageConfigSchema } from "@/lib/validation/schemas";
import type { HomepageConfig } from "@/types/boutique";
import type { z } from "zod";

type HomepageFormValues = z.infer<typeof homepageConfigSchema>;

export function HomepageEditorClient({
  initialConfig,
}: {
  initialConfig: HomepageConfig;
}) {
  const router = useRouter();
  const [savedMsg, setSavedMsg] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<HomepageFormValues>({
    resolver: zodResolver(homepageConfigSchema),
    defaultValues: {
      announcementText: initialConfig.announcementText,
      showAnnouncement: initialConfig.showAnnouncement,
      heroEyebrow: initialConfig.heroEyebrow,
      heroTitle: initialConfig.heroTitle,
      heroSubtitle: initialConfig.heroSubtitle,
      heroCtaLabel: initialConfig.heroCtaLabel,
      brandIntroHeading: initialConfig.brandIntroHeading,
      brandIntroBody: initialConfig.brandIntroBody,
      showHiringSection: initialConfig.showHiringSection ?? true,
      hiringHeading:
        initialConfig.hiringHeading ?? "We Are Hiring — Join Our Atelier",
      hiringSubheading:
        initialConfig.hiringSubheading ??
        "Be a part of PITAARA by PREET in Udaipur. Whether you craft couture stitches, handmade potli pouches, or style clients, we'd love to meet you.",
    },
  });

  const showAnnouncement = watch("showAnnouncement");
  const showHiringSection = watch("showHiringSection") ?? true;

  const onSubmit = async (values: HomepageFormValues) => {
    const res = await fetch("/api/admin/homepage", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...initialConfig, ...values }),
    });
    if (res.ok) {
      setSavedMsg(`Homepage configuration saved live to Neon PostgreSQL.`);
      router.refresh();
    }
  };

  return (
    <div className="max-w-3xl space-y-6">
      <div className="pb-5 hairline-b">
        <h1 className="font-editorial text-3xl text-[var(--text-espresso)]">
          Homepage Editor
        </h1>
        <p className="mt-1 text-xs text-[var(--text-muted)]">
          Update the top announcement bar, main hero headline, and boutique
          introduction.
        </p>
      </div>

      {savedMsg && (
        <div className="flex items-start gap-2.5 border border-[var(--accent-burgundy)]/30 bg-[var(--bg-cream)] p-4 text-sm">
          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-burgundy)]" />
          <span>{savedMsg}</span>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Announcement Strip */}
        <section className="border border-[var(--border-hairline)] bg-[var(--bg-card)] p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-editorial text-2xl">Top Announcement Strip</h2>
              <p className="text-xs text-[var(--text-muted)]">
                Appears at the very top of every page.
              </p>
            </div>
            <input
              type="checkbox"
              checked={showAnnouncement}
              onChange={(e) => setValue("showAnnouncement", e.target.checked)}
              aria-label="Show announcement strip"
              className="h-5 w-5 accent-[var(--accent-burgundy)]"
            />
          </div>
          <input
            type="text"
            {...register("announcementText")}
            className="w-full border border-[var(--border-hairline)] bg-[var(--bg-ivory)] px-3.5 py-2.5 text-sm focus:border-[var(--accent-burgundy)] focus:outline-none"
          />
        </section>

        {/* Hero Section */}
        <section className="border border-[var(--border-hairline)] bg-[var(--bg-card)] p-5 space-y-4">
          <h2 className="font-editorial text-2xl">Hero Banner</h2>
          <div>
            <label className="mb-1 block text-xs uppercase tracking-[0.15em] text-[var(--text-umber)]">
              Season / Eyebrow Label
            </label>
            <input
              type="text"
              {...register("heroEyebrow")}
              className="w-full border border-[var(--border-hairline)] bg-[var(--bg-ivory)] px-3.5 py-2.5 text-sm focus:border-[var(--accent-burgundy)] focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs uppercase tracking-[0.15em] text-[var(--text-umber)]">
              Main Headline *
            </label>
            <input
              type="text"
              {...register("heroTitle")}
              className="w-full border border-[var(--border-hairline)] bg-[var(--bg-ivory)] px-3.5 py-2.5 text-sm focus:border-[var(--accent-burgundy)] focus:outline-none"
            />
            {errors.heroTitle && (
              <p className="mt-1 text-xs text-[var(--accent-burgundy)]">
                {errors.heroTitle.message}
              </p>
            )}
          </div>
          <div>
            <label className="mb-1 block text-xs uppercase tracking-[0.15em] text-[var(--text-umber)]">
              Subtitle
            </label>
            <textarea
              rows={2}
              {...register("heroSubtitle")}
              className="w-full border border-[var(--border-hairline)] bg-[var(--bg-ivory)] px-3.5 py-2.5 text-sm focus:border-[var(--accent-burgundy)] focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs uppercase tracking-[0.15em] text-[var(--text-umber)]">
              Button Label
            </label>
            <input
              type="text"
              {...register("heroCtaLabel")}
              className="w-full border border-[var(--border-hairline)] bg-[var(--bg-ivory)] px-3.5 py-2.5 text-sm focus:border-[var(--accent-burgundy)] focus:outline-none"
            />
          </div>
        </section>

        {/* Brand Introduction */}
        <section className="border border-[var(--border-hairline)] bg-[var(--bg-card)] p-5 space-y-4">
          <h2 className="font-editorial text-2xl">Boutique Introduction</h2>
          <div>
            <label className="mb-1 block text-xs uppercase tracking-[0.15em] text-[var(--text-umber)]">
              Heading
            </label>
            <input
              type="text"
              {...register("brandIntroHeading")}
              className="w-full border border-[var(--border-hairline)] bg-[var(--bg-ivory)] px-3.5 py-2.5 text-sm focus:border-[var(--accent-burgundy)] focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs uppercase tracking-[0.15em] text-[var(--text-umber)]">
              Introduction Text
            </label>
            <textarea
              rows={3}
              {...register("brandIntroBody")}
              className="w-full border border-[var(--border-hairline)] bg-[var(--bg-ivory)] px-3.5 py-2.5 text-sm focus:border-[var(--accent-burgundy)] focus:outline-none"
            />
          </div>
        </section>

        {/* We Are Hiring Section Controls */}
        <section className="border border-[var(--border-hairline)] bg-[var(--bg-card)] p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-editorial text-2xl">We Are Hiring Section</h2>
            <label className="inline-flex cursor-pointer items-center gap-2 text-xs uppercase tracking-[0.14em] text-[var(--text-umber)]">
              <input
                type="checkbox"
                checked={showHiringSection}
                onChange={(e) => setValue("showHiringSection", e.target.checked)}
                className="h-4 w-4 accent-[var(--accent-burgundy)]"
              />
              Show on Homepage
            </label>
          </div>
          <div>
            <label className="mb-1 block text-xs uppercase tracking-[0.15em] text-[var(--text-umber)]">
              Hiring Heading
            </label>
            <input
              type="text"
              {...register("hiringHeading")}
              className="w-full border border-[var(--border-hairline)] bg-[var(--bg-ivory)] px-3.5 py-2.5 text-sm focus:border-[var(--accent-burgundy)] focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs uppercase tracking-[0.15em] text-[var(--text-umber)]">
              Hiring Description
            </label>
            <textarea
              rows={2}
              {...register("hiringSubheading")}
              className="w-full border border-[var(--border-hairline)] bg-[var(--bg-ivory)] px-3.5 py-2.5 text-sm focus:border-[var(--accent-burgundy)] focus:outline-none"
            />
          </div>
        </section>

        <button
          type="submit"
          className="bg-[var(--accent-burgundy)] px-7 py-3.5 text-xs uppercase tracking-[0.2em] text-[#FAF7F2] hover:bg-[var(--accent-burgundy-hover)]"
        >
          Save Homepage Changes
        </button>
      </form>
    </div>
  );
}
