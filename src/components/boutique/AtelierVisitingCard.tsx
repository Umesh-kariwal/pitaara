"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import QRCode from "qrcode";
import { Instagram, Mail, MapPin, Phone, Printer } from "lucide-react";
import type { BrandSettings } from "@/types/boutique";

interface AtelierVisitingCardProps {
  brand: BrandSettings;
}

export function AtelierVisitingCard({ brand }: AtelierVisitingCardProps) {
  const [flipped, setFlipped] = useState(false);
  const [qrDataUrl, setQrDataUrl] = useState<string>("");

  useEffect(() => {
    const targetUrl =
      typeof window !== "undefined" && window.location.origin
        ? window.location.origin
        : "https://pitaara-z745.onrender.com";

    QRCode.toDataURL(targetUrl, {
      width: 240,
      margin: 1,
      color: {
        dark: "#241A15",
        light: "#FAF7F2",
      },
    })
      .then((url) => setQrDataUrl(url))
      .catch(() => {});
  }, []);

  // Customer-psychology reveal: show luxury front for 1.2s, then smoothly flip once to contact back
  useEffect(() => {
    const timer = setTimeout(() => {
      setFlipped(true);
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  const handlePrintTwoPagePdf = () => {
    const win = window.open("", "_blank", "width=900,height=700");
    if (!win) return;

    const origin = window.location.origin;
    const founderPhoto = `${origin}/images/founder-preet.jpg`;

    win.document.write(`<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <title>${brand.brandName} — Visiting Card (Front & Back)</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=DM+Sans:wght@400;500;600&display=swap" rel="stylesheet" />
  <style>
    @page { size: A4 portrait; margin: 0; }
    * { box-sizing: border-box; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
    body { margin: 0; font-family: 'DM Sans', sans-serif; background: #F5F1EA; }
    .sheet {
      width: 100vw;
      height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      page-break-after: always;
      break-after: page;
    }
    .sheet:last-child { page-break-after: auto; break-after: auto; }
    .card {
      width: 92mm;
      height: 55mm;
      border-radius: 4mm;
      overflow: hidden;
      position: relative;
      box-shadow: 0 10px 28px rgba(36,26,21,0.14);
    }
    .front {
      background: radial-gradient(circle at 20% 20%, #FFFDF9 0%, #FAF7F2 55%, #F0E6D8 100%);
      color: #241A15;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      padding: 6mm;
    }
    .frame-gold {
      position: absolute;
      inset: 2.8mm;
      border: 0.35mm solid rgba(166,137,82,0.55);
      border-radius: 2.5mm;
      pointer-events: none;
    }
    .frame-inner {
      position: absolute;
      inset: 4mm;
      border: 0.2mm solid rgba(94,29,40,0.18);
      border-radius: 2mm;
      pointer-events: none;
    }
    .logo-badge {
      width: 11mm;
      height: 11mm;
      border-radius: 2.6mm;
      background: #5E1D28;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-bottom: 2.5mm;
      box-shadow: 0 2mm 4mm rgba(94,29,40,0.2);
    }
    .brand-title {
      font-family: 'Cormorant Garamond', serif;
      font-size: 8mm;
      letter-spacing: 0.24em;
      font-weight: 600;
      color: #241A15;
      margin: 0;
    }
    .brand-sub {
      font-size: 2.4mm;
      letter-spacing: 0.36em;
      color: #A68952;
      margin-top: 0.8mm;
      text-transform: uppercase;
      font-weight: 600;
    }
    .divider {
      width: 14mm;
      height: 0.25mm;
      background: linear-gradient(90deg, transparent, #A68952, transparent);
      margin: 2.4mm auto;
    }
    .brand-tag {
      font-family: 'Cormorant Garamond', serif;
      font-style: italic;
      font-size: 3mm;
      color: #5C4D44;
      margin: 0;
      max-width: 72mm;
    }
    .back {
      background: linear-gradient(135deg, #FAF7F2 0%, #F5EFE6 100%);
      color: #241A15;
      padding: 5.5mm 6mm;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 4mm;
    }
    .back-left { flex: 1; min-width: 0; }
    .founder-row { display: flex; align-items: center; gap: 2.8mm; margin-bottom: 3mm; }
    .avatar {
      width: 11mm;
      height: 11mm;
      border-radius: 50%;
      object-fit: cover;
      object-position: top;
      border: 0.45mm solid #C9B382;
    }
    .founder-name {
      font-family: 'Cormorant Garamond', serif;
      font-size: 4.8mm;
      font-weight: 600;
      margin: 0;
      line-height: 1.05;
    }
    .founder-role {
      font-size: 2.1mm;
      letter-spacing: 0.16em;
      text-transform: uppercase;
      color: #A68952;
      margin-top: 0.6mm;
    }
    .info-line {
      font-size: 2.4mm;
      color: #5C4D44;
      margin: 1.1mm 0;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .qr-box {
      width: 21mm;
      flex-shrink: 0;
      text-align: center;
    }
    .qr-box img {
      width: 20mm;
      height: 20mm;
      border-radius: 1.5mm;
      border: 0.3mm solid rgba(36,26,21,0.14);
      display: block;
      margin: 0 auto;
    }
    .qr-cap {
      font-size: 1.8mm;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: #8C7C72;
      margin-top: 1mm;
    }
  </style>
</head>
<body>
  <div class="sheet">
    <div class="card front">
      <div class="frame-gold"></div>
      <div class="frame-inner"></div>
      <div class="logo-badge">
        <svg viewBox="0 0 40 40" width="24" height="24" fill="none">
          <path d="M10 33V17a10 10 0 0 1 20 0v16" stroke="#E6D5B8" stroke-width="1.6" />
          <path d="M17 28V15h4.5a4 4 0 0 1 0 8H17" stroke="#FAF7F2" stroke-width="1.6" stroke-linecap="round" />
        </svg>
      </div>
      <p class="brand-title">PITAARA</p>
      <p class="brand-sub">BY PREET</p>
      <div class="divider"></div>
      <p class="brand-tag">${brand.tagline}</p>
    </div>
  </div>
  <div class="sheet">
    <div class="card back">
      <div class="frame-gold"></div>
      <div class="back-left">
        <div class="founder-row">
          <img class="avatar" src="${founderPhoto}" alt="Preet Kaur" />
          <div>
            <p class="founder-name">Preet Kaur</p>
            <p class="founder-role">Founder &amp; Designer</p>
          </div>
        </div>
        <p class="info-line">WhatsApp: ${brand.whatsappNumber}</p>
        <p class="info-line">Email: ${brand.email}</p>
        <p class="info-line">Instagram: ${brand.instagramHandle}</p>
        <p class="info-line">${brand.atelierAddress}</p>
      </div>
      <div class="qr-box">
        ${qrDataUrl ? `<img src="${qrDataUrl}" alt="PITAARA QR" />` : ""}
        <p class="qr-cap">Scan Atelier</p>
      </div>
    </div>
  </div>
  <script>
    window.onload = function() { setTimeout(function() { window.print(); }, 450); };
  </script>
</body>
</html>`);
    win.document.close();
  };

  return (
    <div className="space-y-4">
      {/* Interactive 3D Flip Card — Auto-flips once to Back after 1.2s, then toggles silently on tap */}
      <div
        onClick={() => setFlipped((prev) => !prev)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setFlipped((prev) => !prev);
          }
        }}
        aria-label="PITAARA by PREET Atelier Visiting Card"
        className="mx-auto w-full max-w-[430px] cursor-pointer select-none [perspective:1200px]"
      >
        <motion.div
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ type: "spring", stiffness: 160, damping: 22 }}
          style={{ transformStyle: "preserve-3d" }}
          className="relative aspect-[1.68/1] w-full"
        >
          {/* FRONT SIDE — Luxury Ivory Silk, Gold Double Filigree & Exact Website BrandLogo */}
          <div
            style={{ backfaceVisibility: "hidden" }}
            className="absolute inset-0 flex flex-col items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-[#FFFDF9] via-[#FAF7F2] to-[#EFE4D4] p-6 text-center text-[#241A15] shadow-xl"
          >
            <div className="pointer-events-none absolute inset-2.5 rounded-xl border border-[#A68952]/55" />
            <div className="pointer-events-none absolute inset-4 rounded-lg border border-[#5E1D28]/15" />

      {/* Exact PITAARA Burgundy Arch Logo Badge (or Custom Uploaded Logo) */}
            {brand.logoUrl ? (
              <div className="mb-3 h-12 w-12 overflow-hidden rounded-xl shadow-md">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={brand.logoUrl}
                  alt={brand.brandName}
                  className="h-full w-full object-cover"
                />
              </div>
            ) : (
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-[#5E1D28] shadow-md">
                <svg
                  viewBox="0 0 40 40"
                  className="h-7 w-7"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M10 33V17a10 10 0 0 1 20 0v16"
                    stroke="#E6D5B8"
                    strokeWidth="1.6"
                  />
                  <path
                    d="M17 28V15h4.5a4 4 0 0 1 0 8H17"
                    stroke="#FAF7F2"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            )}

            <p className="font-editorial text-3xl font-semibold tracking-[0.24em] text-[#241A15]">
              PITAARA
            </p>
            <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.36em] text-[var(--accent-gold)]">
              BY PREET
            </p>
            <div className="my-2.5 h-[1px] w-16 bg-gradient-to-r from-transparent via-[#A68952] to-transparent" />
            <p className="max-w-[270px] font-editorial text-sm italic text-[var(--text-umber)]">
              {brand.tagline}
            </p>
          </div>

          {/* BACK SIDE */}
          <div
            style={{
              backfaceVisibility: "hidden",
              transform: "rotateY(180deg)",
            }}
            className="absolute inset-0 flex items-center justify-between gap-4 overflow-hidden rounded-2xl bg-gradient-to-br from-[#FAF7F2] to-[#F3ECE0] p-5 text-[#241A15] shadow-xl sm:p-6"
          >
            <div className="pointer-events-none absolute inset-3 rounded-xl border border-[#C9B382]/60" />

            <div className="relative z-10 min-w-0 flex-1">
              <div className="flex items-center gap-3">
                <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border-2 border-[#C9B382]">
                  <Image
                    src="/images/founder-preet.jpg"
                    alt="Preet Kaur"
                    fill
                    sizes="48px"
                    className="object-cover object-top"
                  />
                </div>
                <div className="min-w-0">
                  <p className="font-editorial text-xl font-semibold leading-tight text-[#241A15]">
                    Preet Kaur
                  </p>
                  <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-[var(--accent-gold)]">
                    Founder &amp; Designer
                  </p>
                </div>
              </div>

              <div className="mt-3 space-y-1.5 text-[11px] text-[var(--text-umber)]">
                <p className="flex items-center gap-2 truncate">
                  <Phone className="h-3 w-3 shrink-0 text-[var(--accent-burgundy)]" />
                  <span className="truncate">{brand.whatsappNumber}</span>
                </p>
                <p className="flex items-center gap-2 truncate">
                  <Mail className="h-3 w-3 shrink-0 text-[var(--accent-burgundy)]" />
                  <span className="truncate">{brand.email}</span>
                </p>
                <p className="flex items-center gap-2 truncate">
                  <Instagram className="h-3 w-3 shrink-0 text-[var(--accent-burgundy)]" />
                  <span className="truncate">{brand.instagramHandle}</span>
                </p>
                <p className="flex items-center gap-2 truncate">
                  <MapPin className="h-3 w-3 shrink-0 text-[var(--accent-burgundy)]" />
                  <span className="truncate">{brand.atelierAddress}</span>
                </p>
              </div>
            </div>

            {qrDataUrl && (
              <div className="relative z-10 shrink-0 text-center">
                <div className="overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[#FFFFFF] p-1">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={qrDataUrl}
                    alt="Scan to visit PITAARA by PREET"
                    className="h-20 w-20 sm:h-22 sm:w-22"
                  />
                </div>
                <p className="mt-1 text-[8px] font-medium uppercase tracking-[0.14em] text-[var(--text-muted)]">
                  Scan Atelier
                </p>
              </div>
            )}
          </div>
        </motion.div>
      </div>

      {/* Dynamic 2-Page Print / Save PDF Action */}
      <div className="flex justify-center">
        <button
          type="button"
          onClick={handlePrintTwoPagePdf}
          className="inline-flex items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[#FFFFFF] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.15em] text-[var(--text-espresso)] transition-colors hover:border-[var(--accent-burgundy)] hover:text-[var(--accent-burgundy)] active:scale-95"
        >
          <Printer className="h-3.5 w-3.5" />
          Print / Save 2-Page Card PDF
        </button>
      </div>
    </div>
  );
}
