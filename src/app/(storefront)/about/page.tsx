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
            <div className="relative aspect-[3/4] overflow-hidden bg-[var(--bg-parchment)]">
              <Image
                src="/images/ivory-anarkali-1.jpg"
                alt="PITAARA by PREET editorial portrait"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover object-top"
              />
            </div>
          </div>

          <div className="space-y-6 lg:col-span-7 lg:pl-6">
            <p className="eyebrow-label">The Founder&apos;s Note</p>
            <h2 className="font-editorial text-3xl text-[var(--text-espresso)] sm:text-4xl">
              Thoughtful Couture, Led by Preet
            </h2>

            <div className="space-y-4 text-sm leading-relaxed text-[var(--text-umber)] sm:text-base">
              <p className="border-l-2 border-[var(--accent-gold)] pl-4 italic text-[var(--text-espresso)]">
                [Editable Content Placeholder — Founder Story: Share Preet&apos;s
                personal journey, design background, and what inspired the
                founding of PITAARA by PREET.]
              </p>
              <p>
                [Editable Content Placeholder — Design Philosophy: Describe how
                the boutique balances traditional Indian textiles such as
                Banarasi katan silk, Chanderi, and hand-worked zardozi with
                refined, wearable silhouettes for modern celebrations.]
              </p>
              <p>
                [Editable Content Placeholder — Studio & Clientele: Add details
                about your studio city, private bridal consultations, and
                personal approach to every custom fitting.]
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
