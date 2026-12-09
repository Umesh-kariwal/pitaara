import type {
  BrandSettings,
  Category,
  Collection,
  Enquiry,
  HomepageConfig,
  Product,
  RentalItem,
} from "@/types/boutique";

/**
 * PHASE 1 MOCK DATA — 72-Product Boutique Catalog across 8 Categories
 * ---------------------------------------------------------------------------
 * Temporary frontend development dataset for PITAARA by PREET.
 * All data access goes through src/lib/services/* interfaces so Phase 2
 * Neon PostgreSQL + Cloudinary integration requires zero UI rewrites.
 */

export const MOCK_CATEGORIES: Category[] = [
  {
    id: "cat-bridal",
    name: "Bridal Lehengas",
    slug: "bridal-lehengas",
    description: "Heirloom zardozi and raw silk bridal couture.",
    image: "/images/bridal-lehenga-1.jpg",
    displayOrder: 3,
    isActive: true,
  },
  {
    id: "cat-festive",
    name: "Rajputi Poshak",
    slug: "festive-lehengas",
    description: "Royal Udaipur Rajputi Poshaks & custom saree-to-poshak couture.",
    image: "/images/lookbook-rajputi-poshak.jpg",
    displayOrder: 4,
    isActive: true,
  },
  {
    id: "cat-banarasi",
    name: "Banarasi Sarees",
    slug: "banarasi-sarees",
    description: "Handwoven katan silk and antique zari drapes.",
    image: "/images/studio/model-emerald-front.jpg",
    displayOrder: 5,
    isActive: true,
  },
  {
    id: "cat-organza",
    name: "Organza Sarees",
    slug: "organza-sarees",
    description: "Featherlight floral, pearl, and aari-embroidered sarees.",
    image: "/images/rose-organza-1.jpg",
    displayOrder: 6,
    isActive: true,
  },
  {
    id: "cat-anarkalis",
    name: "Anarkalis",
    slug: "anarkalis",
    description: "Flowing Chanderi and silk anarkalis with tonal resham.",
    image: "/images/studio/model-ivory-front.jpg",
    displayOrder: 7,
    isActive: true,
  },
  {
    id: "cat-shararas",
    name: "Sharara Sets",
    slug: "sharara-sets",
    description: "Tissue silk and gota patti festive sharara silhouettes.",
    image: "/images/lookbook-sharara-emerald.jpg",
    displayOrder: 8,
    isActive: true,
  },
  {
    id: "cat-indowestern",
    name: "Co-ords & Vests",
    slug: "indo-western",
    description: "Tailored handblock vest tops, wide-leg trousers & modern co-ord sets.",
    image: "/images/lookbook-coord-vest.jpg",
    displayOrder: 1,
    isActive: true,
  },
  {
    id: "cat-dresses",
    name: "Wrap & Midi Dresses",
    slug: "dresses",
    description: "Breezy handblock wrap dresses, resort midis & contemporary silhouettes.",
    image: "/images/studio/model-dress-front.jpg",
    displayOrder: 2,
    isActive: true,
  },
  {
    id: "cat-trousseau",
    name: "Trousseau & Potlis",
    slug: "trousseau",
    description: "Handcrafted bridal veils, odhnis, and handmade potli pairings.",
    image: "/images/studio/piece-ivory-dupatta.jpg",
    displayOrder: 9,
    isActive: true,
  },
  {
    id: "cat-kurta",
    name: "Kurta Sets",
    slug: "kurta-sets",
    description: "Chanderi & silk straight kurta ensembles for intimate pujas.",
    image: "/images/lookbook-velvet-kurta.jpg",
    displayOrder: 10,
    isActive: true,
  },
];

