import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "The Atelier & Brand Story",
  description:
    "Discover the craft, heritage textiles, and designer-led philosophy behind PITAARA by PREET.",
};

export default function AboutPage() {
  return (
    <div className="bg-[var(--bg-ivory)]">
      {/* Editorial Header */}
      <section className="mx-auto max-w-5xl px-4 py-16 text-center sm:px-6 lg:py-24">
        <p className="eyebrow-label mb-3">Our Story</p>
        <h1 className="font-editorial text-4xl leading-tight text-[var(--text-espresso)] sm:text-5xl lg:text-6xl">
          PITAARA by PREET
        </h1>
        <p className="mx-auto mt-5 max-w-2xl font-editorial text-xl italic text-[var(--text-umber)] sm:text-2xl">
          &ldquo;A treasure chest of heirloom textiles, quiet artistry, and
          silhouettes made to honour the moments you remember.&rdquo;
        </p>
      </section>

      {/* Designer Narrative with Explicit Editable Placeholders */}
      <section className="bg-[var(--bg-cream)] py-16 hairline-t hairline-b lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-5">
            <div className="relative aspect-[3/4] overflow-hidden rounded-3xl bg-[var(--bg-parchment)] shadow-sm">
              <Image
                src="/images/founder-preet.jpg"
                alt="Preet Kaur — Founder & Designer, PITAARA by PREET"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover object-top"
              />
            </div>
          </div>

          <div className="space-y-6 lg:col-span-7 lg:pl-6">
            <p className="eyebrow-label">The Founder&apos;s Note</p>
            <h2 className="font-editorial text-3xl text-[var(--text-espresso)] sm:text-4xl">
              Thoughtful Couture, Led by Preet Kaur
            </h2>

            <div className="space-y-4 text-sm leading-relaxed text-[var(--text-umber)] sm:text-base">
              <p className="border-l-2 border-[var(--accent-gold)] pl-4 italic text-[var(--text-espresso)]">
                &ldquo;PITAARA by PREET was born in Udaipur with a simple wish:
                to craft traditional Rajputi Poshaks, sarees, and custom ethnic
                silhouettes from scratch that feel deeply personal to every woman
                who wears them.&rdquo;
              </p>
              <p>
                From transforming cherished heirloom sarees into bespoke Rajputi
                Poshaks to stitching made-to-measure bridal lehengas, festive
                shararas, kids&apos; kurta sets, and handmade potli pouches, every
                piece is thoughtfully proportioned in our Udaipur atelier.
              </p>
              <p>
                Whether you visit us in Udaipur or connect with Preet Kaur
                1-on-1 over video consultation, we guide every fabric, border,
                and fitting detail—with both bespoke tailoring and curated
                rentals available.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Craftsmanship */}
      <section className="mx-auto max-w-7xl px-4 py-18 sm:px-6 lg:px-10 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="eyebrow-label mb-3">Karigari & Textiles</p>
            <h2 className="font-editorial text-3xl text-[var(--text-espresso)] sm:text-4xl">
              Honouring the Hands Behind Every Stitch
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[var(--text-umber)] sm:text-base">
              Every PITAARA garment begins on the loom or the wooden adda frame.
              We work with pure mulberry silks, handwoven Chanderi, and sheer
              silk organza, eschewing synthetic shortcuts in favour of materials
              that drape gracefully and age like heirlooms.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/shop"
                className="bg-[var(--accent-burgundy)] px-7 py-3.5 text-xs uppercase tracking-[0.2em] text-[#FAF7F2] hover:bg-[var(--accent-burgundy-hover)]"
              >
                Explore Collections
              </Link>
              <Link
                href="/contact"
                className="border border-[var(--text-espresso)] px-6 py-3.5 text-xs uppercase tracking-[0.2em] text-[var(--text-espresso)] hover:bg-[var(--text-espresso)] hover:text-[#FAF7F2]"
              >
                Visit the Atelier
              </Link>
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden bg-[var(--bg-cream)]">
              <Image
                src="/images/craftsmanship-atelier.jpg"
                alt="Master artisan zardozi embroidery"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
