"use client";

import { motion } from "framer-motion";

interface PitaaraBagVisualProps {
  itemCount: number;
  lastAddedName?: string | null;
  pulseKey?: number;
  onClick?: () => void;
}

/**
 * Luxury PITAARA Shopping Bag Visual
 * ---------------------------------------------------------------------------
 * Smoothly rises from the bottom when the user adds a piece from the rail,
 * with a tactile "catch" bounce as garments land inside.
 */
export function PitaaraBagVisual({
  itemCount,
  lastAddedName,
  pulseKey = 0,
  onClick,
}: PitaaraBagVisualProps) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      initial={{ y: 95, opacity: 0, scale: 0.92 }}
      animate={{ y: 0, opacity: 1, scale: 1 }}
      exit={{ y: 95, opacity: 0, scale: 0.92 }}
      transition={{ type: "spring", stiffness: 280, damping: 24 }}
      aria-label={`Open PITAARA shopping bag (${itemCount} items)`}
      className="group relative flex flex-col items-center will-change-transform focus:outline-none"
    >
      <motion.div
        key={pulseKey}
        initial={{ scale: 1 }}
        animate={{ scale: [1, 1.07, 0.98, 1] }}
        transition={{ duration: 0.42, delay: 0.35, ease: "easeOut" }}
        className="will-change-transform"
      >
        <svg
          viewBox="0 0 180 190"
          fill="none"
          className="h-36 w-36 drop-shadow-[0_18px_28px_rgba(36,26,21,0.18)] transition-transform duration-300 group-hover:-translate-y-1 sm:h-44 sm:w-44"
        >
          {/* Folded burgundy/gold silk garment peeking from inside the bag */}
          {itemCount > 0 && (
            <g>
              <path
                d="M52 58C56 42 74 36 92 40C108 43 124 38 130 58H52Z"
                fill="#5E1D28"
              />
              <path
                d="M62 58C68 46 84 44 96 48C106 51 116 47 122 58H62Z"
                fill="#7A2936"
              />
            </g>
          )}

          {/* Back Ribbon Handle */}
          <path
            d="M66 56C66 28 114 28 114 56"
            stroke="#46131C"
            strokeWidth="4.5"
            strokeLinecap="round"
          />

          {/* Bag Side Gusset (3D Depth) */}
          <path
            d="M136 56L154 64L150 172L134 176L136 56Z"
            fill="#E5DDD0"
          />

          {/* Bag Front Face */}
          <path
            d="M28 56H136L134 176H30L28 56Z"
            fill="#FAF7F2"
            stroke="#DED4C4"
            strokeWidth="1.2"
          />

          {/* Subtle Top Fold Rim */}
          <path d="M28 56H136V65H28V56Z" fill="#F2ECE1" />

          {/* Handle Eyelets */}
          <circle cx="62" cy="72" r="2.5" fill="#241A15" />
          <circle cx="102" cy="72" r="2.5" fill="#241A15" />

          {/* Front Ribbon Handle */}
          <path
            d="M62 72C60 32 104 32 102 72"
            stroke="#5E1D28"
            strokeWidth="4"
            strokeLinecap="round"
          />

          {/* PITAARA Wordmark on Bag */}
          <text
            x="82"
            y="122"
            textAnchor="middle"
            fill="#241A15"
            fontFamily="Georgia, serif"
            fontSize="16"
            fontWeight="600"
            letterSpacing="3"
          >
            PITAARA
          </text>
          <text
            x="82"
            y="136"
            textAnchor="middle"
            fill="#A68952"
            fontFamily="sans-serif"
            fontSize="7"
            letterSpacing="2.4"
          >
            BY PREET
          </text>
        </svg>
      </motion.div>

      {lastAddedName && (
        <span className="-mt-2 rounded-full bg-[#241A15] px-3 py-1 text-[10px] font-medium tracking-wide text-[#FAF7F2] shadow-md">
          Added: {lastAddedName.split(" ").slice(0, 2).join(" ")} ({itemCount})
        </span>
      )}
    </motion.button>
  );
}
