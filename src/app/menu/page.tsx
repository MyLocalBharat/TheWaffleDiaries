import React, { Suspense } from "react";
import type { Metadata } from "next";
import { MenuClient } from "@/components/menu/MenuClient";

export const metadata: Metadata = {
  title: "The Menu",
  description:
    "Explore classic, loaded, fruity and dessert waffles, plus drinks and shareable combos from The Waffle Diaries.",
};

export default function MenuPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-16 text-center text-sm font-bold text-chocolate-soft">
          Loading menu...
        </div>
      }
    >
      <MenuClient />
    </Suspense>
  );
}
