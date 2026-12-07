"use client";

import { useState } from "react";
import Image from "next/image";
import { formatInr } from "@/lib/utils/format";
import type { RentalAvailabilityStatus, RentalItem } from "@/types/boutique";

export function RentalsManagerClient({
  initialRentals,
}: {
  initialRentals: RentalItem[];
}) {
  const [rentals, setRentals] = useState<RentalItem[]>(initialRentals);
  const [feedback, setFeedback] = useState<string | null>(null);

  const updateStatus = (id: string, status: RentalAvailabilityStatus) => {
    setRentals((prev) =>
      prev.map((r) => (r.id === id ? { ...r, availability: status } : r))
    );
    setFeedback("Rental availability updated in preview.");
  };

  return (
    <div className="max-w-4xl space-y-6">
      <div className="pb-5 hairline-b">
        <h1 className="font-editorial text-3xl text-[var(--text-espresso)]">
          Rental Archive
        </h1>
        <p className="mt-1 text-xs text-[var(--text-muted)]">
          Quickly update whether a rental outfit is Available, Booked, or in
          Atelier Care.
        </p>
      </div>

      {feedback && (
        <div className="border border-[var(--border-hairline)] bg-[var(--bg-cream)] px-4 py-3 text-xs">
          {feedback}
        </div>
      )}

      <div className="space-y-3">
        {rentals.map((item) => {
          const cover = item.images[0];
          return (
            <div
              key={item.id}
              className="flex flex-col justify-between gap-4 border border-[var(--border-hairline)] bg-[var(--bg-card)] p-4 sm:flex-row sm:items-center"
            >
              <div className="flex items-center gap-4">
                <div className="relative h-20 w-16 shrink-0 overflow-hidden bg-[var(--bg-cream)]">
                  {cover && (
                    <Image
                      src={cover.url}
                      alt={item.name}
                      fill
                      sizes="64px"
                      className="object-cover object-top"
                    />
                  )}
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.16em] text-[var(--accent-gold)]">
                    {item.categoryName} • {item.rentalDurationDays} Days
                  </p>
                  <h2 className="mt-0.5 font-editorial text-xl text-[var(--text-espresso)]">
                    {item.name}
                  </h2>
                  <p className="text-xs text-[var(--text-umber)]">
                    {formatInr(item.rentalPriceInr)} rental •{" "}
                    {formatInr(item.securityDepositInr)} deposit
                  </p>
                </div>
              </div>

              <select
                value={item.availability}
                onChange={(e) =>
                  updateStatus(
                    item.id,
                    e.target.value as RentalAvailabilityStatus
                  )
                }
                aria-label={`Availability for ${item.name}`}
                className="border border-[var(--border-hairline)] bg-[var(--bg-ivory)] px-3.5 py-2 text-xs uppercase tracking-[0.14em] focus:border-[var(--accent-burgundy)] focus:outline-none"
              >
                <option value="available">Available</option>
                <option value="booked">Currently Booked</option>
                <option value="maintenance">In Atelier Care</option>
              </select>
            </div>
          );
        })}
      </div>
    </div>
  );
}
