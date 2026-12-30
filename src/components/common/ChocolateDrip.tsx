"use client";

import React from "react";
import { motion } from "framer-motion";

interface ChocolateDripProps {
  topColor?: string;
  bottomColor?: string;
  flip?: boolean;
  className?: string;
}

export function ChocolateDrip({
  topColor = "#552014",
  bottomColor = "#FFF4E6",
  flip = false,
  className = "",
}: ChocolateDripProps) {
  return (
    <div
      className={`relative w-full overflow-hidden leading-none ${className}`}
      style={{
        backgroundColor: bottomColor,
        transform: flip ? "scaleY(-1)" : undefined,
      }}
      aria-hidden="true"
    >
      <motion.svg
        initial={{ opacity: 0.9, y: -6 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="block h-[56px] w-full sm:h-[76px] md:h-[92px]"
      >
        {/* Subtle orange accent wave behind drip */}
        <path
          d="M0,0 L1440,0 L1440,36 C1370,62 1320,28 1255,58 C1190,88 1140,42 1065,46 C990,50 945,102 880,96 C815,90 780,38 715,44 C650,50 610,98 540,90 C470,82 435,34 360,48 C285,62 245,110 175,92 C105,74 55,34 0,52 Z"
          fill="#DD7D20"
          fillOpacity="0.45"
        />
        {/* Primary chocolate drip */}
        <path
          d="M0,0 L1440,0 L1440,26 C1390,48 1358,18 1318,40 C1288,57 1272,88 1244,86 C1216,84 1210,36 1170,32 C1120,27 1098,74 1060,72 C1022,70 1012,24 958,28 C912,32 894,104 854,100 C814,96 806,30 756,30 C708,30 688,68 654,68 C620,68 606,24 556,28 C512,32 496,94 456,92 C416,90 404,34 352,32 C300,30 282,76 244,74 C206,72 196,26 144,30 C92,34 62,64 0,40 Z"
          fill={topColor}
        />
      </motion.svg>
    </div>
  );
}