export const MOCK_COLLECTIONS: Collection[] = [
  {
    id: "col-noor",
    name: "Noor-e-Mehfil",
    slug: "noor-e-mehfil",
    subtitle: "Bridal & Reception Couture",
    description:
      "Deep wine, antique zardozi, and heirloom silk silhouettes created for intimate ceremonies and grand receptions.",
    coverImage: "/images/bridal-lehenga-1.jpg",
    isFeatured: true,
  },
  {
    id: "col-saanjh",
    name: "Saanjh",
    slug: "saanjh",
    subtitle: "Ivory & Daylight Silhouettes",
    description:
      "Soft Chanderi, tonal resham, and delicate mukaish crafted for daytime pheras, mehendi mornings, and quiet gatherings.",
    coverImage: "/images/ivory-anarkali-1.jpg",
    isFeatured: true,
  },
  {
    id: "col-viraasat",
    name: "Viraasat",
    slug: "viraasat",
    subtitle: "Handwoven Banarasi & Drapes",
    description:
      "Woven on heritage looms with muted gold zari and paired with bespoke hand-finished blouses.",
    coverImage: "/images/saree-banarasi-1.jpg",
    isFeatured: true,
  },
  {
    id: "col-resort",
    name: "Sunkissed Resort",
    slug: "sunkissed-resort",
    subtitle: "Handblock Co-ords & Wrap Dresses",
    description:
      "Effortless cotton-linen waistcoats, wide-leg trousers, and breezy floral wrap midis for modern wardrobes.",
    coverImage: "/images/lookbook-coord-vest.jpg",
    isFeatured: true,
  },
  {
    id: "col-rajputana",
    name: "Royal Rajputana",
    slug: "royal-rajputana",
    subtitle: "Udaipur Poshaks & Heritage Trousseau",
    description:
      "Authentic Rajputi Poshaks, kiran-edged odhnis, and custom saree-to-poshak commissions crafted in Udaipur.",
    coverImage: "/images/lookbook-rajputi-poshak.jpg",
    isFeatured: true,
  },
];

interface CatalogSeed {
  catId: string;
  catName: string;
  colId: string;
  colName: string;
  primaryImg: string;
  secondaryImg: string;
  basePrice: number;
  fabric: string;
  sizes: string[];
  names: string[];
}

