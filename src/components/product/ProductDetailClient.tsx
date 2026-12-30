"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Check, Minus, Plus, ShoppingBag } from "lucide-react";
import type { Product } from "@/types";
import { PRODUCT_ADD_ON_OPTIONS } from "@/data/addOns";
import { CATEGORY_MAP } from "@/data/categories";
import { useCart } from "@/context/CartContext";
import { useUI } from "@/context/UIContext";
import { formatINR } from "@/lib/format";
import { ProductCard } from "@/components/common/ProductCard";

interface ProductDetailClientProps {
  product: Product;
  related: Product[];
}

export function ProductDetailClient({
  product,
  related,
}: ProductDetailClientProps) {
  const { addItem } = useCart();
  const { showToast } = useUI();

  const [quantity, setQuantity] = useState(1);
  const [selectedAddOnIds, setSelectedAddOnIds] = useState<string[]>([]);
  const [added, setAdded] = useState(false);

  const availableAddOns = useMemo(
    () =>
      PRODUCT_ADD_ON_OPTIONS.filter(
        (opt) => opt.isAvailable && product.addOns.includes(opt.id)
      ),
    [product.addOns]
  );

  const toggleAddOn = (id: string) => {
    setSelectedAddOnIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const selectedAddOns = availableAddOns.filter((o) =>
    selectedAddOnIds.includes(o.id)
  );
  const addOnsTotal = selectedAddOns.reduce((sum, o) => sum + o.price, 0);
  const unitTotal = product.price + addOnsTotal;
  const lineTotal = unitTotal * quantity;

  const handleAddToCart = () => {
    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      unitPrice: product.price,
      quantity,
      image: product.image,
      selectedAddOns: selectedAddOns.map((a) => ({
        id: a.id,
        name: a.name,
        price: a.price,
        group: a.group,
      })),
    });
    setAdded(true);
    showToast(`${quantity} × ${product.name} added to cart`);
    window.setTimeout(() => setAdded(false), 1400);
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <Link
        href="/menu"
        className="inline-flex items-center gap-1.5 rounded-full border border-brand-tan bg-white/80 px-4 py-2 text-xs font-extrabold text-chocolate transition hover:bg-brand-cream"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Menu
      </Link>

      <div className="mt-6 grid gap-10 lg:grid-cols-12">
        {/* Left: Product Image */}
        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-[2rem] border-4 border-brand-cream bg-brand-cream p-2 shadow-card">
            <div className="aspect-[4/3] overflow-hidden rounded-[1.5rem]">
              <img
                src={product.image}
                alt={product.imageAlt}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Right: Info & Controls */}
        <div className="flex flex-col lg:col-span-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-brand-cream px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-brand-orange">
              {CATEGORY_MAP[product.category]?.name}
            </span>
            {product.isVegetarian === true && (
              <span className="rounded-full border border-emerald-700/30 bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-800">
                Vegetarian
              </span>
            )}
            {product.isEggFree === true && (
              <span className="rounded-full border border-amber-700/30 bg-amber-50 px-2.5 py-1 text-xs font-bold text-amber-900">
                Egg-free
              </span>
            )}
            {product.isNew && (
              <span className="rounded-full bg-brand-yellow px-2.5 py-1 text-xs font-bold text-chocolate">
                New
              </span>
            )}
          </div>

          <h1 className="mt-4 font-display text-4xl text-chocolate sm:text-5xl">
            {product.name}
          </h1>

          <p className="mt-3 text-base leading-relaxed text-chocolate-soft">
            {product.description}
          </p>

          <div className="mt-5 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-chocolate">
              {formatINR(product.price)}
            </span>
            {product.isSamplePrice && (
              <span className="text-xs font-semibold text-chocolate/55">
                (Sample development price)
              </span>
            )}
          </div>

          {/* Add-ons */}
          {availableAddOns.length > 0 && (
            <div className="mt-6 rounded-3xl border border-brand-tan/80 bg-white/75 p-4">
              <h2 className="text-sm font-extrabold uppercase tracking-wider text-chocolate">
                Customise with Add-ons
              </h2>
              <div className="mt-3 space-y-2">
                {availableAddOns.map((opt) => {
                  const checked = selectedAddOnIds.includes(opt.id);
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => toggleAddOn(opt.id)}
                      aria-pressed={checked}
                      className={`flex w-full items-center justify-between rounded-2xl border px-3.5 py-2.5 text-left text-sm transition ${
                        checked
                          ? "border-brand-orange bg-brand-cream/80 font-extrabold text-chocolate"
                          : "border-brand-tan/60 bg-brand-light-cream/60 font-semibold text-chocolate/85 hover:bg-brand-cream/50"
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <span
                          className={`flex h-5 w-5 items-center justify-center rounded-md border ${
                            checked
                              ? "border-brand-orange bg-brand-orange text-white"
                              : "border-brand-tan bg-white"
                          }`}
                        >
                          {checked && <Check className="h-3.5 w-3.5" />}
                        </span>
                        {opt.name}
                      </span>
                      <span className="text-xs font-bold text-brand-orange">
                        +{formatINR(opt.price)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Quantity & CTA */}
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <div className="inline-flex items-center gap-3 rounded-full border border-brand-tan bg-white px-3 py-1.5 shadow-sm">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="flex h-8 w-8 items-center justify-center rounded-full text-chocolate transition hover:bg-brand-cream"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="min-w-[24px] text-center text-base font-extrabold text-chocolate">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Increase quantity"
                className="flex h-8 w-8 items-center justify-center rounded-full text-chocolate transition hover:bg-brand-cream"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            <motion.button
              type="button"
              whileTap={{ scale: 0.96 }}
              onClick={handleAddToCart}
              className={`inline-flex flex-1 items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-extrabold text-white shadow-soft transition sm:text-base ${
                added
                  ? "bg-emerald-700"
                  : "bg-brand-orange hover:bg-brand-orange-dark"
              }`}
            >
              {added ? (
                <>
                  <Check className="h-4 w-4" />
                  Added to Cart
                </>
              ) : (
                <>
                  <ShoppingBag className="h-4 w-4" />
                  Add to Cart · {formatINR(lineTotal)}
                </>
              )}
            </motion.button>
          </div>
        </div>
      </div>

      {/* Info cards below */}
      <div className="mt-12 grid gap-4 md:grid-cols-3">
        <div className="diary-card p-5">
          <h3 className="text-sm font-extrabold uppercase tracking-wider text-brand-orange">
            Ingredients
          </h3>
          <p className="mt-2 text-sm text-chocolate-soft">
            {product.ingredients}
          </p>
        </div>
        <div className="diary-card p-5">
          <h3 className="text-sm font-extrabold uppercase tracking-wider text-brand-orange">
            Allergen Information
          </h3>
          <p className="mt-2 text-sm text-chocolate-soft">{product.allergens}</p>
        </div>
        <div className="diary-card p-5">
          <h3 className="text-sm font-extrabold uppercase tracking-wider text-brand-orange">
            Preparation Note
          </h3>
          <p className="mt-2 text-sm text-chocolate-soft">
            {product.preparationNote}
          </p>
        </div>
      </div>

      {/* Related products */}
      <div className="mt-16">
        <h2 className="font-display text-3xl text-chocolate">
          You might also like
        </h2>
        <div className="mt-6 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {related.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
