"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Check, MessageCircle } from "lucide-react";
import {
  customDesignEnquirySchema,
  type CustomDesignEnquiryValues,
} from "@/lib/validation/schemas";
import {
  buildCustomDesignMessage,
  buildWhatsAppUrl,
} from "@/lib/utils/whatsapp";

export function CustomDesignForm() {
  const [submittedData, setSubmittedData] =
    useState<CustomDesignEnquiryValues | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<CustomDesignEnquiryValues>({
    resolver: zodResolver(customDesignEnquirySchema),
    defaultValues: {
      outfitType: "Bridal Lehenga",
    },
  });

  const onSubmit = async (values: CustomDesignEnquiryValues) => {
    // Phase 1 frontend preview: validates and prepares consultation summary.
    // Phase 2 will persist to Neon PostgreSQL via an authenticated/rate-limited endpoint.
    setSubmittedData(values);
  };

  if (submittedData) {
    const waHref = buildWhatsAppUrl(
      buildCustomDesignMessage({
        occasion: `${submittedData.occasion} (${submittedData.outfitType}, ${submittedData.preferredTimeline})`,
        notes: submittedData.message,
      })
    );

    return (
      <div className="border border-[var(--border-hairline)] bg-[var(--bg-card)] p-8 sm:p-10">
        <div className="mb-4 inline-flex h-10 w-10 items-center justify-center bg-[var(--accent-burgundy)] text-[#FAF7F2]">
          <Check className="h-5 w-5" strokeWidth={1.5} />
        </div>
        <h3 className="font-editorial text-3xl text-[var(--text-espresso)]">
          Consultation Request Prepared
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-[var(--text-umber)]">
          Thank you, {submittedData.customerName}. Your custom design brief for{" "}
          <span className="font-medium text-[var(--text-espresso)]">
            {submittedData.outfitType}
          </span>{" "}
          is ready. For the fastest response from Preet, send your brief
          directly on WhatsApp.
        </p>

        <div className="mt-6 flex flex-wrap gap-4">
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[var(--accent-burgundy)] px-6 py-3.5 text-xs uppercase tracking-[0.2em] text-[#FAF7F2] hover:bg-[var(--accent-burgundy-hover)]"
          >
            <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
            Send Brief on WhatsApp
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmittedData(null);
              reset();
            }}
            className="border border-[var(--border-hairline)] px-5 py-3.5 text-xs uppercase tracking-[0.18em] text-[var(--text-umber)] hover:text-[var(--text-espresso)]"
          >
            Edit Details
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="border border-[var(--border-hairline)] bg-[var(--bg-card)] p-6 sm:p-10"
    >
      <div className="mb-8">
        <p className="eyebrow-label mb-2">Bespoke Enquiry</p>
        <h3 className="font-editorial text-3xl text-[var(--text-espresso)]">
          Share Your Vision
        </h3>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="custom-name"
            className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-[var(--text-umber)]"
          >
            Full Name *
          </label>
          <input
            id="custom-name"
            type="text"
            {...register("customerName")}
            placeholder="Your name"
            className="w-full border border-[var(--border-hairline)] bg-[var(--bg-ivory)] px-3.5 py-2.5 text-sm text-[var(--text-espresso)] focus:border-[var(--accent-burgundy)] focus:outline-none"
          />
          {errors.customerName && (
            <p className="mt-1 text-xs text-[var(--accent-burgundy)]">
              {errors.customerName.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="custom-phone"
            className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-[var(--text-umber)]"
          >
            WhatsApp / Phone *
          </label>
          <input
            id="custom-phone"
            type="tel"
            {...register("phone")}
            placeholder="+91 98XXX XXXXX"
            className="w-full border border-[var(--border-hairline)] bg-[var(--bg-ivory)] px-3.5 py-2.5 text-sm text-[var(--text-espresso)] focus:border-[var(--accent-burgundy)] focus:outline-none"
          />
          {errors.phone && (
            <p className="mt-1 text-xs text-[var(--accent-burgundy)]">
              {errors.phone.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="custom-occasion"
            className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-[var(--text-umber)]"
          >
            Occasion *
          </label>
          <input
            id="custom-occasion"
            type="text"
            {...register("occasion")}
            placeholder="e.g., Wedding Reception, Sangeet"
            className="w-full border border-[var(--border-hairline)] bg-[var(--bg-ivory)] px-3.5 py-2.5 text-sm text-[var(--text-espresso)] focus:border-[var(--accent-burgundy)] focus:outline-none"
          />
          {errors.occasion && (
            <p className="mt-1 text-xs text-[var(--accent-burgundy)]">
              {errors.occasion.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="custom-timeline"
            className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-[var(--text-umber)]"
          >
            Event Date / Timeline *
          </label>
          <input
            id="custom-timeline"
            type="text"
            {...register("preferredTimeline")}
            placeholder="e.g., December 2026"
            className="w-full border border-[var(--border-hairline)] bg-[var(--bg-ivory)] px-3.5 py-2.5 text-sm text-[var(--text-espresso)] focus:border-[var(--accent-burgundy)] focus:outline-none"
          />
          {errors.preferredTimeline && (
            <p className="mt-1 text-xs text-[var(--accent-burgundy)]">
              {errors.preferredTimeline.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="custom-type"
            className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-[var(--text-umber)]"
          >
            Silhouette *
          </label>
          <select
            id="custom-type"
            {...register("outfitType")}
            className="w-full border border-[var(--border-hairline)] bg-[var(--bg-ivory)] px-3.5 py-2.5 text-sm text-[var(--text-espresso)] focus:border-[var(--accent-burgundy)] focus:outline-none"
          >
            <option value="Bridal Lehenga">Bridal Lehenga</option>
            <option value="Festive Lehenga">Festive Lehenga</option>
            <option value="Custom Saree & Blouse">Custom Saree & Blouse</option>
            <option value="Anarkali / Suit Set">Anarkali / Suit Set</option>
            <option value="Sharara / Indo-Western">Sharara / Indo-Western</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="custom-budget"
            className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-[var(--text-umber)]"
          >
            Approximate Budget (Optional)
          </label>
          <input
            id="custom-budget"
            type="text"
            {...register("budgetRange")}
            placeholder="e.g., ₹60,000 – ₹1,20,000"
            className="w-full border border-[var(--border-hairline)] bg-[var(--bg-ivory)] px-3.5 py-2.5 text-sm text-[var(--text-espresso)] focus:border-[var(--accent-burgundy)] focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-5">
        <label
          htmlFor="custom-message"
          className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-[var(--text-umber)]"
        >
          Design Notes, Colors & Preferences *
        </label>
        <textarea
          id="custom-message"
          rows={4}
          {...register("message")}
          placeholder="Tell us about colors you love, embroidery density, fabric preferences, or any inspiration..."
          className="w-full border border-[var(--border-hairline)] bg-[var(--bg-ivory)] px-3.5 py-2.5 text-sm text-[var(--text-espresso)] focus:border-[var(--accent-burgundy)] focus:outline-none"
        />
        {errors.message && (
          <p className="mt-1 text-xs text-[var(--accent-burgundy)]">
            {errors.message.message}
          </p>
        )}
      </div>

      <div className="mt-7 flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={isSubmitting}
          className="bg-[var(--accent-burgundy)] px-7 py-3.5 text-xs uppercase tracking-[0.2em] text-[#FAF7F2] transition-colors hover:bg-[var(--accent-burgundy-hover)] disabled:opacity-60"
        >
          Request Consultation
        </button>
        <a
          href={buildWhatsAppUrl(buildCustomDesignMessage())}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs uppercase tracking-[0.18em] text-[var(--accent-burgundy)] underline underline-offset-4"
        >
          Or message directly on WhatsApp
        </a>
      </div>
    </form>
  );
}