const CATALOG_SEEDS: CatalogSeed[] = [
  {
    catId: "cat-bridal",
    catName: "Bridal Lehengas",
    colId: "col-noor",
    colName: "Noor-e-Mehfil",
    primaryImg: "/images/bridal-lehenga-1.jpg",
    secondaryImg: "/images/craftsmanship-atelier.jpg",
    basePrice: 128000,
    fabric: "Pure Mulberry Raw Silk • Hand-embroidered antique gold zardozi & dabka",
    sizes: ["XS", "S", "M", "L", "XL", "Custom Fit"],
    names: [
      "Mehrunisa Wine Zardozi Bridal Lehenga",
      "Ruhani Royal Burgundy Bridal Lehenga",
      "Noor-e-Sahar Crimson Silk Lehenga",
      "Aafreen Velvet & Dabka Bridal Lehenga",
      "Zaynab Heritage Marori Bridal Lehenga",
      "Mehrab Deep Maroon Kalidar Lehenga",
      "Inayat Antique Gold Bridal Lehenga",
      "Dilruba Rose-Wine Zardozi Lehenga",
      "Shabnam Royal Phera Silk Lehenga",
      "Jahanara Heritage Zardozi Bridal",
      "Mumtaz Deep Wine Velvet Lehenga",
      "Kesar Antique Gold Kalidar Lehenga",
      "Noorjahan Royal Silk Bridal Set",
    ],
  },
  {
    catId: "cat-festive",
    catName: "Festive Lehengas",
    colId: "col-noor",
    colName: "Noor-e-Mehfil",
    primaryImg: "/images/studio/model-lehenga-front.jpg",
    secondaryImg: "/images/bridal-lehenga-1.jpg",
    basePrice: 68000,
    fabric: "Raw Silk & Silk Organza • Tonal resham, nakshi & scattered sequins",
    sizes: ["XS", "S", "M", "L", "Custom Fit"],
    names: [
      "Suhana Courtyard Wine Lehenga",
      "Tarannum Sangeet Silk Lehenga",
      "Nazakat Champagne Zari Lehenga",
      "Aashna Evening Organza Lehenga",
      "Jashn Festive Crimson Lehenga",
      "Roshni Antique Gold Border Lehenga",
      "Kashish Mehendi Silk Lehenga",
      "Noorani Reception Mirror Lehenga",
      "Zoya Festive Velvet Skirt Set",
      "Mehendi Sage Tissue Lehenga",
      "Gulab Dusty Rose Festive Lehenga",
      "Chandni Ivory Zari Sangeet Set",
      "Sitara Maroon Silk Lehenga",
    ],
  },
  {
    catId: "cat-banarasi",
    catName: "Banarasi Sarees",
    colId: "col-viraasat",
    colName: "Viraasat",
    primaryImg: "/images/saree-banarasi-1.jpg",
    secondaryImg: "/images/craftsmanship-atelier.jpg",
    basePrice: 54000,
    fabric: "100% Pure Katan Mulberry Silk • Handloom kadhua antique zari",
    sizes: ["Free Size (5.5m + Blouse)", "Custom Tailored Blouse"],
    names: [
      "Viraasat Katan Gold & Crimson Saree",
      "Kashi Jangla Antique Zari Saree",
      "Meenakari Burgundy Katan Saree",
      "Shikargah Heritage Banarasi Saree",
      "Tanchoi Warm Ivory & Gold Saree",
      "Sona-Rupa Handloom Katan Saree",
      "Padmini Wine Kadwa Brocade Saree",
      "Arundhati Temple Border Silk Saree",
      "Devika Heirloom Tissue Banarasi Saree",
      "Noor Emerald Katan Banarasi Saree",
      "Vaishali Deep Wine Zari Saree",
      "Kaveri Antique Gold Brocade Saree",
      "Rukmini Heritage Kadhua Saree",
    ],
  },
  {
    catId: "cat-organza",
    catName: "Organza Sarees",
    colId: "col-saanjh",
    colName: "Saanjh",
    primaryImg: "/images/rose-organza-1.jpg",
    secondaryImg: "/images/ivory-anarkali-1.jpg",
    basePrice: 36000,
    fabric: "Pure Silk Organza • Hand-worked aari florals & pearl edging",
    sizes: ["Free Size (5.5m + Blouse)", "Custom Tailored Blouse"],
    names: [
      "Gulnaar Dusty Rose Organza Saree",
      "Chandni Ivory Pearl-Edged Saree",
      "Bahar Hand-Painted Floral Organza",
      "Morni Blush Scalloped Organza Saree",
      "Saanjh Sheer Tissue Silk Saree",
      "Nargis Pastel Resham Organza Saree",
      "Raahat Muted Peach Zari Organza",
      "Phoolwari Botanical Silk Organza",
      "Meher Champagne Border Organza Saree",
      "Kiran Pearl-Scalloped Rose Organza",
      "Ananya Ivory Floral Tissue Saree",
      "Noorie Blush Aari Organza Drape",
      "Savera Sage Pastel Organza Saree",
    ],
  },
  {
    catId: "cat-anarkalis",
    catName: "Anarkalis",
    colId: "col-saanjh",
    colName: "Saanjh",
    primaryImg: "/images/ivory-anarkali-1.jpg",
    secondaryImg: "/images/custom-couture-1.jpg",
    basePrice: 44000,
    fabric: "Handwoven Chanderi Silk & Mulmul • Tonal resham & mukaish",
    sizes: ["XS", "S", "M", "L", "XL", "Custom Fit"],
    names: [
      "Aarzoo Ivory Chanderi Anarkali",
      "Firdaus Cream Mukaish Anarkali",
      "Noorie Angarkha Silk Anarkali",
      "Sadaf Floor-Length Resham Anarkali",
      "Sitara Ivory & Gold Kalidar Set",
      "Zeenat Burgundy Velvet Anarkali",
      "Amina Chanderi Bridal Puja Anarkali",
      "Hoor Pearl-Tasseled Silk Anarkali",
      "Ruhani Pastel Gota Anarkali",
      "Aafreen Ivory & Gold Chanderi Set",
      "Nargis Deep Wine Velvet Anarkali",
      "Meera Sage Mukaish Floor Anarkali",
      "Kalyani Heritage Resham Anarkali",
    ],
  },
  {
    catId: "cat-shararas",
    catName: "Sharara Sets",
    colId: "col-saanjh",
    colName: "Saanjh",
    primaryImg: "/images/emerald-sharara-1.jpg",
    secondaryImg: "/images/ivory-anarkali-1.jpg",
    basePrice: 42000,
    fabric: "Crushed Tissue Silk & Crepe • Handcrafted gota patti & marori",
    sizes: ["XS", "S", "M", "L", "XL", "Custom Fit"],
    names: [
      "Zoya Sage Tissue Silk Sharara",
      "Nazaakat Olive Gota Patti Sharara",
      "Rehmat Ivory & Gold Gharara Set",
      "Sitara Wine Silk Short Kurti Sharara",
      "Mehtab Antique Zari Peplum Sharara",
      "Alizeh Dusty Rose Festive Sharara",
      "Aayat Crushed Tissue Mirror Sharara",
      "Falak Champagne Banarasi Sharara",
      "Sahiba Embroidered Velvet Gharara",
      "Noor Sage Tissue Gota Sharara",
      "Aarzoo Ivory Silk Peplum Gharara",
      "Meher Dusty Rose Mirror Sharara",
      "Zeenat Wine Zari Short Kurti Set",
    ],
  },
  {
    catId: "cat-indowestern",
    catName: "Co-ords & Vests",
    colId: "col-saanjh",
    colName: "Saanjh",
    primaryImg: "/images/lookbook-coord-vest.jpg",
    secondaryImg: "/images/studio/model-coord-front.jpg",
    basePrice: 1899,
    fabric: "100% Handblock Cotton-Linen • Tailored waistcoat & relaxed trousers",
    sizes: ["XS", "S", "M", "L", "XL", "Custom Fit"],
    names: [
      "Ruhani Crimson Handblock Vest Co-ord",
      "Lotus Black & Ivory Waistcoat Set",
      "Ivory Wide-Leg Linen Co-ord Set",
      "Boho Block-Print Tailored Vest Top",
      "Noor Ivory Pearl Cape Co-ord",
      "Saanjh Sand Linen Brunch Set",
      "Kavya Tailored Waistcoat & Pant",
      "Myra Handblock Sleeveless Vest",
      "Aanya Relaxed Cotton Co-ord Set",
      "Zara Resort Linen Two-Piece",
    ],
  },
  {
    catId: "cat-dresses",
    catName: "Wrap & Midi Dresses",
    colId: "col-saanjh",
    colName: "Saanjh",
    primaryImg: "/images/studio/model-dress-front.jpg",
    secondaryImg: "/images/lookbook-indowestern-ivory.jpg",
    basePrice: 2199,
    fabric: "100% Pure Mulmul & Cotton • Handblock floral print & tailored fit",
    sizes: ["XS", "S", "M", "L", "XL", "Custom Fit"],
    names: [
      "Tara Marigold Floral Wrap Midi Dress",
      "Rose Lotus Puff-Sleeve Wrap Dress",
      "Ivory Champagne Cape Cocktail Dress",
      "Sunkissed Handblock Tiered Midi",
      "Gulnaar Blush Resort Wrap Dress",
      "Jaipur Botanical A-Line Midi Dress",
      "Meera Belted Cotton Vacation Dress",
      "Aarzoo Ivory Pleated Cocktail Dress",
      "Noorie Floral Tie-Waist Midi",
      "Savera Sage Linen Shift Dress",
    ],
  },
  {
    catId: "cat-trousseau",
    catName: "Trousseau & Dupattas",
    colId: "col-viraasat",
    colName: "Viraasat",
    primaryImg: "/images/craftsmanship-atelier.jpg",
    secondaryImg: "/images/bridal-lehenga-1.jpg",
    basePrice: 22000,
    fabric: "Silk Organza, Velvet & Banarasi Brocade • Hand-finished borders",
    sizes: ["Free Size (2.5m)", "Custom Bridal Veil Length"],
    names: [
      "Sada Suhagan Bridal Veil Dupatta",
      "Noor Burgundy Velvet Bridal Odhni",
      "Aarzoo Scalloped Organza Dupatta",
      "Viraasat Red Katan Bridal Dupatta",
      "Mukaish Ivory Sheer Trousseau Veil",
      "Zardozi Embroidered Potli & Stole",
      "Gota Patti Mehendi Organza Odhni",
      "Antique Gold Tissue Bridal Shawl",
      "Heirloom Kadhua Banarasi Dupatta",
      "Mehrunisa Wine Scalloped Bridal Veil",
      "Aarzoo Ivory Mukaish Organza Odhni",
      "Noor Emerald Zari Trousseau Stole",
      "Gulnaar Dusty Rose Pearl Veil",
    ],
  },
  {
    catId: "cat-kurta",
    catName: "Kurta Sets",
    colId: "col-saanjh",
    colName: "Saanjh",
    primaryImg: "/images/ivory-anarkali-1.jpg",
    secondaryImg: "/images/rose-organza-1.jpg",
    basePrice: 28000,
    fabric: "Handwoven Chanderi & Mulmul • Tonal chikankari & pearl buttons",
    sizes: ["XS", "S", "M", "L", "XL", "Custom Fit"],
    names: [
      "Saanjh Ivory Chanderi Kurta Set",
      "Noor Blush Silk Straight Kurta",
      "Meher Sage Tissue Kurta & Pant",
      "Aarzoo Mukaish Festive Kurta Set",
      "Gulnaar Organza Dupatta Kurta",
      "Tara Champagne Zari Kurta Set",
      "Ruhani Crimson Puja Kurta",
      "Inayat Handloom Silk Kurta Set",
      "Zoya Ivory Resham Kurta Ensemble",
      "Kashi Emerald Chanderi Kurta Set",
      "Meera Rose Organza Dupatta Kurta",
      "Amina Champagne Tissue Suit Set",
      "Saanjh Wine Silk Straight Kurta",
    ],
  },
  {
    catId: "cat-jackets",
    catName: "Velvet & Jackets",
    colId: "col-noor",
    colName: "Noor-e-Mehfil",
    primaryImg: "/images/bridal-lehenga-1.jpg",
    secondaryImg: "/images/craftsmanship-atelier.jpg",
    basePrice: 38000,
    fabric: "Pure Silk Velvet • Antique gold dabka & zardozi borders",
    sizes: ["XS", "S", "M", "L", "Custom Fit"],
    names: [
      "Mehrunisa Wine Velvet Bridal Shawl",
      "Noor-e-Mehfil Zardozi Long Jacket",
      "Ruhani Burgundy Embroidered Cape",
      "Shahi Antique Gold Velvet Bandhgala",
      "Zaynab Heirloom Velvet Stole",
      "Inayat Maroon Zari Winter Cape",
      "Aafreen Velvet Kurta & Sharara",
      "Dilruba Scalloped Velvet Dupatta",
      "Viraasat Royal Velvet Trousseau Wrap",
      "Noor Emerald Velvet Zari Jacket",
      "Mehrunisa Wine Velvet Shawl Cape",
      "Shahi Ivory Silk Quilted Bandhgala",
      "Aafreen Antique Gold Velvet Stole",
    ],
  },
];

