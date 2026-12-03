"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

/**
 * Festive animated Santa sleigh pulled by reindeer flying across the upper viewport.
 * Respects `prefers-reduced-motion` and never intercepts pointer events.
 */
export const SantaSleighOverlay: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-x-0 top-14 sm:top-16 z-40 pointer-events-none select-none overflow-hidden h-32 sm:h-36"
    >
      <motion.div
        initial={{ x: "-380px", y: 8 }}
        animate={{
          x: ["-380px", "110vw"],
          y: [12, -8, 10, -6, 12],
        }}
        transition={{
          x: {
            duration: 18,
            repeat: Infinity,
            repeatDelay: 6,
            ease: "linear",
          },
          y: {
            duration: 4.5,
            repeat: Infinity,
            ease: "easeInOut",
          },
        }}
        className="inline-flex items-center drop-shadow-[0_6px_14px_rgba(15,23,42,0.22)]"
      >
        <svg
          width="340"
          height="96"
          viewBox="0 0 340 96"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-[240px] sm:w-[330px] h-auto"
        >
          {/* Sparkling Magic Trail */}
          <g opacity="0.85">
            <circle cx="14" cy="64" r="2.2" fill="#FDE047" />
            <circle cx="28" cy="56" r="1.6" fill="#93C5FD" />
            <circle cx="42" cy="68" r="2.4" fill="#FDE047" />
            <circle cx="56" cy="59" r="1.5" fill="#FFFFFF" />
            <path
              d="M6 62 Q 36 52 68 64"
              stroke="url(#trailGrad)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray="4 4"
            />
          </g>

          {/* Sleigh / Cart */}
          <g>
            {/* Gold Runners */}
            <path
              d="M66 76 H140 C150 76 155 70 154 63"
              stroke="#F59E0B"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <path
              d="M80 76 L84 66 M124 76 L126 66"
              stroke="#D97706"
              strokeWidth="3"
              strokeLinecap="round"
            />

            {/* Gift Bag & Wrapped Presents inside Cart */}
            <rect x="75" y="40" width="16" height="16" rx="2.5" fill="#16A34A" />
            <path d="M83 40 V56 M75 48 H91" stroke="#FACC15" strokeWidth="2" />
            <rect x="92" y="43" width="14" height="13" rx="2" fill="#2563EB" />
            <path d="M99 43 V56 M92 49.5 H106" stroke="#FFFFFF" strokeWidth="1.8" />

            {/* Santa Claus */}
            <g>
              {/* Santa Body */}
              <circle cx="117" cy="48" r="11" fill="#DC2626" />
              {/* White Coat Trim */}
              <path d="M108 52 H126" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
              {/* Santa Head & Beard */}
              <circle cx="119" cy="34" r="6.5" fill="#FDBA74" />
              <path
                d="M113 35 C114 43 125 43 126 35 Z"
                fill="#FFFFFF"
              />
              {/* Santa Hat */}
              <path d="M112 31 C114 22 125 22 126 30 Z" fill="#DC2626" />
              <rect x="111.5" y="29" width="15" height="3.5" rx="1.75" fill="#FFFFFF" />
              <circle cx="112" cy="24" r="2.3" fill="#FFFFFF" />
              {/* Waving Arm */}
              <path
                d="M124 44 L132 36"
                stroke="#DC2626"
                strokeWidth="4"
                strokeLinecap="round"
              />
              <circle cx="133" cy="35" r="2.3" fill="#FFFFFF" />
            </g>

            {/* Crimson Sleigh Body */}
            <path
              d="M68 50 C68 64 76 69 92 69 H134 C143 69 148 63 148 54 C148 50 144 48 140 50 C134 53 127 54 118 54 H78 C72 54 68 52 68 50 Z"
              fill="#B91C1C"
              stroke="#F59E0B"
              strokeWidth="2"
            />
          </g>

          {/* Reins connecting Santa to Reindeer */}
          <path
            d="M133 45 Q 170 54 202 48 M133 47 Q 210 58 248 48 M133 49 Q 245 60 294 48"
            stroke="#FBBF24"
            strokeWidth="1.4"
            strokeLinecap="round"
            opacity="0.9"
          />

          {/* 3 Galloping Reindeer */}
          {[
            { x: 185, y: 42, isRudolph: false },
            { x: 232, y: 38, isRudolph: false },
            { x: 280, y: 34, isRudolph: true },
          ].map((deer, idx) => (
            <g key={idx} transform={`translate(${deer.x}, ${deer.y})`}>
              {/* Back & Front Legs (galloping pose) */}
              <path
                d="M6 17 L0 26 M10 17 L7 27 M22 16 L28 24 M25 15 L33 21"
                stroke="#78350F"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              {/* Tail */}
              <path d="M3 10 L-2 8" stroke="#FDE68A" strokeWidth="2.2" strokeLinecap="round" />
              {/* Body */}
              <ellipse cx="16" cy="13" rx="13" ry="6.5" fill="#92400E" />
              {/* Neck & Head */}
              <path
                d="M24 11 L30 3 L37 5 L35 10 L28 14 Z"
                fill="#92400E"
              />
              {/* Festive Harness Collar */}
              <path d="M23 9 L27 16" stroke="#DC2626" strokeWidth="2.4" strokeLinecap="round" />
              <circle cx="26" cy="14" r="1.6" fill="#FACC15" />
              {/* Antlers */}
              <path
                d="M29 3 L26 -4 M27 -1 L23 -2 M31 3 L32 -4 M31 -1 L35 -2"
                stroke="#D97706"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              {/* Eye */}
              <circle cx="32.5" cy="5.5" r="0.9" fill="#0F172A" />
              {/* Rudolph's Glowing Red Nose */}
              {deer.isRudolph ? (
                <g>
                  <circle cx="37.5" cy="7" r="4.2" fill="#EF4444" opacity="0.35" />
                  <circle cx="37.5" cy="7" r="2.2" fill="#EF4444" />
                </g>
              ) : (
                <circle cx="37" cy="7" r="1.4" fill="#451A03" />
              )}
            </g>
          ))}

          <defs>
            <linearGradient id="trailGrad" x1="6" y1="62" x2="68" y2="62" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FDE047" stopOpacity="0" />
              <stop offset="1" stopColor="#FDE047" stopOpacity="0.9" />
            </linearGradient>
          </defs>
        </svg>
      </motion.div>
    </div>
  );
};
