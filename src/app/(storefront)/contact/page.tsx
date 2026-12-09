import type { Metadata } from "next";
import { Instagram, MapPin, MessageCircle, Clock } from "lucide-react";
import { AtelierVisitingCard } from "@/components/boutique/AtelierVisitingCard";
import { ContactEnquiryForm } from "@/components/forms/ContactEnquiryForm";
import { getBrandSettings } from "@/lib/services/boutique.service";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contact & Studio Appointments",
  description:
    "Connect with PITAARA by PREET via WhatsApp, Instagram, or book a private couture consultation.",
};

export default async function ContactPage() {
  const brand = await getBrandSettings();

  return (
    <div className="bg-[var(--bg-ivory)]">
      <section className="bg-[var(--bg-cream)] py-14 hairline-b sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <p className="eyebrow-label mb-3">Client Concierge</p>
          <h1 className="font-editorial text-4xl text-[var(--text-espresso)] sm:text-5xl">
            Contact & Studio Visits
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-[var(--text-umber)] sm:text-base">
            For bridal appointments, sizing guidance, custom commissions, or
            rental availability, reach out directly to our atelier.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-10 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Contact Details + 3D Atelier Visiting Card */}
          <div className="space-y-8 lg:col-span-5">
            <AtelierVisitingCard brand={brand} />

            <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-cream)] p-6 sm:p-8">
              <p className="eyebrow-label mb-4">Direct Channels</p>

              <div className="space-y-6">
                <div className="flex items-start gap-3.5">
                  <MessageCircle
                    className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-burgundy)]"
                    strokeWidth={1.5}
                  />
                  <div>
                    <p className="text-xs uppercase tracking-[0.16em] text-[var(--text-muted)]">
                      WhatsApp Concierge
                    </p>
                    <a
                      href={brand.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 block font-editorial text-2xl text-[var(--text-espresso)] hover:text-[var(--accent-burgundy)]"
                    >
                      {brand.whatsappNumber}
                    </a>
                    <a
                      href={brand.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-block text-xs uppercase tracking-[0.16em] text-[var(--accent-burgundy)] underline underline-offset-4"
                    >
                      Open WhatsApp Chat
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 pt-5 hairline-t">
                  <Instagram
                    className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-burgundy)]"
                    strokeWidth={1.5}
                  />
                  <div>
                    <p className="text-xs uppercase tracking-[0.16em] text-[var(--text-muted)]">
                      Instagram
                    </p>
                    <a
                      href={brand.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 block text-sm font-medium text-[var(--text-espresso)] hover:text-[var(--accent-burgundy)]"
                    >
                      {brand.instagramHandle}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 pt-5 hairline-t">
                  <MapPin
                    className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-burgundy)]"
                    strokeWidth={1.5}
                  />
                  <div>
                    <p className="text-xs uppercase tracking-[0.16em] text-[var(--text-muted)]">
                      Atelier Address
                    </p>
                    <p className="mt-1 text-sm text-[var(--text-umber)]">
                      {brand.atelierAddress}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 pt-5 hairline-t">
                  <Clock
                    className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-burgundy)]"
                    strokeWidth={1.5}
                  />
                  <div>
                    <p className="text-xs uppercase tracking-[0.16em] text-[var(--text-muted)]">
                      Studio Hours
                    </p>
                    <p className="mt-1 text-sm text-[var(--text-umber)]">
                      {brand.atelierHours}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Enquiry Form */}
          <div className="lg:col-span-7">
            <ContactEnquiryForm />
          </div>
        </div>
      </section>
    </div>
  );
}