const CATEGORY_IMAGE_POOLS: Record<string, string[]> = {
  "cat-bridal": [
    "/images/bridal-lehenga-1.jpg",
    "/images/studio/model-lehenga-front.jpg",
    "/images/studio/model-lehenga-back-v2.jpg",
    "/images/studio/piece-wine-skirt-v2.jpg",
  ],
  "cat-festive": [
    "/images/studio/model-lehenga-front.jpg",
    "/images/bridal-lehenga-1.jpg",
    "/images/studio/model-sage-front.jpg",
    "/images/studio/model-ivory-front.jpg",
  ],
  "cat-banarasi": [
    "/images/studio/model-emerald-front.jpg",
    "/images/saree-banarasi-1.jpg",
    "/images/studio/piece-emerald-saree.jpg",
    "/images/studio/piece-emerald-blouse.jpg",
  ],
  "cat-organza": [
    "/images/rose-organza-1.jpg",
    "/images/studio/model-saree-front.jpg",
    "/images/studio/model-saree-back.jpg",
    "/images/studio/piece-rose-saree.jpg",
  ],
  "cat-anarkalis": [
    "/images/studio/model-ivory-front.jpg",
    "/images/ivory-anarkali-1.jpg",
    "/images/studio/piece-ivory-dupatta.jpg",
  ],
  "cat-shararas": [
    "/images/lookbook-sharara-emerald.jpg",
    "/images/studio/model-sage-front.jpg",
    "/images/emerald-sharara-1.jpg",
  ],
  "cat-indowestern": [
    "/images/lookbook-coord-vest.jpg",
    "/images/studio/model-coord-front.jpg",
  ],
  "cat-dresses": [
    "/images/studio/model-dress-front.jpg",
    "/images/lookbook-indowestern-ivory.jpg",
  ],
  "cat-trousseau": [
    "/images/studio/piece-ivory-dupatta.jpg",
    "/images/studio/piece-wine-veil-v2.jpg",
    "/images/studio/piece-rose-saree.jpg",
    "/images/studio/piece-emerald-saree.jpg",
  ],
  "cat-kurta": [
    "/images/lookbook-velvet-kurta.jpg",
    "/images/ivory-anarkali-1.jpg",
    "/images/studio/model-ivory-front.jpg",
  ],
  "cat-jackets": [
    "/images/studio/piece-wine-choli-v2.jpg",
    "/images/studio/piece-emerald-blouse.jpg",
    "/images/studio/piece-rose-blouse-v2.jpg",
    "/images/saree-banarasi-1.jpg",
  ],
};

