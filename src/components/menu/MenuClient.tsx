"use client";

import React, { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { CATEGORIES } from "@/data/categories";
import type { ProductCategory } from "@/types";
import { ProductCard } from "@/components/common/ProductCard";
import { SectionHeading } from "@/components/common/SectionHeading";

type SortOption = "featured" | "price-asc" | "price-desc";

export function MenuClient() {
  const { products } = useStore();
  const searchParams = useSearchParams();
  const initialCat = searchParams.get("category") as ProductCategory | null;

  const [selectedCategory, setSelectedCategory] = useState<
    "all" | ProductCategory
  >(
    initialCat && CATEGORIES.some((c) => c.id === initialCat)
      ? initialCat
      : "all"
  );
  const [query, setQuery] = useState("");
  const [vegOnly, setVegOnly] = useState(false);
  const [eggFreeOnly, setEggFreeOnly] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>("featured");

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = products.filter((p) => {
      if (selectedCategory !== "all" && p.category !== selectedCategory)
        return false;
      if (vegOnly && p.isVegetarian !== true) return false;
      if (eggFreeOnly && p.isEggFree !== true) return false;
      if (
        q &&
        !p.name.toLowerCase().includes(q) &&
        !p.description.toLowerCase().includes(q) &&
        !p.tags.some((t) => t.toLowerCase().includes(q))
      ) {
        return false;
      }
      return true;
    });

    if (sortBy === "price-asc") {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === "price-desc") {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [products, selectedCategory, query, vegOnly, eggFreeOnly, sortBy]);

  const clearFilters = () => {
    setSelectedCategory("all");
    setQuery("");
    setVegOnly(false);
    setEggFreeOnly(false);
    setSortBy("featured");
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <SectionHeading
        eyebrow="Diary Page 03 · Full Collection"
        title="The Menu"
        subtitle="Find your next favourite."
      />

      <p className="mt-2 text-xs font-semibold text-chocolate/65">
        *All prices shown are sample INR development prices (to be confirmed). Dietary &amp; egg-free availability is only shown where verified.
      </p>

      {/* Search & Filter Bar */}
      <div className="mt-8 rounded-3xl border border-brand-tan/80 bg-white/80 p-4 shadow-soft sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Search Input */}
          <div className="relative flex-1 max-w-md">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-chocolate/50" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search waffles, drinks, combos..."
              aria-label="Search menu items"
              className="w-full rounded-full border border-brand-tan bg-brand-light-cream py-2.5 pl-10 pr-4 text-sm font-medium text-chocolate placeholder:text-chocolate/45 focus:border-brand-orange focus:outline-none"
            />
          </div>

          {/* Dietary + Sort Controls */}
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setVegOnly((v) => !v)}
              aria-pressed={vegOnly}
              className={`rounded-full border px-3.5 py-2 text-xs font-bold transition ${
                vegOnly
                  ? "border-emerald-700 bg-emerald-700 text-white"
                  : "border-brand-tan bg-brand-light-cream text-chocolate hover:bg-brand-cream"
              }`}
            >
              Vegetarian
            </button>

            <button
              type="button"
              onClick={() => setEggFreeOnly((v) => !v)}
              aria-pressed={eggFreeOnly}
              className={`rounded-full border px-3.5 py-2 text-xs font-bold transition ${
                eggFreeOnly
                  ? "border-amber-700 bg-amber-700 text-white"
                  : "border-brand-tan bg-brand-light-cream text-chocolate hover:bg-brand-cream"
              }`}
            >
              Egg-free
            </button>

            <div className="inline-flex items-center gap-2 rounded-full border border-brand-tan bg-brand-light-cream px-3 py-1.5">
              <SlidersHorizontal className="h-3.5 w-3.5 text-chocolate/60" />
              <label htmlFor="sort-menu" className="sr-only">
                Sort products
              </label>
              <select
                id="sort-menu"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="bg-transparent text-xs font-bold text-chocolate focus:outline-none"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        {/* Category Pills */}
        <div className="mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            className={`rounded-full px-4 py-2 text-xs font-extrabold transition sm:text-sm ${
              selectedCategory === "all"
                ? "bg-chocolate text-brand-light-cream shadow-sm"
                : "bg-brand-cream text-chocolate hover:bg-brand-tan/50"
            }`}
          >
            All ({products.length})
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`rounded-full px-4 py-2 text-xs font-extrabold transition sm:text-sm ${
                selectedCategory === cat.id
                  ? "bg-chocolate text-brand-light-cream shadow-sm"
                  : "bg-brand-cream text-chocolate hover:bg-brand-tan/50"
              }`}
            >
              {cat.shortName}
            </button>
          ))}
        </div>
      </div>

      {/* Results Count */}
      <div className="mt-6 flex items-center justify-between text-xs font-bold text-chocolate/70">
        <span>
          Showing {filteredProducts.length}{" "}
          {filteredProducts.length === 1 ? "item" : "items"}
        </span>
        {(selectedCategory !== "all" || query || vegOnly || eggFreeOnly) && (
          <button
            type="button"
            onClick={clearFilters}
            className="inline-flex items-center gap-1 text-brand-orange hover:underline"
          >
            <X className="h-3.5 w-3.5" />
            Clear filters
          </button>
        )}
      </div>

      {/* Grid */}
      {filteredProducts.length === 0 ? (
        <div className="diary-card mt-8 p-10 text-center">
          <p className="font-display text-2xl text-chocolate">
            No matching items found.
          </p>
          <p className="mt-2 text-sm text-chocolate-soft">
            {eggFreeOnly
              ? "Egg-free formulations are currently pending confirmation prior to launch."
              : "Try adjusting your search or clearing the active filters."}
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="mt-5 rounded-full bg-brand-orange px-6 py-2.5 text-sm font-extrabold text-white transition hover:bg-brand-orange-dark"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}
