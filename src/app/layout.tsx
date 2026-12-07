import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";
import { PUBLIC_CONFIG } from "@/lib/config/env";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(PUBLIC_CONFIG.siteUrl),
  other: {
    "color-scheme": "light only",
  },
  title: {
    default: "PITAARA by PREET — Luxury Indian Couture, Handlooms & Rentals",
    template: "%s | PITAARA by PREET",
  },
  description:
    "PITAARA by PREET is an artisanal Indian fashion boutique offering bridal lehengas, handwoven Banarasi sarees, custom-designed couture, and curated occasionwear rentals.",
  keywords: [
    "PITAARA by PREET",
    "Indian couture",
    "bridal lehenga",
    "Banarasi saree",
    "custom Indian ethnic wear",
    "luxury lehenga rental",
    "Chanderi anarkali",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "PITAARA by PREET",
    title: "PITAARA by PREET — Luxury Indian Couture, Handlooms & Rentals",
    description:
      "Hand-embroidered Indian couture, heirloom weaves, bespoke bridal appointments, and curated rentals.",
    images: [
      {
        url: "/images/hero-couture.jpg",
        width: 1200,
        height: 675,
        alt: "PITAARA by PREET Couture Editorial",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${dmSans.variable}`}>
      <body className="min-h-screen bg-[var(--bg-ivory)] text-[var(--text-espresso)] antialiased">
        {children}
      </body>
    </html>
  );
}
