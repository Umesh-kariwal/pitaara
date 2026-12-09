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
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600&family=DM+Sans:wght@400;500;600&display=swap" rel="stylesheet" />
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
      box-shadow: 0 10px 28px rgba(36,26,21,0.16);
    }
    .front {
      background: linear-gradient(135deg, #241A15 0%, #3A1620 55%, #241A15 100%);
      color: #FAF7F2;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      padding: 6mm;
    }
    .frame-gold {
      position: absolute;
      inset: 3mm;
      border: 0.35mm solid rgba(201,179,130,0.55);
      border-radius: 2.5mm;
      pointer-events: none;
    }
    .monogram {
      width: 12mm;
      height: 12mm;
      border: 0.4mm solid #C9B382;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-family: 'Cormorant Garamond', serif;
      font-size: 6.5mm;
      color: #E6D5B8;
      margin-bottom: 2.5mm;
    }
    .brand-title {
      font-family: 'Cormorant Garamond', serif;
      font-size: 7.5mm;
      letter-spacing: 0.22em;
      font-weight: 500;
      margin: 0;
    }
    .brand-sub {
      font-size: 2.6mm;
      letter-spacing: 0.32em;
      color: #C9B382;
      margin-top: 1mm;
      text-transform: uppercase;
    }
    .brand-tag {
      font-size: 2.2mm;
      letter-spacing: 0.12em;
      color: rgba(250,247,242,0.78);
      margin-top: 3mm;
      max-width: 72mm;
    }
    .back {
      background: #FAF7F2;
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
      <div class="monogram">P</div>
      <p class="brand-title">PITAARA</p>
      <p class="brand-sub">BY PREET</p>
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
        <p class="qr-cap">Scan Boutique</p>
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
      {/* Interactive 3D Flip Card (Tap/Click anywhere on card — Zero visible flip labels) */}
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
          transition={{ type: "spring", stiffness: 220, damping: 24 }}
          style={{ transformStyle: "preserve-3d" }}
          className="relative aspect-[1.68/1] w-full"
        >
          {/* FRONT SIDE */}
          <div
            style={{ backfaceVisibility: "hidden" }}
            className="absolute inset-0 flex flex-col items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-[#241A15] via-[#3A1620] to-[#241A15] p-6 text-center text-[#FAF7F2] shadow-xl"
          >
            <div className="pointer-events-none absolute inset-3 rounded-xl border border-[#C9B382]/50" />
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-[#C9B382]/80 bg-[#241A15]/60">
              <svg
                viewBox="0 0 40 40"
                className="h-7 w-7 text-[#E6D5B8]"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path d="M10 33V17a10 10 0 0 1 20 0v16" />
                <path d="M17 28V15h4.5a4 4 0 0 1 0 8H17" />
              </svg>
            </div>
            <p className="font-editorial text-3xl tracking-[0.22em] text-[#FAF7F2]">
              PITAARA
            </p>
            <p className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.34em] text-[#C9B382]">
              BY PREET
            </p>
            <p className="mt-3 max-w-[260px] text-[10px] tracking-[0.12em] text-[#FAF7F2]/75">
              {brand.tagline}
            </p>
          </div>

          {/* BACK SIDE */}
          <div
            style={{
              backfaceVisibility: "hidden",
              transform: "rotateY(180deg)",
            }}
            className="absolute inset-0 flex items-center justify-between gap-4 overflow-hidden rounded-2xl bg-[#FAF7F2] p-5 text-[#241A15] shadow-xl sm:p-6"
          >
            <div className="pointer-events-none absolute inset-3 rounded-xl border border-[#C9B382]/55" />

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
