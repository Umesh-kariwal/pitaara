import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";
import {
  getEnquiries,
  getPublishedProducts,
  getRentalItems,
} from "@/lib/services/boutique.service";

export const dynamic = "force-dynamic";

export default async function AdminOverviewPage() {
  const [products, rentals, enquiries] = await Promise.all([
    getPublishedProducts({ includeDrafts: true }),
    getRentalItems(),
    getEnquiries(),
  ]);

  const publishedCount = products.filter((p) => p.status === "published").length;
  const draftCount = products.filter((p) => p.status === "draft").length;
  const newEnquiriesCount = enquiries.filter((e) => e.status === "new").length;

  return (
    <div className="space-y-8">
      {/* Greeting & Primary Mobile Action */}
      <div className="flex flex-col justify-between gap-4 pb-6 hairline-b sm:flex-row sm:items-end">
        <div>
          <p className="eyebrow-label mb-1">Welcome Back, Preet</p>
          <h1 className="font-editorial text-3xl text-[var(--text-espresso)] sm:text-4xl">
            Boutique Overview
          </h1>
          <p className="mt-1 text-sm text-[var(--text-umber)]">
            Manage your outfits, rentals, homepage highlights, and customer
            enquiries.
          </p>
        </div>

        <Link
          href="/admin/products/new"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--accent-burgundy)] px-6 py-3 text-xs uppercase tracking-[0.18em] text-[#FAF7F2] hover:bg-[var(--accent-burgundy-hover)]"
        >
          <Plus className="h-4 w-4" strokeWidth={1.5} />
          Add New Outfit
        </Link>
      </div>

      {/* Calm Summary Cards (No noisy charts) */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="border border-[var(--border-hairline)] bg-[var(--bg-card)] p-6">
          <p className="text-xs uppercase tracking-[0.16em] text-[var(--text-muted)]">
            Outfits in Boutique
          </p>
          <p className="mt-2 font-editorial text-4xl text-[var(--text-espresso)]">
            {publishedCount}
          </p>
          <p className="mt-1 text-xs text-[var(--text-umber)]">
            {draftCount} saved as draft
          </p>
        </div>

        <div className="border border-[var(--border-hairline)] bg-[var(--bg-card)] p-6">
          <p className="text-xs uppercase tracking-[0.16em] text-[var(--text-muted)]">
            Rental Pieces
          </p>
          <p className="mt-2 font-editorial text-4xl text-[var(--text-espresso)]">
            {rentals.length}
          </p>
          <p className="mt-1 text-xs text-[var(--text-umber)]">
            {rentals.filter((r) => r.availability === "available").length}{" "}
            currently available
          </p>
        </div>

        <div className="border border-[var(--border-hairline)] bg-[var(--bg-card)] p-6">
          <p className="text-xs uppercase tracking-[0.16em] text-[var(--text-muted)]">
            New Enquiries
          </p>
          <p className="mt-2 font-editorial text-4xl text-[var(--accent-burgundy)]">
            {newEnquiriesCount}
          </p>
          <p className="mt-1 text-xs text-[var(--text-umber)]">
            {enquiries.length} total enquiries
          </p>
        </div>
      </div>

      {/* Quick Touch-Friendly Shortcuts */}
      <div>
        <h2 className="mb-4 text-xs uppercase tracking-[0.18em] text-[var(--text-muted)]">
          Quick Actions
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              href: "/admin/products",
              title: "Manage Outfits",
              desc: "Edit prices, photos, availability, or publish drafts.",
            },
            {
              href: "/admin/enquiries",
              title: "Customer Enquiries",
              desc: "Reply to bespoke & rental requests on WhatsApp.",
            },
            {
              href: "/admin/homepage",
              title: "Edit Homepage",
              desc: "Update the announcement banner and hero headline.",
            },
            {
              href: "/admin/rentals",
              title: "Update Rental Status",
              desc: "Mark rental pieces as Available or Currently Booked.",
            },
            {
              href: "/admin/categories",
              title: "Categories & Collections",
              desc: "Organize how outfits are grouped in the shop.",
            },
            {
              href: "/admin/settings",
              title: "Brand Settings",
              desc: "Update WhatsApp number, Instagram, and studio hours.",
            },
          ].map((card) => (
            <Link
              key={card.href}
              href={card.href}
              className="group flex items-start justify-between gap-4 border border-[var(--border-hairline)] bg-[var(--bg-card)] p-5 transition-colors hover:border-[var(--accent-burgundy)]"
            >
              <div>
                <h3 className="font-editorial text-2xl text-[var(--text-espresso)] group-hover:text-[var(--accent-burgundy)]">
                  {card.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[var(--text-umber)]">
                  {card.desc}
                </p>
              </div>
              <ArrowRight
                className="mt-1 h-4 w-4 shrink-0 text-[var(--text-muted)] group-hover:text-[var(--accent-burgundy)]"
                strokeWidth={1.5}
              />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