const STUDIO_BACK_PAIR: Record<string, string> = {
  "/images/studio/model-lehenga-front.jpg":
    "/images/studio/model-lehenga-back-v2.jpg",
  "/images/studio/model-saree-front.jpg": "/images/studio/model-saree-back.jpg",
  "/images/studio/model-emerald-front.jpg":
    "/images/studio/model-emerald-back.jpg",
  "/images/studio/model-ivory-front.jpg": "/images/studio/model-ivory-back.jpg",
  "/images/studio/model-sage-front.jpg": "/images/studio/model-sage-back.jpg",
  "/images/studio/model-coord-front.jpg": "/images/studio/model-coord-back.jpg",
  "/images/studio/model-dress-front.jpg": "/images/studio/model-dress-back.jpg",
};

function buildCatalogProducts(): Product[] {
  const list: Product[] = [];
  let counter = 1;

  for (const seed of CATALOG_SEEDS) {
    const pool = CATEGORY_IMAGE_POOLS[seed.catId] ?? [seed.primaryImg];

    seed.names.forEach((name, idx) => {
      const slug = name
        .toLowerCase()
        .replace(/[^a-z0-9\s-]/g, "")
        .trim()
        .replace(/\s+/g, "-");

      const priceStep = seed.basePrice < 10000 ? 350 : 4500;
      const priceInr = seed.basePrice + idx * priceStep;
      const availabilityOptions = [
        "in_stock",
        "made_to_order",
        "low_stock",
      ] as const;
      const availability = availabilityOptions[idx % 3];
      const coverImage = pool[idx % pool.length];
      const matchingBackImage = STUDIO_BACK_PAIR[coverImage];

      const productImages = [
        {
          id: `img-${counter}-a`,
          url: coverImage,
          alt: `${name} front look`,
          isCover: true,
          order: 1,
        },
        ...(matchingBackImage
          ? [
              {
                id: `img-${counter}-b`,
                url: matchingBackImage,
                alt: `${name} back view`,
                isCover: false,
                order: 2,
              },
            ]
          : []),
      ];

      list.push({
        id: `prod-${counter}`,
        name,
        slug,
        priceInr,
        categoryId: seed.catId,
        categoryName: seed.catName,
        collectionId: seed.colId,
        collectionName: seed.colName,
        description: `${name} is crafted in our atelier using hand-selected textiles and patient karigari. Thoughtfully proportioned for effortless movement, comfort, and timeless elegance.`,
        fabricAndCraft: seed.fabric,
        careInstructions:
          "Dry clean only. Store wrapped in unbleached muslin away from direct sunlight.",
        deliveryEstimate:
          availability === "in_stock"
            ? "Ready to ship in 5–7 business days"
            : "Made to order in 3–6 weeks",
        sizes: seed.sizes,
        availability,
        status: counter === 72 ? "draft" : "published",
        isFeatured: idx < 2,
        isNewArrival: idx % 3 === 0,
        isBestseller: idx % 4 === 1,
        isDesignerSelection: idx === 0,
        images: productImages,
        createdAt: new Date(
          Date.UTC(2026, 9, 1 + (counter % 28), 10, 0, 0)
        ).toISOString(),
        updatedAt: new Date(
          Date.UTC(2026, 10, 1 + (counter % 28), 14, 0, 0)
        ).toISOString(),
      });

      counter += 1;
    });
  }

  return list;
}

