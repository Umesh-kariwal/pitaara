"use client";

import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { formatShortDate } from "@/lib/utils/format";
import { buildWhatsAppUrl } from "@/lib/utils/whatsapp";
import type { Enquiry, EnquiryStatus, EnquiryType } from "@/types/boutique";

const TYPE_LABEL: Record<EnquiryType, string> = {
  custom_design: "Custom Couture",
  rental: "Rental",
  product: "Product",
  general: "General",
  hiring: "Hiring Application",
};

export function EnquiriesClient({
  initialEnquiries,
}: {
  initialEnquiries: Enquiry[];
}) {
  const [enquiries, setEnquiries] = useState<Enquiry[]>(initialEnquiries);
  const [filter, setFilter] = useState<"all" | EnquiryStatus>("all");

  const visible =
    filter === "all"
      ? enquiries
      : enquiries.filter((e) => e.status === filter);

  const updateStatus = async (id: string, status: EnquiryStatus) => {
    setEnquiries((prev) =>
      prev.map((e) => (e.id === id ? { ...e, status } : e))
    );
    await fetch("/api/admin/enquiries", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
  };

  return (
    <div className="max-w-4xl space-y-6">
      <div className="pb-5 hairline-b">
        <h1 className="font-editorial text-3xl text-[var(--text-espresso)]">
          Client Enquiries
        </h1>
        <p className="mt-1 text-xs text-[var(--text-muted)]">
          Review custom design, rental, and styling requests.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {(
          [
            { key: "all", label: "All" },
            { key: "new", label: "New" },
            { key: "in_discussion", label: "In Discussion" },
            { key: "resolved", label: "Resolved" },
          ] as const
        ).map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setFilter(tab.key)}
            className={`border px-3.5 py-2 text-xs uppercase tracking-[0.14em] ${
              filter === tab.key
                ? "border-[var(--accent-burgundy)] bg-[var(--accent-burgundy)] text-[#FAF7F2]"
                : "border-[var(--border-hairline)] bg-[var(--bg-card)] text-[var(--text-umber)]"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {visible.map((enq) => {
          const replyUrl = buildWhatsAppUrl(
            `Hello ${enq.customerName}, thank you for contacting PITAARA by PREET regarding ${
              enq.referenceItemName ?? TYPE_LABEL[enq.type]
            }.`
          );

          return (
            <div
              key={enq.id}
              className="border border-[var(--border-hairline)] bg-[var(--bg-card)] p-5 space-y-4"
            >
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-[10px] uppercase tracking-[0.16em]">
                    <span className="bg-[var(--bg-cream)] px-2 py-0.5 text-[var(--accent-burgundy)]">
                      {TYPE_LABEL[enq.type]}
                    </span>
                    <span className="text-[var(--text-muted)]">
                      {formatShortDate(enq.createdAt)}
                    </span>
                  </div>
                  <h2 className="mt-1.5 font-editorial text-2xl text-[var(--text-espresso)]">
                    {enq.customerName}
                  </h2>
                  <p className="text-xs text-[var(--text-umber)]">
                    {enq.phone}
                    {enq.occasion ? ` • ${enq.occasion}` : ""}
                    {enq.preferredTimeline ? ` • ${enq.preferredTimeline}` : ""}
                  </p>
                </div>

                <select
                  value={enq.status}
                  onChange={(e) =>
                    updateStatus(enq.id, e.target.value as EnquiryStatus)
                  }
                  aria-label={`Status for ${enq.customerName}`}
                  className="border border-[var(--border-hairline)] bg-[var(--bg-ivory)] px-3 py-2 text-xs uppercase tracking-[0.14em]"
                >
                  <option value="new">New</option>
                  <option value="in_discussion">In Discussion</option>
                  <option value="resolved">Resolved</option>
                </select>
              </div>

              {enq.referenceItemName && (
                <p className="text-xs font-medium text-[var(--accent-burgundy)]">
                  Reference: {enq.referenceItemName}
                </p>
              )}

              <p className="text-sm leading-relaxed text-[var(--text-umber)]">
                {enq.message}
              </p>

              <div className="pt-3 hairline-t">
                <a
                  href={replyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[var(--accent-burgundy)] px-4 py-2.5 text-xs uppercase tracking-[0.16em] text-[#FAF7F2] hover:bg-[var(--accent-burgundy-hover)]"
                >
                  <MessageCircle className="h-3.5 w-3.5" strokeWidth={1.5} />
                  Reply on WhatsApp
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
