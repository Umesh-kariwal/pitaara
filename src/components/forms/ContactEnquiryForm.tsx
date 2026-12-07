"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Check, MessageCircle } from "lucide-react";
import {
  contactEnquirySchema,
  type ContactEnquiryValues,
} from "@/lib/validation/schemas";
import { buildWhatsAppUrl } from "@/lib/utils/whatsapp";

export function ContactEnquiryForm() {
  const [submitted, setSubmitted] = useState<ContactEnquiryValues | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactEnquiryValues>({
    resolver: zodResolver(contactEnquirySchema),
  });

  const onSubmit = async (values: ContactEnquiryValues) => {
    setSubmitted(values);
  };

  if (submitted) {
    const waUrl = buildWhatsAppUrl(
      `Hello PITAARA by PREET, my name is ${submitted.customerName}. Subject: ${submitted.subject}. ${submitted.message}`
    );

    return (
      <div className="border border-[var(--border-hairline)] bg-[var(--bg-card)] p-8">
        <div className="mb-4 inline-flex h-10 w-10 items-center justify-center bg-[var(--accent-burgundy)] text-[#FAF7F2]">
          <Check className="h-5 w-5" strokeWidth={1.5} />
        </div>
        <h3 className="font-editorial text-3xl text-[var(--text-espresso)]">
          Message Ready
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[var(--text-umber)]">
          Thank you, {submitted.customerName}. You can send this enquiry
          directly to our boutique WhatsApp for an immediate reply.
        </p>
        <div className="mt-6 flex flex-wrap gap-4">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[var(--accent-burgundy)] px-6 py-3 text-xs uppercase tracking-[0.2em] text-[#FAF7F2] hover:bg-[var(--accent-burgundy-hover)]"
          >
            <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
            Send on WhatsApp
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmitted(null);
              reset();
            }}
            className="border border-[var(--border-hairline)] px-5 py-3 text-xs uppercase tracking-[0.18em] text-[var(--text-umber)]"
          >
            Write Another Message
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
      <p className="eyebrow-label mb-2">Write to Us</p>
      <h2 className="mb-6 font-editorial text-3xl text-[var(--text-espresso)]">
        Send an Enquiry
      </h2>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-[var(--text-umber)]"
          >
            Full Name *
          </label>
          <input
            id="contact-name"
            type="text"
            {...register("customerName")}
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
            htmlFor="contact-phone"
            className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-[var(--text-umber)]"
          >
            Phone / WhatsApp *
          </label>
          <input
            id="contact-phone"
            type="tel"
            {...register("phone")}
            className="w-full border border-[var(--border-hairline)] bg-[var(--bg-ivory)] px-3.5 py-2.5 text-sm text-[var(--text-espresso)] focus:border-[var(--accent-burgundy)] focus:outline-none"
          />
          {errors.phone && (
            <p className="mt-1 text-xs text-[var(--accent-burgundy)]">
              {errors.phone.message}
            </p>
          )}
        </div>
      </div>

      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-email"
            className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-[var(--text-umber)]"
          >
            Email (Optional)
          </label>
          <input
            id="contact-email"
            type="email"
            {...register("email")}
            className="w-full border border-[var(--border-hairline)] bg-[var(--bg-ivory)] px-3.5 py-2.5 text-sm text-[var(--text-espresso)] focus:border-[var(--accent-burgundy)] focus:outline-none"
          />
          {errors.email && (
            <p className="mt-1 text-xs text-[var(--accent-burgundy)]">
              {errors.email.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-subject"
            className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-[var(--text-umber)]"
          >
            Subject *
          </label>
          <input
            id="contact-subject"
            type="text"
            {...register("subject")}
            placeholder="Studio Appointment / Order / Styling"
            className="w-full border border-[var(--border-hairline)] bg-[var(--bg-ivory)] px-3.5 py-2.5 text-sm text-[var(--text-espresso)] focus:border-[var(--accent-burgundy)] focus:outline-none"
          />
          {errors.subject && (
            <p className="mt-1 text-xs text-[var(--accent-burgundy)]">
              {errors.subject.message}
            </p>
          )}
        </div>
      </div>

      <div className="mt-5">
        <label
          htmlFor="contact-message"
          className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-[var(--text-umber)]"
        >
          Message *
        </label>
        <textarea
          id="contact-message"
          rows={4}
          {...register("message")}
          className="w-full border border-[var(--border-hairline)] bg-[var(--bg-ivory)] px-3.5 py-2.5 text-sm text-[var(--text-espresso)] focus:border-[var(--accent-burgundy)] focus:outline-none"
        />
        {errors.message && (
          <p className="mt-1 text-xs text-[var(--accent-burgundy)]">
            {errors.message.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-7 bg-[var(--accent-burgundy)] px-7 py-3.5 text-xs uppercase tracking-[0.2em] text-[#FAF7F2] transition-colors hover:bg-[var(--accent-burgundy-hover)] disabled:opacity-60"
      >
        Send Enquiry
      </button>
    </form>
  );
}
