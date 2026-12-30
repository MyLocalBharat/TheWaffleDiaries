"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, MapPin, MessageCircle, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useStore } from "@/context/StoreContext";
import { useUI } from "@/context/UIContext";
import { buildWhatsAppUrl, formatINR } from "@/lib/format";
import { SectionHeading } from "@/components/common/SectionHeading";

const COUPON_STORAGE_KEY = "waffle_diaries_coupon_v1";

export default function CheckoutPage() {
  const { items, isHydrated, subtotal } = useCart();
  const { settings, computePricing } = useStore();
  const { showToast } = useUI();

  const [appliedCode, setAppliedCode] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [area, setArea] = useState("");
  const [landmark, setLandmark] = useState("");
  const [instructions, setInstructions] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(COUPON_STORAGE_KEY);
      if (saved) setAppliedCode(saved);
    } catch {
      // ignore
    }
  }, []);

  const pricing = computePricing(subtotal, appliedCode);

  const orderMessage = useMemo(() => {
    const lines = [
      `Hello ${settings.brandName}!`,
      "",
      "I would like to place an order.",
      "",
      "ORDER DETAILS",
      "",
    ];

    items.forEach((item, idx) => {
      const addOnTotal = item.selectedAddOns.reduce((s, a) => s + a.price, 0);
      lines.push(`${idx + 1}. ${item.name}`);
      lines.push(`Quantity: ${item.quantity}`);
      lines.push(`Price: ${formatINR(item.unitPrice + addOnTotal)} each`);
      if (item.selectedAddOns.length > 0) {
        lines.push(
          `Customisations: ${item.selectedAddOns.map((a) => a.name).join(", ")}`
        );
      }
      lines.push("");
    });

    lines.push("CUSTOMER DETAILS:");
    lines.push(`Name: ${name || "-"}`);
    lines.push(`Phone: ${phone || "-"}`);
    lines.push(`Address: ${address || "-"}`);
    lines.push(`Area/Locality: ${area || "-"}`);
    lines.push("City: Mumbai (Mumbai Delivery Only)");
    if (landmark.trim()) lines.push(`Landmark: ${landmark.trim()}`);
    if (instructions.trim()) lines.push(`Instructions: ${instructions.trim()}`);
    lines.push("");
    lines.push(`Subtotal: ${formatINR(subtotal)}`);
    if (pricing.discount > 0 && pricing.appliedCoupon) {
      lines.push(
        `Coupon (${pricing.appliedCoupon.code}): -${formatINR(pricing.discount)}`
      );
    }
    lines.push(
      `Delivery: ${
        pricing.shipping === 0 ? "FREE" : formatINR(pricing.shipping)
      }`
    );
    lines.push(`Total: ${formatINR(pricing.total)}`);
    lines.push("");
    lines.push("Please confirm availability and delivery details.");
    return lines.join("\n");
  }, [
    items,
    name,
    phone,
    address,
    area,
    landmark,
    instructions,
    subtotal,
    pricing,
    settings.brandName,
  ]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!name.trim()) nextErrors.name = "Please enter your name.";
    if (!/^[0-9+\-\s]{10,15}$/.test(phone.trim()))
      nextErrors.phone = "Please enter a valid mobile number.";
    if (!address.trim())
      nextErrors.address = "Please enter your delivery address.";
    if (!area.trim()) nextErrors.area = "Please enter your area or locality.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      showToast("Please fix the highlighted fields.", "info");
      return;
    }

    const url = buildWhatsAppUrl(settings.whatsappNumber, orderMessage);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  if (!isHydrated) {
    return (
      <section className="mx-auto max-w-4xl px-4 py-16 text-center text-sm font-bold text-chocolate-soft">
        Loading checkout...
      </section>
    );
  }

  if (items.length === 0) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-20 text-center">
        <ShoppingBag className="mx-auto h-12 w-12 text-brand-orange" />
        <h1 className="mt-4 font-display text-3xl text-chocolate">
          No items to checkout yet.
        </h1>
        <Link
          href="/menu"
          className="mt-6 inline-block rounded-full bg-brand-orange px-6 py-3 text-sm font-extrabold text-white"
        >
          Explore Menu
        </Link>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <Link
        href="/cart"
        className="inline-flex items-center gap-1.5 rounded-full border border-brand-tan bg-white px-4 py-2 text-xs font-extrabold text-chocolate hover:bg-brand-cream"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Cart
      </Link>

      <div className="mt-6">
        <SectionHeading
          eyebrow="WhatsApp Ordering"
          title="Checkout"
          subtitle="Send your order straight to WhatsApp (+91 73852 37358) with shipping & coupon discounts included."
        />
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        <form
          onSubmit={handleSubmit}
          noValidate
          className="diary-card space-y-4 p-6 lg:col-span-7"
        >
          <div className="flex items-start gap-2.5 rounded-2xl border border-brand-orange/30 bg-brand-cream/70 px-4 py-3 text-xs font-bold text-chocolate">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange" />
            <span>
              Delivery is currently available in <strong>Mumbai only</strong>.
              Please enter a Mumbai delivery address and locality below.
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="cust-name"
                className="mb-1.5 block text-xs font-extrabold uppercase tracking-wider text-chocolate"
              >
                Full Name *
              </label>
              <input
                id="cust-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="w-full rounded-2xl border border-brand-tan bg-brand-light-cream px-4 py-2.5 text-sm text-chocolate focus:border-brand-orange focus:outline-none"
              />
              {errors.name && (
                <p className="mt-1 text-xs font-bold text-red-700">
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="cust-phone"
                className="mb-1.5 block text-xs font-extrabold uppercase tracking-wider text-chocolate"
              >
                Mobile Number *
              </label>
              <input
                id="cust-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="10-digit mobile number"
                className="w-full rounded-2xl border border-brand-tan bg-brand-light-cream px-4 py-2.5 text-sm text-chocolate focus:border-brand-orange focus:outline-none"
              />
              {errors.phone && (
                <p className="mt-1 text-xs font-bold text-red-700">
                  {errors.phone}
                </p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="cust-address"
              className="mb-1.5 block text-xs font-extrabold uppercase tracking-wider text-chocolate"
            >
              Delivery Address *
            </label>
            <textarea
              id="cust-address"
              rows={2}
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Flat/House No., Building name, Street"
              className="w-full rounded-2xl border border-brand-tan bg-brand-light-cream px-4 py-2.5 text-sm text-chocolate focus:border-brand-orange focus:outline-none"
            />
            {errors.address && (
              <p className="mt-1 text-xs font-bold text-red-700">
                {errors.address}
              </p>
            )}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="cust-area"
                className="mb-1.5 block text-xs font-extrabold uppercase tracking-wider text-chocolate"
              >
                Area / Locality *
              </label>
              <input
                id="cust-area"
                value={area}
                onChange={(e) => setArea(e.target.value)}
                placeholder="e.g. Bandra West, Andheri..."
                className="w-full rounded-2xl border border-brand-tan bg-brand-light-cream px-4 py-2.5 text-sm text-chocolate focus:border-brand-orange focus:outline-none"
              />
              {errors.area && (
                <p className="mt-1 text-xs font-bold text-red-700">
                  {errors.area}
                </p>
              )}
            </div>
            <div>
              <label
                htmlFor="cust-landmark"
                className="mb-1.5 block text-xs font-extrabold uppercase tracking-wider text-chocolate"
              >
                Landmark (optional)
              </label>
              <input
                id="cust-landmark"
                value={landmark}
                onChange={(e) => setLandmark(e.target.value)}
                placeholder="Nearby landmark"
                className="w-full rounded-2xl border border-brand-tan bg-brand-light-cream px-4 py-2.5 text-sm text-chocolate focus:border-brand-orange focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="cust-instructions"
              className="mb-1.5 block text-xs font-extrabold uppercase tracking-wider text-chocolate"
            >
              Order Instructions (optional)
            </label>
            <textarea
              id="cust-instructions"
              rows={2}
              value={instructions}
              onChange={(e) => setInstructions(e.target.value)}
              placeholder="Cutlery preferences, less drizzle, etc."
              className="w-full rounded-2xl border border-brand-tan bg-brand-light-cream px-4 py-2.5 text-sm text-chocolate focus:border-brand-orange focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-orange px-6 py-3.5 text-sm font-extrabold text-white shadow-soft transition hover:bg-brand-orange-dark sm:text-base"
          >
            <MessageCircle className="h-5 w-5" />
            Order on WhatsApp
          </button>
        </form>

        {/* Summary & Preview */}
        <div className="space-y-4 lg:col-span-5">
          <div className="diary-card p-6">
            <h2 className="font-display text-2xl text-chocolate">
              Order Summary
            </h2>
            <ul className="mt-4 space-y-2 border-b border-brand-tan/60 pb-4 text-sm">
              {items.map((item) => {
                const addOnSum = item.selectedAddOns.reduce(
                  (s, a) => s + a.price,
                  0
                );
                return (
                  <li key={item.cartItemId} className="flex justify-between gap-2">
                    <span className="text-chocolate-soft">
                      {item.quantity} × {item.name}
                    </span>
                    <span className="font-bold text-chocolate">
                      {formatINR((item.unitPrice + addOnSum) * item.quantity)}
                    </span>
                  </li>
                );
              })}
            </ul>
            <div className="mt-3 space-y-1.5 text-sm">
              <div className="flex justify-between text-chocolate-soft">
                <span>Subtotal</span>
                <span className="font-bold text-chocolate">
                  {formatINR(subtotal)}
                </span>
              </div>
              {pricing.discount > 0 && pricing.appliedCoupon && (
                <div className="flex justify-between text-emerald-700">
                  <span>Coupon ({pricing.appliedCoupon.code})</span>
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
            <div className="mt-4 flex justify-between border-t border-brand-tan/60 pt-3 text-lg font-extrabold text-chocolate">
              <span>Total</span>
              <span>{formatINR(pricing.total)}</span>
            </div>
          </div>

          <div className="diary-card p-5">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-brand-orange">
              WhatsApp Message Preview
            </h3>
            <pre className="mt-2 max-h-56 overflow-y-auto whitespace-pre-wrap rounded-2xl bg-brand-light-cream p-3 font-sans text-xs leading-relaxed text-chocolate-soft">
              {orderMessage}
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
