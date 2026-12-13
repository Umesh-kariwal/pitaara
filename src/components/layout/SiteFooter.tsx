import Link from "next/link";
import { BrandLogo } from "@/components/ui/BrandLogo";
import {
  BOUTIQUE_WHATSAPP_BASE_URL,
  BOUTIQUE_WHATSAPP_NUMBER,
} from "@/lib/utils/whatsapp";
import type { BrandSettings } from "@/types/boutique";

export function SiteFooter({ brand }: { brand?: BrandSettings }) {
  const whatsappUrl = brand?.whatsappUrl || BOUTIQUE_WHATSAPP_BASE_URL;
  const whatsappNumber = brand?.whatsappNumber || BOUTIQUE_WHATSAPP_NUMBER;
  const instagramHandle = brand?.instagramHandle || "@pitaara_by_preet";
  const tagline =
    brand?.tagline ||
    "Hand-embroidered Indian couture, heirloom weaves, bespoke bridal trousseaus, and curated occasionwear rentals.";

  return (
    <footer className="bg-[var(--bg-cream)] hairline-t text-[var(--text-espresso)]">
      <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <div className="mb-4">
              <BrandLogo variant="footer" logoUrl={brand?.logoUrl} />
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[var(--text-umber)]">
              {tagline}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-4 text-xs uppercase tracking-[0.16em]">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-[var(--accent-burgundy)] px-4 py-2 text-[#FAF7F2] hover:bg-[var(--accent-burgundy-hover)]"
              >
                WhatsApp {whatsappNumber}
              </a>
              <Link
                href="/contact"
                className="text-[var(--text-umber)] hover:text-[var(--text-espresso)]"
              >
                {instagramHandle}
              </Link>
            </div>
          </div>

          {/* Explore */}
          <div className="md:col-span-3">
            <h3 className="eyebrow-label mb-3">Explore</h3>
            <ul className="space-y-2 text-sm text-[var(--text-umber)]">
              <li>
                <Link href="/shop" className="hover:text-[var(--text-espresso)]">
                  Shop All Creations
                </Link>
              </li>
              <li>
                <Link
                  href="/custom-design"
                  className="hover:text-[var(--text-espresso)]"
                >
                  Custom Couture
                </Link>
              </li>
              <li>
                <Link
                  href="/rentals"
                  className="hover:text-[var(--text-espresso)]"
                >
                  Rental Archive
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[var(--text-espresso)]">
                  Brand Story
                </Link>
              </li>
            </ul>
          </div>

          {/* Client Care */}
          <div className="md:col-span-4">
            <h3 className="eyebrow-label mb-3">Concierge</h3>
            <ul className="space-y-2 text-sm text-[var(--text-umber)]">
              <li>
                <Link
                  href="/contact"
                  className="hover:text-[var(--text-espresso)]"
                >
                  Book a Studio Appointment
                </Link>
              </li>
              <li>
                <a
                  href={BOUTIQUE_WHATSAPP_BASE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[var(--text-espresso)]"
                >
                  Direct WhatsApp Styling
                </a>
              </li>
              <li className="pt-1 text-xs text-[var(--text-muted)]">
                Tue–Sun, 11:00 AM – 7:00 PM (By Appointment)
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 hairline-t text-xs text-[var(--text-muted)]">
          <p>© {new Date().getFullYear()} PITAARA by PREET. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