export const MOCK_PRODUCTS: Product[] = buildCatalogProducts();

export const MOCK_RENTALS: RentalItem[] = [
  {
    id: "rent-1",
    name: "Mehrunisa Wine Zardozi Bridal Lehenga",
    slug: "mehrunisa-wine-zardozi-rental",
    categoryName: "Bridal Lehengas",
    rentalPriceInr: 22000,
    securityDepositInr: 25000,
    rentalDurationDays: 4,
    sizes: ["S (Alterable up to M)", "M (Alterable up to L)"],
    description:
      "4-day wedding rental with complimentary minor blouse and waist margin adjustments at our atelier.",
    fabricAndCraft: "Pure Mulberry Raw Silk with antique gold zardozi.",
    availability: "available",
    isFeatured: true,
    images: [
      {
        id: "rimg-1",
        url: "/images/bridal-lehenga-1.jpg",
        alt: "Mehrunisa Wine Zardozi Bridal Lehenga rental",
        isCover: true,
        order: 1,
      },
    ],
  },
  {
    id: "rent-2",
    name: "Zoya Sage Tissue Silk Sharara Set",
    slug: "zoya-sage-sharara-rental",
    categoryName: "Mehendi & Sangeet",
    rentalPriceInr: 8500,
    securityDepositInr: 10000,
    rentalDurationDays: 4,
    sizes: ["S", "M"],
    description:
      "Lightweight tissue silk sharara ideal for daytime mehendi or sangeet celebrations.",
    fabricAndCraft: "Tissue silk with gota patti & marori detailing.",
    availability: "available",
    isFeatured: true,
    images: [
      {
        id: "rimg-2",
        url: "/images/emerald-sharara-1.jpg",
        alt: "Zoya Sage Tissue Silk Sharara Set rental",
        isCover: true,
        order: 1,
      },
    ],
  },
  {
    id: "rent-3",
    name: "Aarzoo Ivory Chanderi Anarkali",
    slug: "aarzoo-ivory-anarkali-rental",
    categoryName: "Festive Anarkalis",
    rentalPriceInr: 9500,
    securityDepositInr: 12000,
    rentalDurationDays: 4,
    sizes: ["M", "L"],
    description:
      "Ivory Chanderi silk anarkali with tonal resham and mukaish embroidery.",
    fabricAndCraft: "Handwoven Chanderi silk with tonal resham.",
    availability: "booked",
    isFeatured: false,
    images: [
      {
        id: "rimg-3",
        url: "/images/ivory-anarkali-1.jpg",
        alt: "Aarzoo Ivory Chanderi Anarkali rental",
        isCover: true,
        order: 1,
      },
    ],
  },
  {
    id: "rent-4",
    name: "Banarasi Katan Gold & Crimson Saree",
    slug: "banarasi-katan-saree-rental",
    categoryName: "Heirloom Sarees",
    rentalPriceInr: 11000,
    securityDepositInr: 15000,
    rentalDurationDays: 4,
    sizes: ["Free Size + Size S/M Blouse"],
    description:
      "Handwoven Banarasi katan silk saree paired with a tailored raw silk blouse.",
    fabricAndCraft: "Pure Katan Mulberry Silk with tested antique gold zari.",
    availability: "available",
    isFeatured: true,
    images: [
      {
        id: "rimg-4",
        url: "/images/saree-banarasi-1.jpg",
        alt: "Banarasi Katan Gold and Crimson Saree rental",
        isCover: true,
        order: 1,
      },
    ],
  },
];

