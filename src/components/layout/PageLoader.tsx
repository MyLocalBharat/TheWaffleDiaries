"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SITE_CONFIG } from "@/data/links";

const LOADING_STEPS = [
  "Baking your waffle golden...",
  "Pouring rich melted chocolate...",
  "Just one delicious bite...",
];

export function PageLoader() {
  const [visible, setVisible] = useState(true);
  const [stepIndex, setStepIndex] = useState(0);

  useEffect(() => {
    const step1 = window.setTimeout(() => setStepIndex(1), 750);
    const step2 = window.setTimeout(() => setStepIndex(2), 1550);
    const done = window.setTimeout(() => setVisible(false), 2550);

    return () => {
      window.clearTimeout(step1);
      window.clearTimeout(step2);
      window.clearTimeout(done);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="page-loader"
          role="status"
          aria-live="polite"
          aria-label="Loading The Waffle Diaries"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.4, ease: "easeOut" } }}
          style={{ backgroundColor: "#FFF4E6" }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-brand-light-cream px-6 text-center"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="flex flex-col items-center"
          >
            {/* Tilted Chocolaty Triangular Waffle Slice with 2 Clean Bites */}
            <div className="relative flex items-center justify-center">
              {/* Soft warm cocoa glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute h-36 w-36 rounded-full bg-chocolate/10 blur-2xl"
              />

              <motion.div
                animate={{ rotate: [-12, -9, -12], y: [0, -3, 0] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                className="relative h-44 w-44 sm:h-48 sm:w-48"
              >
                <svg
                  viewBox="0 0 180 180"
                  className="h-full w-full drop-shadow-xl"
                  aria-hidden="true"
                >
                  <defs>
                    <clipPath id="waffle-triangle-clip">
                      <path d="M22 50 Q90 10 158 50 L98 158 Q90 168 82 158 Z" />
                    </clipPath>

                    {/* Subtle 2-bite mask so the slice stays full and tasty */}
                    <mask id="waffle-triangle-bite-mask">
                      <rect x="0" y="0" width="180" height="180" fill="white" />

                      {/* Bite 1 — Start at the bottom tip */}
                      <motion.g
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.6, duration: 0.16, ease: "easeOut" }}
                        style={{ transformOrigin: "90px 150px" }}
                      >
                        <circle cx="90" cy="156" r="20" fill="black" />
                        <circle cx="77" cy="147" r="9" fill="black" />
                      </motion.g>

                      {/* Bite 2 — Clean bite on the right side */}
                      <motion.g
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 1.15, duration: 0.16, ease: "easeOut" }}
                        style={{ transformOrigin: "136px 82px" }}
                      >
                        <circle cx="142" cy="80" r="19" fill="black" />
                        <circle cx="131" cy="65" r="10" fill="black" />
                      </motion.g>

                      {/* Bite 3 — Smaller bite on the right side */}
                      <motion.g
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 1.6, duration: 0.16, ease: "easeOut" }}
                        style={{ transformOrigin: "126px 114px" }}
                      >
                        <circle cx="128" cy="116" r="15" fill="black" />
                        <circle cx="118" cy="106" r="8" fill="black" />
                      </motion.g>

                      {/* Bite 4 — Clean bite on the left side */}
                      <motion.g
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 2.0, duration: 0.16, ease: "easeOut" }}
                        style={{ transformOrigin: "44px 104px" }}
                      >
                        <circle cx="38" cy="102" r="18" fill="black" />
                        <circle cx="48" cy="116" r="9" fill="black" />
                      </motion.g>
                    </mask>
                  </defs>

                  <g mask="url(#waffle-triangle-bite-mask)">
                    {/* Outer crispy crust */}
                    <path
                      d="M22 50 Q90 10 158 50 L98 158 Q90 168 82 158 Z"
                      fill="#C9731E"
                      stroke="#7A3B0E"
                      strokeWidth="5"
                      strokeLinejoin="round"
                    />

                    <g clipPath="url(#waffle-triangle-clip)">
                      {/* Inner golden waffle */}
                      <path
                        d="M28 54 Q90 20 152 54 L96 152 Q90 160 84 152 Z"
                        fill="#F2A93B"
                      />

                      {/* Waffle grid pockets */}
                      {[24, 52, 80, 108, 136].map((x) =>
                        [28, 56, 84, 112, 140].map((y) => (
                          <rect
                            key={`${x}-${y}`}
                            x={x}
                            y={y}
                            width="20"
                            height="20"
                            rx="4"
                            fill="#C46E18"
                            opacity="0.92"
                          />
                        ))
                      )}

                      {/* Rich milk chocolate coat draped over the top half */}
                      <path
                        d="M16 44 Q90 6 164 44 L158 88 Q144 74 134 94 Q122 108 114 86 Q102 74 92 104 Q80 122 70 92 Q58 76 48 96 Q36 80 22 86 Z"
                        fill="#5A2214"
                      />

                      {/* Deeper dark chocolate dip layer */}
                      <path
                        d="M18 46 Q90 10 162 46 L154 74 Q140 62 128 80 Q114 64 98 86 Q84 64 70 84 Q54 62 40 76 Q28 66 22 70 Z"
                        fill="#3B140A"
                      />

                      {/* Glossy thick chocolate drips toward tip */}
                      <path
                        d="M36 96 C62 78, 80 112, 104 94 C122 80, 136 106, 152 92"
                        fill="none"
                        stroke="#4A1A0E"
                        strokeWidth="10"
                        strokeLinecap="round"
                      />
                      <path
                        d="M54 126 C72 112, 88 136, 108 120 C122 108, 132 126, 144 116"
                        fill="none"
                        stroke="#3B140A"
                        strokeWidth="8"
                        strokeLinecap="round"
                      />

                      {/* White chocolate & caramel drizzle */}
                      <path
                        d="M30 68 C56 54, 76 80, 100 64 C122 48, 138 76, 154 60"
                        fill="none"
                        stroke="#FFF0D6"
                        strokeWidth="3.8"
                        strokeLinecap="round"
                        opacity="0.92"
                      />
                      <path
                        d="M46 112 C68 98, 86 122, 110 106 C126 96, 136 112, 146 102"
                        fill="none"
                        stroke="#FDE2B8"
                        strokeWidth="3.2"
                        strokeLinecap="round"
                        opacity="0.88"
                      />

                      {/* Gloss sheen highlights on melted chocolate */}
                      <path
                        d="M38 54 C58 44, 78 44, 96 52"
                        fill="none"
                        stroke="#8F4934"
                        strokeWidth="3"
                        strokeLinecap="round"
                        opacity="0.65"
                      />
                      <path
                        d="M108 58 C120 56, 132 60, 140 66"
                        fill="none"
                        stroke="#8F4934"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        opacity="0.55"
                      />

                      {/* Rich melted chocolate center toppings (no white space) */}
                      <circle cx="92" cy="54" r="4.2" fill="#2A0C05" />
                      <ellipse cx="98" cy="60" rx="4.5" ry="2.2" transform="rotate(-14 98 60)" fill="#E7B583" />

                      {/* Fresh strawberry slice */}
                      <g transform="translate(56, 66) rotate(-18)">
                        <ellipse cx="0" cy="0" rx="13" ry="10" fill="#E63946" />
                        <ellipse cx="0" cy="0" rx="8.5" ry="6.5" fill="#FF758F" opacity="0.55" />
                        <circle cx="-4" cy="-2" r="1.2" fill="#FFE8A3" />
                        <circle cx="3" cy="-2.5" r="1.2" fill="#FFE8A3" />
                        <circle cx="0" cy="3" r="1.2" fill="#FFE8A3" />
                        <circle cx="-5" cy="3.5" r="1.1" fill="#FFE8A3" />
                        <circle cx="5" cy="2" r="1.1" fill="#FFE8A3" />
                      </g>

                      {/* Extra choco chips & chunks */}
                      <circle cx="76" cy="96" r="4.2" fill="#2A0C05" />
                      <circle cx="118" cy="76" r="4" fill="#2A0C05" />
                      <circle cx="88" cy="132" r="3.8" fill="#2A0C05" />
                      <circle cx="62" cy="108" r="3.6" fill="#3B140A" />
                      <circle cx="102" cy="116" r="3.6" fill="#2A0C05" />
                      <circle cx="122" cy="102" r="3.2" fill="#3B140A" />

                      {/* Nut flakes & sprinkles */}
                      <ellipse cx="82" cy="78" rx="4.5" ry="2.2" transform="rotate(24 82 78)" fill="#F3D2A2" />
                      <ellipse cx="110" cy="92" rx="4" ry="2.1" transform="rotate(-18 110 92)" fill="#E7B583" />
                      <rect x="68" y="50" width="7" height="2.6" rx="1.3" transform="rotate(-25 68 50)" fill="#FF6B8B" />
                      <rect x="114" y="52" width="7" height="2.6" rx="1.3" transform="rotate(28 114 52)" fill="#FFD166" />
                      <rect x="96" y="88" width="6.5" height="2.6" rx="1.3" transform="rotate(-30 96 88)" fill="#FF6B8B" />
                      <rect x="56" y="94" width="6.5" height="2.6" rx="1.3" transform="rotate(20 56 94)" fill="#FFE66D" />
                    </g>
                  </g>

                  {/* Subtle crumbs matching bite order: bottom → right → small right */}
                  <motion.circle
                    cx="90"
                    cy="160"
                    r="4"
                    fill="#F2A93B"
                    initial={{ opacity: 0, x: 0, y: 0, scale: 0 }}
                    animate={{ opacity: [0, 1, 0], x: -12, y: 12, scale: [0, 1.05, 0.4] }}
                    transition={{ delay: 0.62, duration: 0.5 }}
                  />
                  <motion.circle
                    cx="150"
                    cy="76"
                    r="4"
                    fill="#3B140A"
                    initial={{ opacity: 0, x: 0, y: 0, scale: 0 }}
                    animate={{ opacity: [0, 1, 0], x: 14, y: -12, scale: [0, 1.05, 0.4] }}
                    transition={{ delay: 1.17, duration: 0.5 }}
                  />
                  <motion.circle
                    cx="144"
                    cy="92"
                    r="3.2"
                    fill="#D9822B"
                    initial={{ opacity: 0, x: 0, y: 0, scale: 0 }}
                    animate={{ opacity: [0, 1, 0], x: 16, y: 8, scale: [0, 1, 0.4] }}
                    transition={{ delay: 1.21, duration: 0.5 }}
                  />
                  <motion.circle
                    cx="136"
                    cy="118"
                    r="3.4"
                    fill="#4A1A0E"
                    initial={{ opacity: 0, x: 0, y: 0, scale: 0 }}
                    animate={{ opacity: [0, 1, 0], x: 14, y: 8, scale: [0, 1, 0.4] }}
                    transition={{ delay: 1.62, duration: 0.5 }}
                  />
                  <motion.circle
                    cx="32"
                    cy="100"
                    r="3.6"
                    fill="#D9822B"
                    initial={{ opacity: 0, x: 0, y: 0, scale: 0 }}
                    animate={{ opacity: [0, 1, 0], x: -14, y: -8, scale: [0, 1.05, 0.4] }}
                    transition={{ delay: 2.02, duration: 0.48 }}
                  />
                </svg>
              </motion.div>
            </div>

            <p className="mt-2 font-display text-2xl font-semibold text-chocolate">
              {SITE_CONFIG.brandName}
            </p>

            {/* Rich chocolate-to-orange progress bar */}
            <div className="mt-4 h-1.5 w-48 overflow-hidden rounded-full bg-chocolate/15">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "0%" }}
                transition={{ duration: 2.45, ease: "easeInOut" }}
                className="h-full w-full rounded-full bg-gradient-to-r from-chocolate via-brand-orange to-brand-yellow"
              />
            </div>

            <motion.p
              key={stepIndex}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="mt-3 text-sm font-bold text-chocolate-soft"
            >
              {LOADING_STEPS[stepIndex]}
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
