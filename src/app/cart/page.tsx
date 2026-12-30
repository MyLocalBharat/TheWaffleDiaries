"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Minus,
  Plus,
  ShoppingBag,
  Tag,
  Trash2,
  Truck,
  X,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useStore } from "@/context/StoreContext";
import { useUI } from "@/context/UIContext";
import { formatINR } from "@/lib/format";
import { SectionHeading } from "@/components/common/SectionHeading";

const COUPON_STORAGE_KEY = "waffle_diaries_coupon_v1";

export default function CartPage() {
  const { items, isHydrated, subtotal, updateQuantity, removeItem, clearCart } =
    useCart();
  const { coupons, settings, computePricing } = useStore();
  const { showToast } = useUI();

  const [couponInput, setCouponInput] = useState("");
  const [appliedCode, setAppliedCode] = useState<string | null>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(COUPON_STORAGE_KEY);
      if (saved) setAppliedCode(saved);
    } catch {
      // ignore
    }
  }, []);

  const pricing = computePricing(subtotal, appliedCode);
  const activeCoupons = coupons.filter((c) => c.isActive);

  const handleApplyCoupon = (code?: string) => {
    const candidate = (code ?? couponInput).trim().toUpperCase();
    if (!candidate) return;
    const test = computePricing(subtotal, candidate);
    if (test.couponError) {
      showToast(test.couponError, "info");
      return;
    }
    setAppliedCode(candidate);
    setCouponInput("");
    try {
      window.localStorage.setItem(COUPON_STORAGE_KEY, candidate);
    } catch {
      // ignore
    }
    showToast(`Coupon ${candidate} applied!`);
  };

  const handleRemoveCoupon = () => {
    setAppliedCode(null);
    try {
      window.localStorage.removeItem(COUPON_STORAGE_KEY);
    } catch {
      // ignore
    }
    showToast("Coupon removed", "info");
  };

  if (!isHydrated) {
    return (
      <section className="mx-auto max-w-5xl px-4 py-16 text-center text-sm font-bold text-chocolate-soft">
        Loading your cart...
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <SectionHeading
          eyebrow="Your Order"
          title="Shopping Cart"
          subtitle="Apply a coupon and check your delivery fee before WhatsApp checkout."
        />
        {items.length > 0 && (
          <button
            type="button"
            onClick={clearCart}
            className="inline-flex items-center gap-1.5 rounded-full border border-brand-tan bg-white px-4 py-2 text-xs font-bold text-chocolate/75 transition hover:border-red-300 hover:text-red-700"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Clear Cart
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="diary-card mt-10 flex flex-col items-center p-12 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-cream text-brand-orange">
            <ShoppingBag className="h-8 w-8" />
          </div>
          <h2 className="mt-4 font-display text-3xl text-chocolate">
            Your cart is feeling light.
          </h2>
          <p className="mt-2 max-w-md text-sm text-chocolate-soft">
            Add a classic waffle, loaded favourite, or design your very own
            custom creation.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/menu"
              className="rounded-full bg-brand-orange px-6 py-3 text-sm font-extrabold text-white shadow-soft transition hover:bg-brand-orange-dark"
            >
              Explore Menu
            </Link>
            <Link
              href="/build-your-waffle"
              className="rounded-full border border-brand-tan bg-white px-6 py-3 text-sm font-extrabold text-chocolate transition hover:bg-brand-cream"
            >
              Build Your Waffle
            </Link>
          </div>
        </div>
      ) : (
        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          {/* Items + Free Shipping Progress */}
          <div className="space-y-4 lg:col-span-8">
            {settings.shippingEnabled && (
              <div className="rounded-2xl border border-brand-tan/70 bg-brand-cream/70 p-4">
                <div className="flex items-center gap-2 text-sm font-bold text-chocolate">
                  <Truck className="h-4 w-4 text-brand-orange" />
                  {pricing.amountToFreeShipping > 0 ? (
                    <span>
                      Add{" "}
                      <strong className="text-brand-orange">
                        {formatINR(pricing.amountToFreeShipping)}
                      </strong>{" "}
                      more for FREE delivery!
                    </span>
                  ) : (
                    <span className="text-emerald-800">
                      Yay! You&apos;ve unlocked FREE delivery!
                    </span>
                  )}
                </div>
                <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/80">
                  <div
                    className="h-full rounded-full bg-brand-orange transition-all duration-500"
                    style={{
                      width: `${Math.min(
                        100,
                        ((subtotal - pricing.discount) /
                          Math.max(1, settings.freeShippingThreshold)) *
                          100
                      )}%`,
                    }}
                  />
                </div>
              </div>
            )}

            {items.map((item) => {
              const addOnTotal = item.selectedAddOns.reduce(
                (s, a) => s + a.price,
                0
              );
              const itemLineTotal = (item.unitPrice + addOnTotal) * item.quantity;

              return (
                <article
                  key={item.cartItemId}
                  className="diary-card flex flex-col gap-4 p-4 sm:flex-row sm:items-center"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-24 w-full shrink-0 rounded-2xl border border-brand-tan/50 object-cover sm:w-28"
                  />

                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-base font-extrabold text-chocolate sm:text-lg">
                          {item.name}
                        </h3>
                        <p className="text-xs font-semibold text-chocolate/60">
                          {formatINR(item.unitPrice)} each
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(item.cartItemId)}
                        aria-label={`Remove ${item.name}`}
                        className="rounded-full p-1.5 text-chocolate/50 transition hover:bg-red-50 hover:text-red-700"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    {item.selectedAddOns.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {item.selectedAddOns.map((addOn) => (
                          <span
                            key={addOn.id}
                            className="rounded-full bg-brand-cream px-2.5 py-0.5 text-[11px] font-bold text-chocolate"
                          >
                            + {addOn.name} ({formatINR(addOn.price)})
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center gap-2 rounded-full border border-brand-tan bg-brand-light-cream px-2 py-1">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.cartItemId, item.quantity - 1)
                          }
                          aria-label="Decrease quantity"
                          className="flex h-7 w-7 items-center justify-center rounded-full hover:bg-brand-cream"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-6 text-center text-sm font-extrabold text-chocolate">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.cartItemId, item.quantity + 1)
                          }
                          aria-label="Increase quantity"
                          className="flex h-7 w-7 items-center justify-center rounded-full hover:bg-brand-cream"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <span className="text-base font-extrabold text-chocolate sm:text-lg">
                        {formatINR(itemLineTotal)}
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Summary + Coupon Box */}
          <div className="space-y-4 lg:col-span-4">
            <div className="diary-card p-5">
              <h2 className="flex items-center gap-2 text-sm font-extrabold uppercase tracking-wider text-chocolate">
                <Tag className="h-4 w-4 text-brand-orange" />
                Apply Coupon
              </h2>

              {pricing.appliedCoupon ? (
                <div className="mt-3 flex items-center justify-between rounded-2xl border border-emerald-600/30 bg-emerald-50 px-3.5 py-2.5">
                  <div>
                    <p className="text-xs font-extrabold text-emerald-900">
                      {pricing.appliedCoupon.code} applied!
                    </p>
                    <p className="text-[11px] text-emerald-800">
                      {pricing.appliedCoupon.description}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleRemoveCoupon}
                    aria-label="Remove coupon"
                    className="rounded-full p-1 text-emerald-800 hover:bg-emerald-100"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleApplyCoupon();
                  }}
                  className="mt-3 flex gap-2"
                >
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder="Enter code"
                    aria-label="Coupon code"
                    className="flex-1 rounded-full border border-brand-tan bg-brand-light-cream px-4 py-2 text-xs font-bold uppercase text-chocolate placeholder:normal-case focus:border-brand-orange focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="rounded-full bg-chocolate px-4 py-2 text-xs font-extrabold text-brand-light-cream transition hover:bg-chocolate-deep"
                  >
                    Apply
                  </button>
                </form>
              )}

              {activeCoupons.length > 0 && (
                <div className="mt-3 space-y-1.5">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-chocolate/55">
                    Available Offers
                  </p>
                  {activeCoupons.map((cpn) => (
                    <button
                      key={cpn.id}
                      type="button"
                      onClick={() => handleApplyCoupon(cpn.code)}
                      className="flex w-full items-center justify-between rounded-xl border border-dashed border-brand-tan bg-brand-light-cream/60 px-3 py-2 text-left transition hover:border-brand-orange"
                    >
                      <div>
                        <span className="text-xs font-extrabold text-brand-orange">
                          {cpn.code}
                        </span>
                        <p className="text-[11px] text-chocolate-soft">
                          {cpn.description}
                        </p>
                      </div>
                      <span className="text-[10px] font-extrabold uppercase text-chocolate">
                        Apply
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="sticky top-24 diary-card p-6">
              <h2 className="font-display text-2xl text-chocolate">
                Order Summary
              </h2>
              <div className="mt-4 space-y-2.5 border-b border-brand-tan/60 pb-4 text-sm">
                <div className="flex justify-between text-chocolate-soft">
                  <span>Subtotal</span>
                  <span className="font-bold text-chocolate">
                    {formatINR(subtotal)}
                  </span>
                </div>
                {pricing.discount > 0 && (
                  <div className="flex justify-between text-emerald-700">
                    <span>Discount ({pricing.appliedCoupon?.code})</span>
                    <span className="font-bold">
                      -{formatINR(pricing.discount)}
                    </span>
                  </div>
                )}
                <div className="flex justify-between text-chocolate-soft">
                  <span>Delivery</span>
                  <span
                    className={`font-bold ${
                      pricing.shipping === 0
                        ? "text-emerald-700"
                        : "text-chocolate"
                    }`}
                  >
                    {pricing.shipping === 0
                      ? "FREE"
                      : formatINR(pricing.shipping)}
                  </span>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-base font-extrabold text-chocolate">
                  Total
                </span>
                <span className="text-2xl font-extrabold text-chocolate">
                  {formatINR(pricing.total)}
                </span>
              </div>

              <Link
                href="/checkout"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-orange px-6 py-3.5 text-sm font-extrabold text-white shadow-soft transition hover:bg-brand-orange-dark"
              >
                Proceed to Checkout
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/menu"
                className="mt-3 block text-center text-xs font-bold text-chocolate/70 hover:text-brand-orange"
              >
                Continue browsing menu
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