export const MOCK_ENQUIRIES: Enquiry[] = [
  {
    id: "enq-1",
    type: "custom_design",
    customerName: "Ananya Kapoor",
    phone: "+91 98112 45678",
    email: "ananya.k@example.com",
    occasion: "Sister's Wedding Reception",
    preferredTimeline: "February 2027",
    referenceItemName: "Custom Wine Silk Lehenga",
    message:
      "Looking for a custom wine-burgundy raw silk lehenga with lighter dupatta embroidery for an evening reception.",
    status: "new",
    createdAt: "2026-12-05T14:20:00Z",
  },
  {
    id: "enq-2",
    type: "rental",
    customerName: "Rhea Malhotra",
    phone: "+91 98765 11223",
    occasion: "Sangeet Evening",
    preferredTimeline: "18–21 January 2027",
    referenceItemName: "Zoya Sage Tissue Silk Sharara Set",
    message: "Would like to schedule a trial fitting for size M next week.",
    status: "in_discussion",
    createdAt: "2026-12-04T11:05:00Z",
  },
  {
    id: "enq-3",
    type: "product",
    customerName: "Meera Nair",
    phone: "+91 99001 33445",
    referenceItemName: "Viraasat Katan Gold & Crimson Saree",
    message:
      "Can the blouse be custom-stitched to my measurements before dispatch?",
    status: "resolved",
    createdAt: "2026-12-02T16:40:00Z",
  },
];

