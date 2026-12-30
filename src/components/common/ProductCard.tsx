"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Plus, Check } from "lucide-react";
import type { Product } from "@/types";
import { useCart } from "@/context/CartContext";
import { useUI } from "@/context/UIContext";
import { formatINR } from "@/lib/format";
import { CATEGORY_MAP } from "@/data/categories";

interface ProductCardProps {
  product: Product;
  showBestsellerLabel?: boolean;
}

export function ProductCard({
  product,
  showBestsellerLabel = false,
}: ProductCardProps) {
  const { addItem } = useCart();
  const { showToast } = useUI();
  const [justAdded, setJustAdded] = useState(false);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      unitPrice: product.price,
      quantity: 1,
      image: product.image,
      selectedAddOns: [],
    });
    setJustAdded(true);
    showToast(`${product.name} added to cart`);
    window.setTimeout(() => setJustAdded(false), 1100);
  };

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-brand-tan/50 bg-white shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-card">
      <Link
        href={`/product/${product.slug}`}
        className="relative block aspect-[4/3] w-full overflow-hidden bg-brand-cream"
        aria-label={`View details for ${product.name}`}
      >
        <img
          src={product.image}
          alt={product.imageAlt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {(showBestsellerLabel && product.isFeatured) || product.isNew ? (
          <div className="absolute left-2.5 top-2.5 flex gap-1.5">
            {showBestsellerLabel && product.isFeatured && (
              <span className="rounded-full bg-chocolate/90 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-brand-light-cream backdrop-blur-sm">
                Pick
              </span>
            )}
            {product.isNew && (
              <span className="rounded-full bg-brand-yellow px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-chocolate">
                New
              </span>
            )}
          </div>
        ) : null}
      </Link>

      <div className="flex flex-1 flex-col p-3.5 sm:p-4">
        <div className="flex items-center justify-between gap-2 text-[11px]">
          <span className="font-bold uppercase tracking-wider text-brand-orange">
            {CATEGORY_MAP[product.category]?.shortName}
          </span>
          {product.isVegetarian === true && (
            <span
              className="inline-flex h-3.5 w-3.5 items-center justify-center rounded-sm border border-emerald-700"
              title="Vegetarian"
              aria-label="Vegetarian"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-700" />
            </span>
          )}
        </div>

        <Link href={`/product/${product.slug}`} className="mt-1">
          <h3 className="text-sm font-extrabold leading-snug text-chocolate transition group-hover:text-brand-orange sm:text-base">
            {product.name}
          </h3>
        </Link>

        <p className="mt-1 line-clamp-2 flex-1 text-xs leading-relaxed text-chocolate-soft/90">
          {product.description}
        </p>

        <div className="mt-3 flex items-center justify-between gap-2 pt-2">
          <span className="text-base font-extrabold text-chocolate sm:text-lg">
            {formatINR(product.price)}
          </span>

          <button
            type="button"
            onClick={handleQuickAdd}
            disabled={!product.isAvailable}
            aria-label={`Add ${product.name} to cart`}
            className={`inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-xs font-extrabold transition active:scale-95 ${
              justAdded
                ? "bg-emerald-700 text-white"
                : "bg-brand-orange text-white hover:bg-brand-orange-dark"
            } disabled:cursor-not-allowed disabled:opacity-50`}
          >
            {justAdded ? (
              <>
                <Check className="h-3.5 w-3.5" />
                Added
              </>
            ) : (
              <>
                <Plus className="h-3.5 w-3.5" />
                Add
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
