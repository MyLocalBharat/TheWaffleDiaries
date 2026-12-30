"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Check, Minus, Plus, RotateCcw, ShoppingBag } from "lucide-react";
import {
  BUILDER_LIMITS,
  WAFFLE_BASES,
  WAFFLE_EXTRAS,
  WAFFLE_SAUCES,
  WAFFLE_TOPPINGS,
} from "@/data/addOns";
import { useCart } from "@/context/CartContext";
import { useUI } from "@/context/UIContext";
import { formatINR } from "@/lib/format";
import { SectionHeading } from "@/components/common/SectionHeading";

export function WaffleBuilderClient() {
  const { addItem } = useCart();
  const { showToast } = useUI();

  const [baseId, setBaseId] = useState(WAFFLE_BASES[0].id);
  const [sauceIds, setSauceIds] = useState<string[]>([WAFFLE_SAUCES[0].id]);
  const [toppingIds, setToppingIds] = useState<string[]>([
    WAFFLE_TOPPINGS[2].id,
  ]);
  const [extraIds, setExtraIds] = useState<string[]>([]);
  const [quantity, setQuantity] = useState(1);

  const selectedBase =
    WAFFLE_BASES.find((b) => b.id === baseId) ?? WAFFLE_BASES[0];
  const selectedSauces = WAFFLE_SAUCES.filter((s) => sauceIds.includes(s.id));
  const selectedToppings = WAFFLE_TOPPINGS.filter((t) =>
    toppingIds.includes(t.id)
  );
  const selectedExtras = WAFFLE_EXTRAS.filter((e) => extraIds.includes(e.id));

  const toggleMulti = (
    id: string,
    list: string[],
    setter: React.Dispatch<React.SetStateAction<string[]>>,
    limit: number,
    label: string
  ) => {
    if (list.includes(id)) {
      setter(list.filter((item) => item !== id));
      return;
    }
    if (list.length >= limit) {
      showToast(`You can select up to ${limit} ${label}.`, "info");
      return;
    }
    setter([...list, id]);
  };

  const addOnsPrice =
    selectedSauces.reduce((s, i) => s + i.price, 0) +
    selectedToppings.reduce((s, i) => s + i.price, 0) +
    selectedExtras.reduce((s, i) => s + i.price, 0);
  const unitTotal = selectedBase.price + addOnsPrice;
  const total = unitTotal * quantity;

  const handleReset = () => {
    setBaseId(WAFFLE_BASES[0].id);
    setSauceIds([]);
    setToppingIds([]);
    setExtraIds([]);
    setQuantity(1);
  };

  const handleAddCustom = () => {
    const allAddOns = [
      ...selectedSauces,
      ...selectedToppings,
      ...selectedExtras,
    ].map((item) => ({
      id: item.id,
      name: item.name,
      price: item.price,
      group: item.group,
    }));

    const summaryParts = [
      selectedBase.name,
      selectedSauces.length > 0
        ? `Sauces: ${selectedSauces.map((s) => s.name).join(", ")}`
        : null,
      selectedToppings.length > 0
        ? `Toppings: ${selectedToppings.map((t) => t.name).join(", ")}`
        : null,
      selectedExtras.length > 0
        ? `Extras: ${selectedExtras.map((e) => e.name).join(", ")}`
        : null,
    ].filter(Boolean);

    addItem({
      productId: `custom-${selectedBase.id}`,
      slug: "build-your-waffle",
      name: `Custom ${selectedBase.name}`,
      unitPrice: selectedBase.price,
      quantity,
      image:
        "https://images.unsplash.com/photo-1613483515012-8879be29b578?auto=format&fit=crop&w=900&q=80",
      selectedAddOns: allAddOns,
      isCustom: true,
      customSummary: summaryParts.join(" · "),
    });

    showToast("Your custom waffle was added to the cart!");
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <SectionHeading
        eyebrow="Interactive Builder"
        title="Let's Create Something Delicious."
        subtitle="Your imagination. Your waffle."
      />

      <p className="mt-2 text-xs font-semibold text-chocolate/65">
        *All prices shown are sample INR development prices (to be confirmed before launch).
      </p>

      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        {/* Left: Selection Steps */}
        <div className="space-y-6 lg:col-span-7">
          {/* STEP 1: BASE */}
          <div className="diary-card p-5 sm:p-6">
            <h2 className="text-base font-extrabold text-chocolate">
              Step 1 — Choose Your Base
            </h2>
            <p className="mt-1 text-xs text-chocolate-soft">Pick 1 base</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {WAFFLE_BASES.map((base) => {
                const active = base.id === baseId;
                return (
                  <button
                    key={base.id}
                    type="button"
                    onClick={() => setBaseId(base.id)}
                    aria-pressed={active}
                    className={`rounded-2xl border p-4 text-left transition ${
                      active
                        ? "border-brand-orange bg-brand-cream shadow-sm ring-2 ring-brand-orange/30"
                        : "border-brand-tan/70 bg-brand-light-cream/60 hover:bg-brand-cream/60"
                    }`}
                  >
                    <div
                      className="h-6 w-6 rounded-full border-2 border-chocolate/30"
                      style={{ backgroundColor: base.color }}
                    />
                    <p className="mt-2.5 text-sm font-extrabold text-chocolate">
                      {base.name}
                    </p>
                    <p className="mt-1 text-xs font-bold text-brand-orange">
                      {formatINR(base.price)}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* STEP 2: SAUCES */}
          <div className="diary-card p-5 sm:p-6">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-extrabold text-chocolate">
                Step 2 — Choose Your Sauce
              </h2>
              <span className="text-xs font-bold text-chocolate/60">
                {sauceIds.length}/{BUILDER_LIMITS.maxSauces} selected
              </span>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {WAFFLE_SAUCES.map((sauce) => {
                const active = sauceIds.includes(sauce.id);
                return (
                  <button
                    key={sauce.id}
                    type="button"
                    onClick={() =>
                      toggleMulti(
                        sauce.id,
                        sauceIds,
                        setSauceIds,
                        BUILDER_LIMITS.maxSauces,
                        "sauces"
                      )
                    }
                    aria-pressed={active}
                    className={`flex items-center justify-between rounded-2xl border p-3 text-left transition ${
                      active
                        ? "border-brand-orange bg-brand-cream font-extrabold"
                        : "border-brand-tan/70 bg-brand-light-cream/60 hover:bg-brand-cream/60"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className="h-4 w-4 shrink-0 rounded-full border border-chocolate/30"
                        style={{ backgroundColor: sauce.color }}
                      />
                      <span className="text-xs font-bold text-chocolate">
                        {sauce.name}
                      </span>
                    </div>
                    <span className="text-[11px] font-bold text-brand-orange">
                      +{formatINR(sauce.price)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* STEP 3: TOPPINGS */}
          <div className="diary-card p-5 sm:p-6">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-extrabold text-chocolate">
                Step 3 — Choose Your Toppings
              </h2>
              <span className="text-xs font-bold text-chocolate/60">
                {toppingIds.length}/{BUILDER_LIMITS.maxToppings} selected
              </span>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {WAFFLE_TOPPINGS.map((topping) => {
                const active = toppingIds.includes(topping.id);
                return (
                  <button
                    key={topping.id}
                    type="button"
                    onClick={() =>
                      toggleMulti(
                        topping.id,
                        toppingIds,
                        setToppingIds,
                        BUILDER_LIMITS.maxToppings,
                        "toppings"
                      )
                    }
                    aria-pressed={active}
                    className={`flex items-center justify-between rounded-2xl border p-3 text-left transition ${
                      active
                        ? "border-brand-orange bg-brand-cream font-extrabold"
                        : "border-brand-tan/70 bg-brand-light-cream/60 hover:bg-brand-cream/60"
                    }`}
                  >
                    <span className="text-xs font-bold text-chocolate">
                      {topping.name}
                    </span>
                    <span className="text-[11px] font-bold text-brand-orange">
                      +{formatINR(topping.price)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* STEP 4: EXTRAS */}
          <div className="diary-card p-5 sm:p-6">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-extrabold text-chocolate">
                Step 4 — Extras
              </h2>
              <span className="text-xs font-bold text-chocolate/60">
                Optional ({extraIds.length}/{BUILDER_LIMITS.maxExtras})
              </span>
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {WAFFLE_EXTRAS.map((extra) => {
                const active = extraIds.includes(extra.id);
                return (
                  <button
                    key={extra.id}
                    type="button"
                    onClick={() =>
                      toggleMulti(
                        extra.id,
                        extraIds,
                        setExtraIds,
                        BUILDER_LIMITS.maxExtras,
                        "extras"
                      )
                    }
                    aria-pressed={active}
                    className={`flex items-center justify-between rounded-2xl border p-3.5 text-left transition ${
                      active
                        ? "border-brand-orange bg-brand-cream font-extrabold"
                        : "border-brand-tan/70 bg-brand-light-cream/60 hover:bg-brand-cream/60"
                    }`}
                  >
                    <span className="flex items-center gap-2 text-xs font-bold text-chocolate">
                      {active && (
                        <Check className="h-3.5 w-3.5 text-brand-orange" />
                      )}
                      {extra.name}
                    </span>
                    <span className="text-[11px] font-bold text-brand-orange">
                      +{formatINR(extra.price)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Live Preview & Price Summary */}
        <div className="lg:col-span-5">
          <div className="sticky top-24 diary-card p-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-2xl text-chocolate">
                Live Preview
              </h2>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1 text-xs font-bold text-chocolate/60 hover:text-brand-orange"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset
              </button>
            </div>

            {/* Layered CSS/SVG Waffle Preview */}
            <motion.div
              key={`${baseId}-${sauceIds.join()}-${toppingIds.join()}`}
              initial={{ scale: 0.96, opacity: 0.85 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.25 }}
              className="relative mt-4 flex aspect-[4/3] items-center justify-center overflow-hidden rounded-3xl border border-brand-tan/80 bg-brand-cream/80 bg-waffle-grid"
            >
              <svg viewBox="0 0 320 220" className="h-44 w-auto drop-shadow-md">
                {/* Base triangle waffle */}
                <path
                  d="M65,175 L160,35 L255,175 Z"
                  fill={selectedBase.color}
                  stroke="#552014"
                  strokeWidth="10"
                  strokeLinejoin="round"
                />
                {/* Grid lines */}
                <path
                  d="M105,120 L215,120 M85,150 L235,150 M135,75 L135,175 M185,75 L185,175"
                  stroke="#3D160D"
                  strokeOpacity="0.28"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
                {/* Sauce drizzles */}
                {selectedSauces.map((sauce, idx) => (
                  <path
                    key={sauce.id}
                    d={
                      idx === 0
                        ? "M115,105 Q138,65 160,35 Q184,68 205,105 Q188,125 174,104 Q160,132 146,104 Q132,124 115,105 Z"
                        : "M96,135 Q128,118 160,136 Q192,118 224,135"
                    }
                    fill={idx === 0 ? sauce.color : "none"}
                    stroke={idx === 1 ? sauce.color : "none"}
                    strokeWidth={idx === 1 ? "9" : undefined}
                    strokeLinecap="round"
                  />
                ))}
                {/* Topping dots */}
                {selectedToppings.map((top, i) => {
                  const positions = [
                    [130, 145],
                    [165, 130],
                    [190, 152],
                    [150, 160],
                  ];
                  const [cx, cy] = positions[i % positions.length];
                  return (
                    <g key={top.id}>
                      <circle cx={cx} cy={cy} r="9" fill={top.color} />
                      <circle cx={cx + 22} cy={cy - 10} r="6" fill={top.color} />
                    </g>
                  );
                })}
                {/* Ice cream scoop if selected */}
                {extraIds.includes("extra-ice-cream") && (
                  <circle
                    cx="160"
                    cy="38"
                    r="20"
                    fill="#FFF4E6"
                    stroke="#E7B583"
                    strokeWidth="4"
                  />
                )}
              </svg>
            </motion.div>

            {/* Itemised breakdown */}
            <div className="mt-5 space-y-2 border-b border-brand-tan/60 pb-4 text-sm">
              <div className="flex justify-between font-bold text-chocolate">
                <span>{selectedBase.name}</span>
                <span>{formatINR(selectedBase.price)}</span>
              </div>
              {[...selectedSauces, ...selectedToppings, ...selectedExtras].map(
                (item) => (
                  <div
                    key={item.id}
                    className="flex justify-between text-xs text-chocolate-soft"
                  >
                    <span>+ {item.name}</span>
                    <span>{formatINR(item.price)}</span>
                  </div>
                )
              )}
            </div>

            <div className="mt-4 flex items-center justify-between">
              <span className="text-sm font-bold text-chocolate-soft">
                Total ({quantity})
              </span>
              <span className="text-2xl font-extrabold text-chocolate">
                {formatINR(total)}
              </span>
            </div>

            <div className="mt-5 flex items-center gap-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-brand-tan bg-white px-2.5 py-1.5">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="flex h-7 w-7 items-center justify-center rounded-full hover:bg-brand-cream"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="w-5 text-center text-sm font-extrabold">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="flex h-7 w-7 items-center justify-center rounded-full hover:bg-brand-cream"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAddCustom}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-brand-orange px-5 py-3 text-sm font-extrabold text-white shadow-soft transition hover:bg-brand-orange-dark"
              >
                <ShoppingBag className="h-4 w-4" />
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