export const MOCK_HOMEPAGE_CONFIG: HomepageConfig = {
  announcementText:
    "Bespoke Bridal & Festive Appointments Open • Worldwide Shipping",
  showAnnouncement: true,
  heroEyebrow: "Autumn / Winter Couture",
  heroTitle: "Heirloom Silhouettes, Crafted in Quiet Luxury",
  heroSubtitle:
    "Hand-embroidered Indian couture, handloom drapes, and curated rentals.",
  heroCtaLabel: "Shop Collection",
  heroImage: "/images/hero-couture.jpg",
  brandIntroEyebrow: "The Atelier",
  brandIntroHeading:
    "Where timeless Indian karigari meets serene, contemporary form.",
  brandIntroBody:
    "At PITAARA by PREET, every garment begins with pure handwoven textiles and patient handwork.",
  craftsmanshipTitle: "Every motif is worked by hand on the adda.",
  craftsmanshipBody:
    "Our master karigars spend weeks layering antique dabka, tonal resham, and delicate mukaish onto mulberry silk and Chanderi.",
  craftsmanshipImage: "/images/craftsmanship-atelier.jpg",
};

export const MOCK_BRAND_SETTINGS: BrandSettings = {
  brandName: "PITAARA by PREET",
  tagline: "Traditional Designer • Royal Poshak • Custom Ethnic Wear • Rentals",
  whatsappNumber: "+91 73004 07899",
  whatsappUrl: "https://wa.me/917300407899",
  instagramHandle: "@pitaara_by_preet",
  instagramUrl: "https://instagram.com/pitaara_by_preet",
  email: "pitaarabypreet@gmail.com",
  atelierAddress: "Udaipur, Rajasthan — By Appointment",
  atelierHours: "Tuesday – Sunday, 11:00 AM – 7:00 PM (By Appointment)",
};
