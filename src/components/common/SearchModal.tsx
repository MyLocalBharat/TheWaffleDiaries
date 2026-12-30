"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Search, X, ArrowRight } from "lucide-react";
import { useUI } from "@/context/UIContext";
import { PRODUCTS } from "@/data/products";
import { CATEGORY_MAP } from "@/data/categories";
import { formatINR } from "@/lib/format";

export function SearchModal() {
  const { isSearchOpen, closeSearch } = useUI();
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isSearchOpen) return;
    setQuery("");
    const timer = window.setTimeout(() => inputRef.current?.focus(), 60);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeSearch();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isSearchOpen, closeSearch]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 6);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
    );
  }, [query]);

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-16 sm:pt-24"
          role="dialog"
          aria-modal="true"
          aria-label="Search menu"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeSearch}
            className="absolute inset-0 bg-chocolate-deep/55 backdrop-blur-[2px]"
          />
          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.97 }}
            transition={{ duration: 0.2 }}
            className="relative z-10 w-full max-w-xl overflow-hidden rounded-3xl border border-brand-tan bg-brand-light-cream shadow-card-hover"
          >
            <div className="flex items-center gap-3 border-b border-brand-tan/60 px-5 py-4">
              <Search className="h-5 w-5 shrink-0 text-brand-orange" />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search waffles, drinks, combos..."
                className="w-full bg-transparent text-base font-medium text-chocolate placeholder:text-chocolate/45 focus:outline-none"
                aria-label="Search waffles, drinks, combos"
              />
              <button
                type="button"
                onClick={closeSearch}
                aria-label="Close search"
                className="rounded-full p-1.5 text-chocolate/70 transition hover:bg-brand-cream hover:text-chocolate"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto p-3">
              <p className="px-3 pb-2 pt-1 text-xs font-bold uppercase tracking-wider text-chocolate/60">
                {query.trim()
                  ? `${results.length} result${results.length === 1 ? "" : "s"}`
                  : "Quick picks"}
              </p>
              {results.length === 0 ? (
                <div className="px-4 py-8 text-center">
                  <p className="font-display text-xl text-chocolate">
                    No waffles found
                  </p>
                  <p className="mt-1 text-sm text-chocolate-soft">
                    Try searching for chocolate, biscoff, fruity or shake.
                  </p>
                </div>
              ) : (
                <ul className="space-y-1">
                  {results.map((product) => (
                    <li key={product.id}>
                      <Link
                        href={`/product/${product.slug}`}
                        onClick={closeSearch}
                        className="group flex items-center gap-3.5 rounded-2xl p-2.5 transition hover:bg-brand-cream/80"
                      >
                        <img
                          src={product.image}
                          alt={product.imageAlt}
                          className="h-14 w-16 shrink-0 rounded-xl border border-brand-tan/50 object-cover"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <span className="truncate font-bold text-chocolate">
                              {product.name}
                            </span>
                            <span className="rounded-full bg-brand-cream px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-chocolate-soft">
                              {CATEGORY_MAP[product.category]?.shortName}
                            </span>
                          </div>
                          <p className="truncate text-xs text-chocolate-soft">
                            {product.description}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-extrabold text-chocolate">
                            {formatINR(product.price)}
                          </span>
                          <ArrowRight className="h-4 w-4 text-brand-orange transition group-hover:translate-x-0.5" />
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
