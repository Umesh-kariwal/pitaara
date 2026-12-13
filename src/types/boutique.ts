export type PublishStatus = "draft" | "published" | "archived";

export type AvailabilityStatus =
  | "in_stock"
  | "made_to_order"
  | "low_stock"
  | "sold_out";

export type RentalAvailabilityStatus =
  | "available"
  | "booked"
  | "maintenance";

export interface MediaAsset {
  id: string;
  url: string;
  alt: string;
  /** Cloudinary public_id for future production media management */
  cloudinaryPublicId?: string;
  width?: number;
  height?: number;
  isCover?: boolean;
  order: number;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image?: string;
  displayOrder: number;
  isActive: boolean;
}

export interface Collection {
  id: string;
  name: string;
  slug: string;
  subtitle: string;
  description: string;
  coverImage: string;
  isFeatured: boolean;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  priceInr: number;
  categoryId: string;
  categoryName: string;
  collectionId?: string;
  collectionName?: string;
  description: string;
  fabricAndCraft: string;
  careInstructions: string;
  deliveryEstimate: string;
  sizes: string[];
  availability: AvailabilityStatus;
  status: PublishStatus;
  isFeatured: boolean;
  isNewArrival: boolean;
  isBestseller: boolean;
  isDesignerSelection: boolean;
  images: MediaAsset[];
  createdAt: string;
  updatedAt: string;
}

export interface RentalItem {
  id: string;
  name: string;
  slug: string;
  categoryName: string;
  rentalPriceInr: number;
  securityDepositInr: number;
  rentalDurationDays: number;
  sizes: string[];
  description: string;
  fabricAndCraft: string;
  availability: RentalAvailabilityStatus;
  images: MediaAsset[];
  isFeatured: boolean;
}

export type EnquiryType =
  | "product"
  | "custom_design"
  | "rental"
  | "general"
  | "hiring";
export type EnquiryStatus = "new" | "in_discussion" | "resolved";

export interface Enquiry {
  id: string;
  type: EnquiryType;
  customerName: string;
  phone: string;
  email?: string;
  occasion?: string;
  preferredTimeline?: string;
  referenceItemName?: string;
  message: string;
  status: EnquiryStatus;
  createdAt: string;
}

export interface HomepageConfig {
  announcementText: string;
  showAnnouncement: boolean;
  heroEyebrow: string;
  heroTitle: string;
  heroSubtitle: string;
  heroCtaLabel: string;
  heroImage: string;
  brandIntroEyebrow: string;
  brandIntroHeading: string;
  brandIntroBody: string;
  craftsmanshipTitle: string;
  craftsmanshipBody: string;
  craftsmanshipImage: string;
  showHiringSection?: boolean;
  hiringHeading?: string;
  hiringSubheading?: string;
}

export interface BrandSettings {
  brandName: string;
  tagline: string;
  logoUrl?: string;
  whatsappNumber: string;
  whatsappUrl: string;
  instagramHandle: string;
  instagramUrl: string;
  email: string;
  atelierAddress: string;
  atelierHours: string;
}
