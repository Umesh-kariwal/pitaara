import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MessageCircle, Scissors, ShieldCheck, Sparkles } from "lucide-react";

export const revalidate = 300;
import { AtelierRail } from "@/components/boutique/AtelierRail";
import {
  CategoryFeatureTriptych,
  ClientLoveSection,
  PitaaraStyleGallery,
  WeAreHiringSection,
  WhyChoosePitaara,
} from "@/components/boutique/BoutiqueTrustSections";
import { EditorialHero } from "@/components/boutique/EditorialHero";
import { ShopTheLookStage } from "@/components/boutique/ShopTheLookStage";
import { ProductCard } from "@/components/ui/ProductCard";
import {
  getCategories,
  getHomepageConfig,
  getPublishedProducts,
  getRentalItems,
} from "@/lib/services/boutique.service";
import { formatInr } from "@/lib/utils/format";

export default async function HomePage() {
  const [categories, products, rentals, homepageConfig] = await Promise.all([
    getCategories(true),
    getPublishedProducts({ sort: "featured" }),
    getRentalItems(),
    getHomepageConfig(),
  ]);

  const newArrivals = products.filter((p) => p.isNewArrival).slice(0, 8);
  const featuredRentals = rentals.filter((r) => r.isFeatured).slice(0, 3);

  return (
    <div className="bg-[var(--bg-ivory)] pb-14">
      {/* 1. 10-CATEGORY VISUAL STORY STRIP */}
      <section className="mx-auto max-w-[1440px] px-4 pt-3 pb-1 sm:px-6 lg:px-8">
        <div className="flex gap-4 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:justify-center lg:gap-6">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/shop?category=${cat.slug}`}
              className="group flex shrink-0 flex-col items-center gap-1.5"
            >
              <div className="relative h-15 w-15 overflow-hidden rounded-full ring-1 ring-[var(--accent-gold)]/60 ring-offset-2 ring-offset-[var(--bg-ivory)] transition-transform duration-300 group-hover:scale-105 sm:h-17 sm:w-17">
                <Image
                  src={cat.image ?? "/images/bridal-lehenga-1.jpg"}
                  alt={cat.name}
                  fill
                  sizes="68px"
                  className="object-cover object-top"
                />
              </div>
              <span className="max-w-[78px] truncate text-[11px] font-medium text-[var(--text-umber)] group-hover:text-[var(--accent-burgundy)]">
                {cat.name}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 1.5 FULL-BLEED EDITORIAL COUTURE HERO (Mobile & Desktop Triptych) */}
      <EditorialHero />

      {/* 2. ATELIER TRUST PILLARS */}
      <section className="mx-auto max-w-[1440px] px-4 pt-6 pb-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-3 rounded-2xl border border-[var(--border-hairline)]/70 bg-[#FFFFFF] px-4 py-4 sm:grid-cols-4 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FAF7F2] text-[var(--accent-burgundy)]">
              <Scissors className="h-4 w-4" strokeWidth={1.6} />
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--text-espresso)]">
                Custom Tailored
              </p>
              <p className="text-[11px] text-[var(--text-muted)]">
                Made to your exact fit
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FAF7F2] text-[var(--accent-burgundy)]">
              <Sparkles className="h-4 w-4" strokeWidth={1.6} />
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--text-espresso)]">
                Pure Karigari
              </p>
              <p className="text-[11px] text-[var(--text-muted)]">
                Handloom silks & zari
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FAF7F2] text-[var(--accent-burgundy)]">
              <MessageCircle className="h-4 w-4" strokeWidth={1.6} />
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--text-espresso)]">
                Video Styling
              </p>
              <p className="text-[11px] text-[var(--text-muted)]">
                1-on-1 with Preet
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FAF7F2] text-[var(--accent-burgundy)]">
              <ShieldCheck className="h-4 w-4" strokeWidth={1.6} />
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--text-espresso)]">
                Insured Delivery
              </p>
              <p className="text-[11px] text-[var(--text-muted)]">
                India & worldwide
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. EXPLORE ALL CREATIONS — IMMEDIATE SHOPPABLE GRID (2-COL MOBILE / 4-COL DESKTOP) */}
      <section className="mx-auto max-w-[1440px] px-4 pt-6 pb-8 sm:px-6 lg:px-8 lg:pt-8">
        <div className="mb-5 flex items-baseline justify-between">
          <div>
            <p className="eyebrow-label mb-1">Fresh From the Atelier</p>
            <h2 className="font-editorial text-2xl text-[var(--text-espresso)] sm:text-3xl">
              Explore All Creations
            </h2>
          </div>
          <Link
            href="/shop"
            className="inline-flex items-center gap-1.5 rounded-full bg-[var(--bg-cream)] px-4 py-2 text-xs font-medium text-[var(--accent-burgundy)] hover:bg-[var(--bg-parchment)]"
          >
            View All ({products.length})
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-x-3.5 gap-y-7 sm:grid-cols-3 sm:gap-x-5 lg:grid-cols-4 lg:gap-x-6">
          {newArrivals.map((product, idx) => (
            <ProductCard
              key={product.id}
              product={product}
              priority={idx < 4}
            />
          ))}
        </div>
      </section>

      {/* 4. INTERACTIVE SHOP-THE-LOOK STAGE */}
      <div id="showcase-builder" className="scroll-mt-20">
        <div className="mx-auto max-w-[1440px] px-4 pt-4 pb-1 sm:px-6 lg:px-8">
          <p className="eyebrow-label">Curated Ensemble Builder</p>
          <h2 className="mt-0.5 font-editorial text-2xl text-[var(--text-espresso)] sm:text-3xl">
            Style &amp; Shop the Look
          </h2>
        </div>
        <ShopTheLookStage />
      </div>

      {/* 5. INTERACTIVE BOUTIQUE RAIL WITH WOODEN HANGERS */}
      <AtelierRail products={products} categories={categories} />

      {/* 5.5 FEATURED CATEGORY TRIPTYCH (POSHAK • KURTAS • SHARARAS) */}
      <CategoryFeatureTriptych />

      {/* 6. WHY CHOOSE PITAARA + CLIENT REVIEWS + WE ARE HIRING + #PitaaraByPreetStyle */}
      <WhyChoosePitaara />
      <ClientLoveSection />
      {homepageConfig.showHiringSection !== false && (
        <WeAreHiringSection
          heading={homepageConfig.hiringHeading}
          subheading={homepageConfig.hiringSubheading}
        />
      )}
      <PitaaraStyleGallery />

      {/* 5. BESPOKE & RENTALS — VISUAL 2-CARD SHOWCASE */}
      <section className="mx-auto max-w-[1440px] px-4 pt-14 sm:px-6 lg:px-8">
        <div className="grid gap-5 md:grid-cols-2">
          <Link
            href="/custom-design"
            className="group relative aspect-[4/3] overflow-hidden rounded-3xl bg-[var(--bg-cream)]"
          >
            <Image
              src="/images/custom-couture-1.jpg"
              alt="Custom Couture by PITAARA by PREET"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#241A15]/82 via-[#241A15]/20 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-[#FAF7F2]">
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#C9B382]">
                Made Exclusively For You
              </p>
              <h3 className="mt-1 font-editorial text-3xl">
                Custom-Designed Couture
              </h3>
              <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#FAF7F2] px-4 py-2 text-[11px] font-medium uppercase tracking-[0.15em] text-[#241A15]">
                Book Consultation
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </Link>

          <Link
            href="/rentals"
            className="group relative aspect-[4/3] overflow-hidden rounded-3xl bg-[var(--bg-cream)]"
          >
            <Image
              src={
                featuredRentals[0]?.images[0]?.url ??
                "/images/emerald-sharara-1.jpg"
              }
              alt="Curated Rental Archive"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#241A15]/82 via-[#241A15]/20 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-[#FAF7F2]">
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#C9B382]">
                4-Day Wedding &amp; Festive Rentals • From{" "}
                {formatInr(featuredRentals[1]?.rentalPriceInr ?? 8500)}
              </p>
              <h3 className="mt-1 font-editorial text-3xl">
                The Rental Archive
              </h3>
              <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#FAF7F2] px-4 py-2 text-[11px] font-medium uppercase tracking-[0.15em] text-[#241A15]">
                Browse Rentals
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </Link>
        </div>
      </section>
    </div>
  );
}
