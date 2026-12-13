import { z } from "zod";

export const productFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(3, "Product name must be at least 3 characters")
    .max(120, "Product name must be under 120 characters"),
  priceInr: z
    .number({ invalid_type_error: "Please enter a valid price in INR" })
    .min(500, "Price must be at least ₹500")
    .max(2500000, "Price exceeds maximum allowed value"),
  categoryId: z.string().min(1, "Please select a category"),
  collectionId: z.string().optional(),
  description: z
    .string()
    .trim()
    .min(20, "Please provide a clear description (at least 20 characters)")
    .max(2000),
  fabricAndCraft: z
    .string()
    .trim()
    .min(5, "Please describe the fabric and embroidery")
    .max(600),
  careInstructions: z.string().trim().max(300).optional(),
  deliveryEstimate: z.string().trim().max(120).optional(),
  sizes: z.array(z.string()).min(1, "Select at least one size or 'Custom Fit'"),
  availability: z.enum(["in_stock", "made_to_order", "low_stock", "sold_out"]),
  status: z.enum(["draft", "published", "archived"]),
  isFeatured: z.boolean(),
  isNewArrival: z.boolean().optional(),
  isBestseller: z.boolean().optional(),
});

export type ProductFormValues = z.infer<typeof productFormSchema>;

export const customDesignEnquirySchema = z.object({
  customerName: z.string().trim().min(2, "Please enter your name").max(80),
  phone: z
    .string()
    .trim()
    .min(8, "Please enter a valid phone or WhatsApp number")
    .max(20),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address")
    .optional()
    .or(z.literal("")),
  occasion: z.string().trim().min(2, "Please mention the occasion").max(100),
  preferredTimeline: z.string().trim().min(2, "Please share your event date or timeline").max(100),
  outfitType: z.string().trim().min(2, "Please select or describe the silhouette").max(80),
  budgetRange: z.string().trim().max(80).optional(),
  message: z
    .string()
    .trim()
    .min(15, "Please share a few details about your vision, colors, or sizing")
    .max(1500),
});

export type CustomDesignEnquiryValues = z.infer<typeof customDesignEnquirySchema>;

export const contactEnquirySchema = z.object({
  customerName: z.string().trim().min(2, "Please enter your name").max(80),
  phone: z
    .string()
    .trim()
    .min(8, "Please enter a valid phone or WhatsApp number")
    .max(20),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address")
    .optional()
    .or(z.literal("")),
  subject: z.string().trim().min(2, "Please enter a subject").max(120),
  message: z
    .string()
    .trim()
    .min(10, "Please write a short message")
    .max(1500),
});

export type ContactEnquiryValues = z.infer<typeof contactEnquirySchema>;

export const categorySchema = z.object({
  name: z.string().trim().min(2, "Category name is required").max(60),
  description: z.string().trim().max(300).optional(),
  isActive: z.boolean(),
});

export const homepageConfigSchema = z.object({
  announcementText: z.string().trim().max(180),
  showAnnouncement: z.boolean(),
  heroEyebrow: z.string().trim().min(2).max(80),
  heroTitle: z.string().trim().min(4).max(120),
  heroSubtitle: z.string().trim().min(10).max(300),
  heroCtaLabel: z.string().trim().min(2).max(40),
  brandIntroHeading: z.string().trim().min(4).max(140),
  brandIntroBody: z.string().trim().min(15).max(500),
  showHiringSection: z.boolean().optional(),
  hiringHeading: z.string().trim().max(120).optional(),
  hiringSubheading: z.string().trim().max(260).optional(),
});

export const brandSettingsSchema = z.object({
  brandName: z.string().trim().min(2).max(80),
  tagline: z.string().trim().max(160),
  logoUrl: z.string().trim().optional().or(z.literal("")),
  whatsappNumber: z.string().trim().min(8).max(24),
  instagramHandle: z.string().trim().min(2).max(60),
  email: z.string().trim().email("Enter a valid email address"),
  atelierAddress: z.string().trim().min(4).max(250),
  atelierHours: z.string().trim().min(4).max(120),
});
