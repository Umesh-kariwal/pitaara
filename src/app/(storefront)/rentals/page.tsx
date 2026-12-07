import type { Metadata } from "next";
import Image from "next/image";
import { MessageCircle } from "lucide-react";
import { getRentalItems } from "@/lib/services/boutique.service";
import { formatInr } from "@/lib/utils/format";
import { buildRentalEnquiryMessage, buildWhatsAppUrl } from "@/lib/utils/whatsapp";
import type { RentalAvailabilityStatus } from "@/types/boutique";

export const metadata: Metadata = {
  title: "Curated Rental Archive",
  description:
    "Rent handcrafted Indian bridal lehengas, Banarasi sarees, and festive couture from PITAARA by PREET.",
};

const RENTAL_STATUS_BADGE: Record<
  RentalAvailabilityStatus,
  { label: string; className: string }
> = {
  available: {
    label: "Available",
    className: "bg-[#FAF7F2]/95 text-[var(--text-espresso)]",
  },
  booked: {
    label: "Currently Booked",
    className: "bg-[var(--accent-burgundy)] text-[#FAF7F2]",
  },
  maintenance: {
    label: "In Atelier Care",
    className: "bg-[var(--bg-parchment)] text-[var(--text-umber)]",
  },
};

export default async function RentalsPage() {
  const rentals = await getRentalItems();

  return (
    <div className="bg-[var(--bg-ivory)]">
      {/* Header */}
      <section className="bg-[var(--bg-cream)] py-14 hairline-b sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <p className="eyebrow-label mb-3">Conscious Couture</p>
          <h1 className="font-editorial text-4xl text-[var(--text-espresso)] sm:text-5xl">
            The Rental Archive
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--text-umber)] sm:text-base">
            Wear authentic, hand-embroidered couture for your upcoming
            celebrations. Every rental includes minor fit adjustments, steam
            finishing, and specialist dry cleaning upon return.
          </p>
        </div>
      </section>

      {/* Rental Grid */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-10 lg:py-20">
        <div className="grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-2">
          {rentals.map((item) => {
            const cover =
              item.images.find((i) => i.isCover) ?? item.images[0];
            const status = RENTAL_STATUS_BADGE[item.availability];
            const rentalPrice = formatInr(item.rentalPriceInr);
            const waUrl = buildWhatsAppUrl(
              buildRentalEnquiryMessage({
                itemName: item.name,
                rentalPriceFormatted: rentalPrice,
              })
            );

            return (
              <article
                key={item.id}
                className="grid gap-6 border border-[var(--border-hairline)] bg-[var(--bg-card)] p-4 sm:grid-cols-12 sm:p-5"
              >
                <div className="relative aspect-[3/4] overflow-hidden bg-[var(--bg-cream)] sm:col-span-5">
                  {cover && (
                    <Image
                      src={cover.url}
                      alt={cover.alt || item.name}
                      fill
                      sizes="(max-width: 640px) 100vw, 240px"
                      className="object-cover object-top"
                    />
                  )}
                  <span
                    className={`absolute left-3 top-3 px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] ${status.className}`}
                  >
                    {status.label}
                  </span>
                </div>

                <div className="flex flex-col justify-between sm:col-span-7">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.16em] text-[var(--accent-gold)]">
                      {item.categoryName} • {item.rentalDurationDays}-Day Rental
                    </p>
                    <h2 className="mt-1.5 font-editorial text-2xl text-[var(--text-espresso)]">
                      {item.name}
                    </h2>
                    <div className="mt-3 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                      <span className="text-lg font-medium text-[var(--text-espresso)]">
                        {rentalPrice}
                      </span>
                      <span className="text-xs text-[var(--text-muted)]">
                        + {formatInr(item.securityDepositInr)} refundable deposit
                      </span>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-[var(--text-umber)]">
                      {item.description}
                    </p>
                    <p className="mt-2.5 text-xs text-[var(--text-muted)]">
                      {item.fabricAndCraft}
                    </p>

                    <div className="mt-4">
                      <span className="text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                        Available Sizes:{" "}
                      </span>
                      <span className="text-xs text-[var(--text-espresso)]">
                        {item.sizes.join(" / ")}
                      </span>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 hairline-t">
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 bg-[var(--accent-burgundy)] px-5 py-3 text-xs uppercase tracking-[0.18em] text-[#FAF7F2] transition-colors hover:bg-[var(--accent-burgundy-hover)]"
                    >
                      <MessageCircle className="h-3.5 w-3.5" strokeWidth={1.5} />
                      Enquire for Rental Dates
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Rental Policy */}
      <section className="bg-[var(--bg-cream)] py-16 hairline-t lg:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-10">
          <p className="eyebrow-label mb-2">Atelier Guidelines</p>
          <h2 className="font-editorial text-3xl text-[var(--text-espresso)]">
            Rental Policy & Care
          </h2>

          <div className="mt-8 grid gap-8 sm:grid-cols-2">
            <div>
              <h3 className="text-xs uppercase tracking-[0.18em] text-[var(--text-espresso)]">
                Duration & Fittings
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-umber)]">
                Standard rentals cover a 4-day window (pickup one day prior,
                return one day after your event). Complimentary minor margin
                alterations are included without cutting original fabric.
              </p>
            </div>
            <div>
              <h3 className="text-xs uppercase tracking-[0.18em] text-[var(--text-espresso)]">
                Security Deposit & Cleaning
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-umber)]">
                A refundable security deposit is collected at handover and
                returned within 48 hours of garment inspection. Please do not
                wash, iron, or pin through delicate zardozi — specialist dry
                cleaning is handled by our atelier.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
