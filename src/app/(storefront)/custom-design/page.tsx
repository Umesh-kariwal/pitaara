import type { Metadata } from "next";
import Image from "next/image";
import { CustomDesignForm } from "@/components/forms/CustomDesignForm";
import { buildCustomDesignMessage, buildWhatsAppUrl } from "@/lib/utils/whatsapp";

export const metadata: Metadata = {
  title: "Custom Couture",
  description:
    "Commission a bespoke bridal lehenga, heirloom saree blouse, or custom-dyed festive silhouette with PITAARA by PREET.",
};

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Personal Consultation",
    body: "Meet Preet at the studio or over a video consultation to discuss your ceremony, palette, silhouette, and timeline.",
  },
  {
    step: "02",
    title: "Swatching & Sketch",
    body: "Review hand-dyed silk, Chanderi, and organza swatches alongside embroidery samples tailored to your vision.",
  },
  {
    step: "03",
    title: "Artisan Karigari",
    body: "Your garment is cut to your exact measurements and hand-embroidered on the adda over 3 to 7 weeks.",
  },
  {
    step: "04",
    title: "Fittings & Handover",
    body: "Refined trial fittings ensure effortless drape and comfort before your finished couture is steamed and packed in muslin.",
  },
];

export default function CustomDesignPage() {
  return (
    <div className="bg-[var(--bg-ivory)]">
      {/* Editorial Intro */}
      <section className="bg-[var(--bg-cream)] py-16 hairline-b lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-6">
            <p className="eyebrow-label mb-3">Bespoke Atelier</p>
            <h1 className="font-editorial text-4xl leading-tight text-[var(--text-espresso)] sm:text-5xl">
              Custom-Designed Couture, Tailored to Your Story
            </h1>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-[var(--text-umber)] sm:text-base">
              Every custom commission at PITAARA by PREET is created from
              scratch — from custom-dyed mulberry silks to bespoke neckline
              proportions and hand-worked zardozi borders.
            </p>
            <a
              href={buildWhatsAppUrl(buildCustomDesignMessage())}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-block bg-[var(--accent-burgundy)] px-7 py-3.5 text-xs uppercase tracking-[0.2em] text-[#FAF7F2] hover:bg-[var(--accent-burgundy-hover)]"
            >
              Book Via WhatsApp
            </a>
          </div>
          <div className="lg:col-span-6">
            <div className="relative aspect-[3/4] overflow-hidden bg-[var(--bg-parchment)]">
              <Image
                src="/images/custom-couture-1.jpg"
                alt="Bespoke couture sketches and fabric swatches"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4-Step Process */}
      <section className="mx-auto max-w-7xl px-4 py-18 sm:px-6 lg:px-10 lg:py-24">
        <div className="mb-12">
          <p className="eyebrow-label mb-2">How It Works</p>
          <h2 className="font-editorial text-3xl text-[var(--text-espresso)] sm:text-4xl">
            The Bespoke Process
          </h2>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((item) => (
            <div
              key={item.step}
              className="border-t border-[var(--border-hairline)] pt-6"
            >
              <span className="font-editorial text-2xl text-[var(--accent-gold)]">
                {item.step}
              </span>
              <h3 className="mt-3 font-editorial text-2xl text-[var(--text-espresso)]">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-umber)]">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Reference Photography & Enquiry Form */}
      <section className="bg-[var(--bg-cream)] py-18 hairline-t lg:py-24">
        <div className="mx-auto grid max-w-7xl items-start gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-10">
          <div className="space-y-6 lg:col-span-5">
            <div className="relative aspect-[4/3] overflow-hidden bg-[var(--bg-parchment)]">
              <Image
                src="/images/craftsmanship-atelier.jpg"
                alt="Hand zardozi embroidery on deep burgundy raw silk"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
            <div className="border border-[var(--border-hairline)] bg-[var(--bg-ivory)] p-6">
              <p className="eyebrow-label mb-2">Recommended Lead Time</p>
              <p className="text-sm leading-relaxed text-[var(--text-umber)]">
                We recommend reaching out 6–10 weeks ahead of bridal ceremonies
                and 3–5 weeks ahead of festive events. Rush commissions may be
                accommodated depending on atelier capacity.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <CustomDesignForm />
          </div>
        </div>
      </section>
    </div>
  );
}
