"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, MessageCircle, Scissors, Sparkles, Star, X } from "lucide-react";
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
    city: "Udaipur",
    outfit: "Royal Udaipur Rajputi Poshak",
    image: "/images/lookbook-rajputi-poshak.jpg",
    quote:
      "Preet Kaur customized my mother's heirloom saree into a stunning Rajputi Poshak from scratch. The gota patti & fit were beyond dreams.",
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

const FEATURED_CATEGORIES = [
  {
    count: "16 PIECES",
    title: "CO-ORDS & VESTS",
    href: "/shop?category=indo-western",
    image: "/images/lookbook-coord-vest.jpg",
  },
  {
    count: "18 PIECES",
    title: "BRIDAL & POSHAK",
    href: "/shop?category=bridal-lehengas",
    image: "/images/lookbook-rajputi-poshak.jpg",
  },
  {
    count: "20 PIECES",
    title: "SHARARA & DRESSES",
    href: "/shop?category=sharara-sets",
    image: "/images/lookbook-sharara-emerald.jpg",
  },
];

export function CategoryFeatureTriptych() {
  return (
    <section className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 lg:px-8">
      <div className="grid gap-4 md:grid-cols-3">
        {FEATURED_CATEGORIES.map((item) => (
          <Link
            key={item.title}
            href={item.href}
            className="group relative aspect-[3/4] overflow-hidden rounded-3xl bg-[#241A15]"
          >
            <Image
              src={item.image}
              alt={item.title}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1B120E]/85 via-[#1B120E]/15 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 text-center text-[#FAF7F2]">
              <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#E6D5B8]">
                {item.count}
              </p>
              <h3 className="mt-1 font-editorial text-3xl uppercase tracking-wide">
                {item.title}
              </h3>
              <span className="mt-2 inline-block border-b border-[#FAF7F2]/70 pb-0.5 text-[11px] font-semibold uppercase tracking-[0.18em]">
                Shop Now
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

const COMMUNITY_LOOKS = [
  { src: "/images/lookbook-coord-vest.jpg", href: "/shop?category=indo-western" },
  { src: "/images/lookbook-rajputi-poshak.jpg", href: "/shop?category=festive-lehengas" },
  { src: "/images/bridal-lehenga-1.jpg", href: "/shop?category=bridal-lehengas" },
  { src: "/images/lookbook-sharara-emerald.jpg", href: "/shop?category=sharara-sets" },
  { src: "/images/lookbook-indowestern-ivory.jpg", href: "/shop?category=indo-western" },
  { src: "/images/lookbook-velvet-kurta.jpg", href: "/shop?category=kurta-sets" },
  { src: "/images/saree-banarasi-1.jpg", href: "/shop?category=banarasi-sarees" },
  { src: "/images/rose-organza-1.jpg", href: "/shop?category=organza-sarees" },
];

export function PitaaraStyleGallery() {
  return (
    <section className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-5 flex items-end justify-between gap-4">
        <div>
          <h2 className="font-editorial text-2xl text-[var(--text-espresso)] sm:text-3xl">
            #PitaaraByPreetStyle
          </h2>
          <p className="mt-0.5 text-xs text-[var(--text-umber)]">
            Real looks in Pitaara by Preet. Tag{" "}
            <a
              href="https://instagram.com/pitaara_by_preet"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[var(--accent-burgundy)] hover:underline"
            >
              @pitaara_by_preet
            </a>{" "}
            to be featured
          </p>
        </div>
        <Link
          href="/shop"
          className="shrink-0 text-xs font-medium underline underline-offset-4 text-[var(--text-espresso)] hover:text-[var(--accent-burgundy)]"
        >
          View all
        </Link>
      </div>

      <div className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {COMMUNITY_LOOKS.map((look, i) => (
          <Link
            key={look.src}
            href={look.href}
            className="group relative aspect-[3/4] w-[170px] shrink-0 snap-start overflow-hidden rounded-2xl bg-[var(--bg-cream)] sm:w-[210px]"
          >
            <Image
              src={look.src}
              alt={`Pitaara style ${i + 1}`}
              fill
              sizes="210px"
              className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
            />
          </Link>
        ))}
      </div>
    </section>
  );
}

const HIRING_ROLES = [
  "Stitching & Tailoring",
  "Designing New Styles",
  "Handmade Pouches & Accessories",
  "Fabric Handling & Boutique Assistance",
  "Jewellery & Styling",
];

export function WeAreHiringSection({
  heading = "We Are Hiring — Join Our Atelier",
  subheading = "Be a part of PITAARA by PREET in Udaipur. Whether you craft couture stitches, handmade potli pouches, or style clients, we'd love to meet you.",
}: {
  heading?: string;
  subheading?: string;
}) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [role, setRole] = useState(HIRING_ROLES[0]);
  const [note, setNote] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleApply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitting(true);
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "hiring",
          customerName: name.trim(),
          phone: phone.trim(),
          referenceItemName: role,
          message: note.trim() || `Application for ${role}`,
        }),
      });
      if (res.ok) {
        setSubmitted(true);
        setName("");
        setPhone("");
        setNote("");
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 lg:px-8">
      <div className="overflow-hidden rounded-3xl border border-[var(--border-hairline)] bg-gradient-to-br from-[#FAF7F2] via-[#FFFFFF] to-[#F3EDE3] p-6 sm:p-10">
        <div className="grid items-center gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow-label mb-1">
              Learn • Create • Earn With Preet
            </p>
            <h2 className="font-editorial text-3xl text-[var(--text-espresso)] sm:text-4xl">
              {heading}
            </h2>
            <p className="mt-2 max-w-xl text-xs leading-relaxed text-[var(--text-umber)] sm:text-sm">
              {subheading}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {HIRING_ROLES.map((r) => (
                <span
                  key={r}
                  className="inline-flex items-center gap-1 rounded-full border border-[var(--border-hairline)] bg-[#FFFFFF] px-3 py-1 text-[11px] text-[var(--text-espresso)]"
                >
                  <Scissors className="h-3 w-3 text-[var(--accent-burgundy)]" />
                  {r}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-col items-start gap-3 lg:col-span-5 lg:items-end">
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setOpen(true);
              }}
              className="inline-flex items-center gap-2 rounded-full bg-[#241A15] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#FAF7F2] transition-colors hover:bg-[var(--accent-burgundy)] active:scale-95"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#E6D5B8]" />
              Apply to Join Team
            </button>
            <p className="text-[11px] text-[var(--text-muted)]">
              Applications go directly to Preet Kaur&apos;s Owner Studio.
            </p>
          </div>
        </div>
      </div>

      {open && (
        <div
          className="fixed inset-0 z-[115] flex items-center justify-center bg-[#241A15]/45 p-4 backdrop-blur-xs"
          onClick={() => setOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-3xl bg-[#FAF7F2] p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-3">
              <div>
                <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-[var(--accent-gold)]">
                  PITAARA Careers
                </p>
                <h3 className="font-editorial text-2xl text-[var(--text-espresso)]">
                  Join Preet&apos;s Team
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close application form"
                className="rounded-full bg-[#FFFFFF] p-2"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {submitted ? (
              <div className="py-8 text-center">
                <p className="font-editorial text-2xl text-[var(--text-espresso)]">
                  Application Received
                </p>
                <p className="mt-2 text-xs text-[var(--text-umber)]">
                  Thank you! Your application has been sent directly to
                  Preet&apos;s Owner Studio.
                </p>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="mt-5 rounded-full bg-[#241A15] px-6 py-2.5 text-xs uppercase tracking-[0.16em] text-[#FAF7F2]"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleApply} className="mt-4 space-y-3.5">
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your Full Name"
                  className="w-full rounded-xl border border-[var(--border-hairline)] bg-[#FFFFFF] px-3.5 py-2.5 text-sm outline-none focus:border-[var(--accent-burgundy)]"
                />
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Phone / WhatsApp Number"
                  className="w-full rounded-xl border border-[var(--border-hairline)] bg-[#FFFFFF] px-3.5 py-2.5 text-sm outline-none focus:border-[var(--accent-burgundy)]"
                />
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  aria-label="Select Role"
                  className="w-full rounded-xl border border-[var(--border-hairline)] bg-[#FFFFFF] px-3.5 py-2.5 text-sm outline-none focus:border-[var(--accent-burgundy)]"
                >
                  {HIRING_ROLES.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
                <textarea
                  rows={3}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Briefly share your skills or experience..."
                  className="w-full rounded-xl border border-[var(--border-hairline)] bg-[#FFFFFF] px-3.5 py-2.5 text-sm outline-none focus:border-[var(--accent-burgundy)]"
                />
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full rounded-full bg-[var(--accent-burgundy)] py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#FAF7F2] disabled:opacity-60"
                >
                  {submitting ? "Sending..." : "Submit Application"}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
