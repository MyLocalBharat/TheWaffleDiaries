"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatINR } from "@/lib/format";

export function StickyCartBar() {
  const pathname = usePathname();
  const { totalItems, subtotal, isHydrated } = useCart();

  // Hide on cart and checkout pages to avoid redundant chrome
  const hidden =
    !isHydrated ||
    totalItems === 0 ||
    pathname === "/cart" ||
    pathname === "/checkout";

  return (
    <AnimatePresence>
      {!hidden && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="fixed inset-x-0 bottom-0 z-30 p-3 sm:hidden"
        >
          <div className="mx-auto flex max-w-md items-center justify-between gap-3 rounded-2xl border border-brand-orange/30 bg-chocolate px-4 py-3 text-brand-light-cream shadow-card-hover">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-orange text-white">
                <ShoppingBag className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-semibold text-brand-cream/80">
                  {totalItems} {totalItems === 1 ? "item" : "items"}
                </p>
                <p className="text-base font-extrabold text-brand-light-cream">
                  {formatINR(subtotal)}
                </p>
              </div>
            </div>

            <Link
              href="/cart"
              className="inline-flex items-center gap-1.5 rounded-full bg-brand-yellow px-4 py-2 text-sm font-extrabold text-chocolate transition active:scale-95"
            >
              View Cart
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
