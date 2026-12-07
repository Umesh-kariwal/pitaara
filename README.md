# PITAARA by PREET — Luxury Indian Fashion Boutique

A bespoke, editorial Next.js App Router web application and mobile-first Owner Studio for **PITAARA by PREET**, featuring Indian bridal & festive couture, handloom drapes, custom commissions, and a curated rental archive.

## Phase 1 Scope (Current)

This release completes the **Product Design, Design System, Customer Website, and Mobile-First Admin Dashboard** using clearly separated temporary mock data (`src/lib/data/mock-data.ts`) behind clean service boundaries (`src/lib/services/*`).

- **No fake authentication or hardcoded credentials** are included.
- **No Neon PostgreSQL or Cloudinary secrets** are connected or exposed in browser code.

## Tech Stack

- **Framework:** Next.js App Router (TypeScript strict mode)
- **Styling:** Tailwind CSS v4 with custom editorial design tokens (`src/app/globals.css`)
- **Typography:** `Cormorant Garamond` (Display / Editorial Serif) & `DM Sans` (Body / UI)
- **Forms & Validation:** React Hook Form + Zod (`src/lib/validation/schemas.ts`)
- **Motion:** Framer Motion (restrained, reduced-motion-aware reveals)
- **Icons:** Lucide React

## Project Structure

```
src/
├── app/
│   ├── (storefront)/           # Customer-facing boutique pages
│   │   ├── page.tsx            # Art-directed luxury homepage
│   │   ├── shop/               # Collection & filtering catalog + [slug] detail page
│   │   ├── custom-design/      # Bespoke couture process & consultation form
│   │   ├── rentals/            # Curated rental archive & policy
│   │   ├── about/              # Brand story with editable founder placeholders
│   │   └── contact/            # WhatsApp concierge, studio details & enquiry form
│   ├── admin/                  # Mobile-first Owner Studio (/admin/*)
│   │   ├── page.tsx            # Calm overview & quick actions
│   │   ├── products/           # Product list, Add (/new), Edit (/[id])
│   │   ├── categories/         # Category management
│   │   ├── collections/        # Editorial collections
│   │   ├── homepage/           # Announcement & hero editor
│   │   ├── rentals/            # Rental availability status
│   │   ├── enquiries/          # Customer enquiries + WhatsApp reply
│   │   └── settings/           # Brand & studio settings
│   ├── sitemap.ts              # Dynamic SEO sitemap
│   └── robots.ts               # Search engine directives (disallows /admin)
├── components/
│   ├── admin/                  # AdminShell, ProductForm, MediaUploader, managers
│   ├── forms/                  # CustomDesignForm, ContactEnquiryForm
│   ├── layout/                 # SiteHeader, SiteFooter
│   ├── shop/                   # ShopCatalogClient, ProductDetailClient
│   └── ui/                     # ProductCard, MotionReveal
├── lib/
│   ├── config/env.ts           # Server-only env boundary & public config
│   ├── data/mock-data.ts       # Temporary Phase 1 mock dataset
│   ├── services/               # Data access & media validation boundaries
│   ├── utils/                  # INR formatting, slugify, WhatsApp URL builders
│   └── validation/schemas.ts   # Shared Zod schemas
└── types/boutique.ts           # Strict TypeScript domain models
```

## Local Development

```bash
npm install
npm run dev
```

Run production type-check, lint, and build verification:

```bash
npm run lint
npm run build
```

## Phase 2 Integration Plan (Neon PostgreSQL & Cloudinary)

1. **Database (Neon PostgreSQL):**
   - Replace mock implementations in `src/lib/services/boutique.service.ts` with parameterized SQL queries inside server-only modules.
   - Add audit logging for all admin mutations (`CREATE`, `UPDATE`, `ARCHIVE`, `DELETE`).
2. **Authentication & Security:**
   - Protect `/admin/*` and `/api/admin/*` with server-verified HTTP-only session cookies, CSRF protection, and rate limiting on public enquiry endpoints.
3. **Media Architecture (Cloudinary):**
   - Client requests short-lived signed upload parameters from an authenticated `POST /api/admin/media/sign` Route Handler (`CLOUDINARY_API_SECRET` remains strictly server-side).
   - Store `cloudinaryPublicId`, `url`, `width`, and `height` in PostgreSQL.
   - On permanent product deletion: record a deletion intent/audit entry first, verify asset reference counts so shared assets are never deleted, and perform idempotent server-side Cloudinary deletion with retry handling.
