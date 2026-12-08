"use client";

import Image from "next/image";
import Link from "next/link";
import { Check, MessageCircle, Star, X } from "lucide-react";
import { BOUTIQUE_WHATSAPP_BASE_URL } from "@/lib/utils/whatsapp";

const COMPARISON_ROWS = [
  {
    feature: "Fabrics & Textiles",
    pitaara: "100% Pure Katan, Organza & Raw Silk",
    other: "Synthetic & poly-silk blends",
  },
  {
    feature: "Embroidery Craft",
    pitaara: "Hand-worked Zardozi, Nakshi & Gota",
    other: "Machine or digital print imitations",
  },
  {
    feature: "Tailoring & Fit",
    pitaara: "Custom-measured to your exact fit",
    other: "Rigid standard S/M/L sizing only",
  },
  {
    feature: "Styling Support",
    pitaara: "1-on-1 Video Styling with Preet",
    other: "No personal stylist guidance",
  },
];

const CLIENT_REVIEWS = [
  {
    name: "Ananya S.",
    city: "Jaipur",
    outfit: "Mehrunisa Wine Bridal Lehenga",
    image: "/images/bridal-lehenga-1.jpg",
    quote:
      "The zardozi work is heirloom-level and Preet's team tailored the choli so perfectly over video call that zero alterations were needed.",
  },
  {
    name: "Rhea K.",
    city: "New Delhi",
    outfit: "Viraasat Katan Banarasi Saree",
    image: "/images/saree-banarasi-1.jpg",
    quote:
      "Pure mulberry silk drape with antique zari that feels light yet regal. Received endless compliments at my sister's sangeet.",
  },
  {
    name: "Meera V.",
    city: "Mumbai",
    outfit: "Gulnaar Rose Organza Saree",
    image: "/images/rose-organza-1.jpg",
    quote:
      "From fabric swatches on WhatsApp to the muslin garment bag delivery, the entire experience felt truly bespoke.",
  },
];

export function WhyChoosePitaara() {
  return (
    <section className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl text-center">
        <p className="eyebrow-label mb-1">The Atelier Difference</p>
        <h2 className="font-editorial text-3xl text-[var(--text-espresso)] sm:text-4xl">
          Why Choose PITAARA by PREET?
        </h2>
      </div>

      <div className="mx-auto mt-6 max-w-3xl overflow-hidden rounded-3xl border border-[var(--border-hairline)] bg-[#FFFFFF] shadow-xs">
        <div className="grid grid-cols-3 border-b border-[var(--border-hairline)] bg-[#FAF7F2] px-4 py-3 text-center text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--text-umber)] sm:px-6 sm:text-xs">
          <div className="text-left">Feature</div>
          <div className="text-[var(--accent-burgundy)]">PITAARA Atelier</div>
          <div>Mass Boutiques</div>
        </div>

        <div className="divide-y divide-[var(--border-hairline)]/60">
          {COMPARISON_ROWS.map((row) => (
            <div
              key={row.feature}
              className="grid grid-cols-3 items-center gap-2 px-4 py-3.5 text-center sm:px-6"
            >
              <div className="text-left text-xs font-semibold text-[var(--text-espresso)] sm:text-sm">
                {row.feature}
              </div>
              <div className="flex flex-col items-center gap-1 rounded-xl bg-[#FAF7F2]/70 px-2 py-2">
                <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[var(--accent-burgundy)] text-[#FAF7F2]">
                  <Check className="h-3 w-3" strokeWidth={2.2} />
                </span>
                <span className="text-[11px] leading-snug text-[var(--text-espresso)] sm:text-xs">
                  {row.pitaara}
                </span>
              </div>
              <div className="flex flex-col items-center gap-1 px-2 py-2 opacity-75">
                <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#EAE1D3] text-[var(--text-umber)]">
                  <X className="h-3 w-3" strokeWidth={2} />
                </span>
                <span className="text-[11px] leading-snug text-[var(--text-muted)] sm:text-xs">
                  {row.other}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ClientLoveSection() {
  return (
    <section className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-col items-center text-center">
        <p className="eyebrow-label mb-1">Verified Trousseau Stories</p>
        <h2 className="font-editorial text-3xl text-[var(--text-espresso)] sm:text-4xl">
          Our Brides &amp; Clients Love Us
        </h2>
        <div className="mt-2 flex items-center gap-2 text-xs text-[var(--text-umber)]">
          <div className="flex items-center gap-0.5 text-[var(--accent-burgundy)]">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-3.5 w-3.5 fill-current" />
            ))}
          </div>
          <span className="font-semibold text-[var(--text-espresso)]">4.9</span>
          <span>Based on 420+ bespoke orders</span>
        </div>
      </div>

      <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:grid md:grid-cols-3 md:gap-6 md:overflow-visible">
        {CLIENT_REVIEWS.map((review) => (
          <div
            key={review.name}
            className="flex w-[285px] shrink-0 snap-start flex-col justify-between rounded-3xl border border-[var(--border-hairline)] bg-[#FFFFFF] p-5 shadow-xs md:w-auto"
          >
            <div>
              <div className="flex items-center gap-3">
                <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full bg-[var(--bg-cream)]">
                  <Image
                    src={review.image}
                    alt={review.outfit}
                    fill
                    sizes="48px"
                    className="object-cover object-top"
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[var(--text-espresso)]">
                    {review.name}{" "}
                    <span className="font-normal text-[var(--text-muted)]">
                      • {review.city}
                    </span>
                  </p>
                  <div className="mt-0.5 flex items-center gap-0.5 text-[var(--accent-burgundy)]">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-3 w-3 fill-current" />
                    ))}
                  </div>
                </div>
              </div>

              <p className="mt-4 text-xs leading-relaxed text-[var(--text-umber)] sm:text-sm">
                &ldquo;{review.quote}&rdquo;
              </p>
            </div>

            <div className="mt-4 border-t border-[var(--border-hairline)]/60 pt-3 flex items-center justify-between gap-2">
              <span className="truncate text-[10px] uppercase tracking-[0.14em] text-[var(--accent-gold)]">
                {review.outfit}
              </span>
              <Link
                href="/shop"
                className="shrink-0 text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--accent-burgundy)] hover:underline"
              >
                Shop →
              </Link>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 text-center">
        <a
          href={BOUTIQUE_WHATSAPP_BASE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[#FFFFFF] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-[var(--text-espresso)] hover:border-[var(--accent-burgundy)]"
        >
          <MessageCircle className="h-3.5 w-3.5 text-[var(--accent-burgundy)]" />
          Book Your Private Video Styling
        </a>
      </div>
    </section>
  );
}
