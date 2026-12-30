"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  LayoutDashboard,
  Lock,
  LogOut,
  Megaphone,
  Package,
  Plus,
  RotateCcw,
  Settings,
  Tag,
  Trash2,
  ExternalLink,
} from "lucide-react";
import {
  useStore,
  type BannerItem,
  type CouponItem,
} from "@/context/StoreContext";
import { useUI } from "@/context/UIContext";
import { CATEGORIES } from "@/data/categories";
import { formatINR } from "@/lib/format";
import type { Product, ProductCategory } from "@/types";

const SESSION_KEY = "waffle_diaries_admin_auth";

type TabId = "overview" | "products" | "banners" | "coupons" | "settings";

export default function AdminPage() {
  const {
    products,
    banners,
    coupons,
    settings,
    isHydrated,
    addProduct,
    updateProduct,
    deleteProduct,
    addBanner,
    updateBanner,
    deleteBanner,
    addCoupon,
    updateCoupon,
    deleteCoupon,
    updateSettings,
    resetStore,
  } = useStore();
  const { showToast } = useUI();

  const [isAuthed, setIsAuthed] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [activeTab, setActiveTab] = useState<TabId>("overview");

  // New Product form
  const [pName, setPName] = useState("");
  const [pCategory, setPCategory] = useState<ProductCategory>("classics");
  const [pPrice, setPPrice] = useState("149");
  const [pImage, setPImage] = useState(
    "https://images.unsplash.com/photo-1613483515012-8879be29b578?auto=format&fit=crop&w=900&q=80"
  );
  const [pDesc, setPDesc] = useState("");

  // New Banner form
  const [bBadge, setBBadge] = useState("Special Offer");
  const [bTitle, setBTitle] = useState("");
  const [bSubtitle, setBSubtitle] = useState("");
  const [bCta, setBCta] = useState("Order Now");
  const [bColor, setBColor] = useState("#552014");

  // New Coupon form
  const [cCode, setCCode] = useState("");
  const [cType, setCType] = useState<"percent" | "flat" | "free-shipping">(
    "percent"
  );
  const [cValue, setCValue] = useState("10");
  const [cMin, setCMin] = useState("199");
  const [cMax, setCMax] = useState("100");
  const [cDesc, setCDesc] = useState("");

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(SESSION_KEY) === "1") {
        setIsAuthed(true);
      }
    } catch {
      // ignore
    }
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username.trim() === "admin" && password === "waffle123") {
      setIsAuthed(true);
      setLoginError("");
      try {
        window.sessionStorage.setItem(SESSION_KEY, "1");
      } catch {
        // ignore
      }
      showToast("Welcome to the Admin Panel!");
    } else {
      setLoginError("Invalid credentials. Demo login: admin / waffle123");
    }
  };

  const handleLogout = () => {
    setIsAuthed(false);
    try {
      window.sessionStorage.removeItem(SESSION_KEY);
    } catch {
      // ignore
    }
  };

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pName.trim() || !pPrice) return;
    const slug = pName
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
    const item: Product = {
      id: `prod-${Date.now()}`,
      slug: `${slug}-${Math.floor(Math.random() * 900 + 100)}`,
      name: pName.trim(),
      category: pCategory,
      description: pDesc.trim() || "Freshly prepared golden waffle.",
      price: Math.max(0, Number(pPrice) || 0),
      isSamplePrice: true,
      image: pImage.trim() || "https://images.unsplash.com/photo-1613483515012-8879be29b578?auto=format&fit=crop&w=900&q=80",
      imageAlt: `${pName.trim()} from The Waffle Diaries`,
      isVegetarian: true,
      isEggFree: null,
      allergens: "Ingredient and allergen information to be confirmed.",
      ingredients: "Ingredient and allergen information to be confirmed.",
      isAvailable: true,
      isFeatured: false,
      isNew: true,
      preparationNote: "Prepared fresh to order.",
      addOns: ["extra-sauce", "extra-ice-cream"],
      tags: [pCategory, "admin-added"],
    };
    addProduct(item);
    setPName("");
    setPDesc("");
    showToast(`Added "${item.name}" to the menu!`);
  };

  const handleAddBanner = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bTitle.trim()) return;
    const banner: BannerItem = {
      id: `banner-${Date.now()}`,
      badge: bBadge.trim(),
      title: bTitle.trim(),
      subtitle: bSubtitle.trim(),
      ctaLabel: bCta.trim() || "Order Now",
      ctaHref: "/menu",
      bgColor: bColor,
      textColor: "#FFF4E6",
      isActive: true,
    };
    addBanner(banner);
    setBTitle("");
    setBSubtitle("");
    showToast("Banner added & live on Homepage!");
  };

  const handleAddCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cCode.trim()) return;
    const coupon: CouponItem = {
      id: `cpn-${Date.now()}`,
      code: cCode.trim().toUpperCase(),
      type: cType,
      value: cType === "free-shipping" ? 0 : Math.max(0, Number(cValue) || 0),
      minOrder: Math.max(0, Number(cMin) || 0),
      maxDiscount: cType === "percent" ? Number(cMax) || undefined : undefined,
      description:
        cDesc.trim() ||
        (cType === "percent"
          ? `${cValue}% off orders ₹${cMin}+`
          : cType === "flat"
          ? `Flat ₹${cValue} off orders ₹${cMin}+`
          : `Free delivery on orders ₹${cMin}+`),
      isActive: true,
    };
    addCoupon(coupon);
    setCCode("");
    setCDesc("");
    showToast(`Coupon ${coupon.code} created!`);
  };

  if (!isHydrated) {
    return (
      <section className="mx-auto max-w-4xl px-4 py-16 text-center text-sm font-bold text-chocolate-soft">
        Loading admin panel...
      </section>
    );
  }

  if (!isAuthed) {
    return (
      <section className="mx-auto flex min-h-[70vh] max-w-md items-center px-4 py-16">
        <div className="diary-card w-full p-7 sm:p-8">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-cream text-brand-orange">
            <Lock className="h-6 w-6" />
          </div>
          <h1 className="mt-4 font-display text-3xl text-chocolate">
            Admin Login
          </h1>
          <p className="mt-1 text-xs text-chocolate-soft">
            Frontend-only preview stored in your browser&apos;s LocalStorage.
            Changes sync live to your storefront!
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="admin-user"
                className="mb-1 block text-xs font-extrabold uppercase tracking-wider text-chocolate"
              >
                Username
              </label>
              <input
                id="admin-user"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="admin"
                className="w-full rounded-2xl border border-brand-tan bg-brand-light-cream px-4 py-2.5 text-sm text-chocolate focus:border-brand-orange focus:outline-none"
              />
            </div>
            <div>
              <label
                htmlFor="admin-pass"
                className="mb-1 block text-xs font-extrabold uppercase tracking-wider text-chocolate"
              >
                Password
              </label>
              <input
                id="admin-pass"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-2xl border border-brand-tan bg-brand-light-cream px-4 py-2.5 text-sm text-chocolate focus:border-brand-orange focus:outline-none"
              />
            </div>
            {loginError && (
              <p className="text-xs font-bold text-red-700">{loginError}</p>
            )}
            <button
              type="submit"
              className="w-full rounded-full bg-brand-orange py-3 text-sm font-extrabold text-white shadow-soft transition hover:bg-brand-orange-dark"
            >
              Sign In
            </button>
          </form>

          <div className="mt-5 rounded-2xl border border-dashed border-brand-tan bg-brand-cream/50 p-3 text-xs text-chocolate">
            <strong>Demo Credentials:</strong> username <code>admin</code> ·
            password <code>waffle123</code>
          </div>
        </div>
      </section>
    );
  }

  const tabs: { id: TabId; label: string; icon: React.ElementType }[] = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "products", label: "Products", icon: Package },
    { id: "banners", label: "Banners", icon: Megaphone },
    { id: "coupons", label: "Coupons", icon: Tag },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-wider text-brand-orange">
            Store Dashboard · Frontend Preview
          </p>
          <h1 className="font-display text-3xl text-chocolate sm:text-4xl">
            The Waffle Diaries Admin
          </h1>
        </div>
        <div className="flex items-center gap-2.5">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full border border-brand-tan bg-white px-4 py-2 text-xs font-bold text-chocolate hover:bg-brand-cream"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            View Store
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 rounded-full bg-chocolate px-4 py-2 text-xs font-bold text-brand-light-cream hover:bg-chocolate-deep"
          >
            <LogOut className="h-3.5 w-3.5" />
            Logout
          </button>
        </div>
      </div>

      {/* Tab Bar */}
      <div className="no-scrollbar mt-6 flex gap-2 overflow-x-auto pb-1">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-xs font-extrabold transition sm:text-sm ${
                active
                  ? "bg-brand-orange text-white shadow-sm"
                  : "border border-brand-tan/70 bg-white text-chocolate hover:bg-brand-cream"
              }`}
            >
              <Icon className="h-4 w-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Content */}
      <div className="mt-6">
        {activeTab === "overview" && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
              <div className="diary-card p-5">
                <p className="text-xs font-bold text-chocolate-soft">Products</p>
                <p className="mt-1 text-3xl font-extrabold text-chocolate">
                  {products.length}
                </p>
              </div>
              <div className="diary-card p-5">
                <p className="text-xs font-bold text-chocolate-soft">
                  Active Banners
                </p>
                <p className="mt-1 text-3xl font-extrabold text-chocolate">
                  {banners.filter((b) => b.isActive).length}
                </p>
              </div>
              <div className="diary-card p-5">
                <p className="text-xs font-bold text-chocolate-soft">
                  Active Coupons
                </p>
                <p className="mt-1 text-3xl font-extrabold text-chocolate">
                  {coupons.filter((c) => c.isActive).length}
                </p>
              </div>
              <div className="diary-card p-5">
                <p className="text-xs font-bold text-chocolate-soft">
                  Shipping Fee
                </p>
                <p className="mt-1 text-3xl font-extrabold text-brand-orange">
                  {settings.shippingEnabled
                    ? formatINR(settings.shippingFee)
                    : "OFF"}
                </p>
                <p className="mt-0.5 text-[11px] text-chocolate/60">
                  Free above {formatINR(settings.freeShippingThreshold)}
                </p>
              </div>
            </div>

            <div className="diary-card flex flex-col items-start justify-between gap-4 p-6 sm:flex-row sm:items-center">
              <div>
                <h2 className="font-display text-2xl text-chocolate">
                  Frontend-Only Storage
                </h2>
                <p className="mt-1 text-sm text-chocolate-soft">
                  All products, banners, coupons, and WhatsApp settings are saved
                  in your browser&apos;s LocalStorage. Ready to connect to a real
                  backend/database later.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  resetStore();
                  showToast("Store reset to defaults", "info");
                }}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-red-200 bg-red-50 px-4 py-2 text-xs font-bold text-red-700 hover:bg-red-100"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset Defaults
              </button>
            </div>
          </div>
        )}

        {activeTab === "products" && (
          <div className="grid gap-6 lg:grid-cols-12">
            <form
              onSubmit={handleAddProduct}
              className="diary-card space-y-3 p-5 lg:col-span-4"
            >
              <h2 className="flex items-center gap-2 font-display text-2xl text-chocolate">
                <Plus className="h-5 w-5 text-brand-orange" />
                Add Product
              </h2>
              <input
                required
                value={pName}
                onChange={(e) => setPName(e.target.value)}
                placeholder="Product name"
                className="w-full rounded-xl border border-brand-tan bg-brand-light-cream px-3 py-2 text-sm"
              />
              <div className="grid grid-cols-2 gap-2">
                <select
                  value={pCategory}
                  onChange={(e) =>
                    setPCategory(e.target.value as ProductCategory)
                  }
                  className="rounded-xl border border-brand-tan bg-brand-light-cream px-3 py-2 text-sm"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.shortName}
                    </option>
                  ))}
                </select>
                <input
                  required
                  type="number"
                  min={0}
                  value={pPrice}
                  onChange={(e) => setPPrice(e.target.value)}
                  placeholder="Price (INR)"
                  className="rounded-xl border border-brand-tan bg-brand-light-cream px-3 py-2 text-sm"
                />
              </div>
              <input
                value={pImage}
                onChange={(e) => setPImage(e.target.value)}
                placeholder="Image URL"
                className="w-full rounded-xl border border-brand-tan bg-brand-light-cream px-3 py-2 text-xs"
              />
              <textarea
                rows={2}
                value={pDesc}
                onChange={(e) => setPDesc(e.target.value)}
                placeholder="Short description"
                className="w-full rounded-xl border border-brand-tan bg-brand-light-cream px-3 py-2 text-sm"
              />
              <button
                type="submit"
                className="w-full rounded-full bg-brand-orange py-2.5 text-sm font-extrabold text-white hover:bg-brand-orange-dark"
              >
                Add to Menu
              </button>
            </form>

            <div className="diary-card overflow-hidden p-5 lg:col-span-8">
              <h2 className="font-display text-2xl text-chocolate">
                All Products ({products.length})
              </h2>
              <div className="mt-4 space-y-2.5 max-h-[540px] overflow-y-auto pr-1">
                {products.map((prod) => (
                  <div
                    key={prod.id}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-brand-tan/50 bg-brand-light-cream/50 p-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={prod.image}
                        alt={prod.name}
                        className="h-12 w-12 rounded-xl object-cover shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="truncate text-sm font-extrabold text-chocolate">
                          {prod.name}
                        </p>
                        <p className="text-[11px] font-bold uppercase text-brand-orange">
                          {prod.category}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        aria-label={`Price for ${prod.name}`}
                        value={prod.price}
                        onChange={(e) =>
                          updateProduct(prod.id, {
                            price: Math.max(0, Number(e.target.value) || 0),
                          })
                        }
                        className="w-20 rounded-xl border border-brand-tan bg-white px-2.5 py-1 text-xs font-bold text-chocolate"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          updateProduct(prod.id, {
                            isAvailable: !prod.isAvailable,
                          })
                        }
                        className={`rounded-full px-3 py-1 text-[11px] font-bold ${
                          prod.isAvailable
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-gray-200 text-gray-700"
                        }`}
                      >
                        {prod.isAvailable ? "In Stock" : "Hidden"}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          deleteProduct(prod.id);
                          showToast(`Removed ${prod.name}`, "info");
                        }}
                        aria-label={`Delete ${prod.name}`}
                        className="rounded-full p-1.5 text-chocolate/50 hover:bg-red-50 hover:text-red-700"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === "banners" && (
          <div className="space-y-6">
            <div className="diary-card p-5">
              <h2 className="font-display text-2xl text-chocolate">
                Top Announcement Bar
              </h2>
              <div className="mt-3 flex flex-col gap-3 sm:flex-row">
                <input
                  value={settings.announcementText}
                  onChange={(e) =>
                    updateSettings({ announcementText: e.target.value })
                  }
                  className="flex-1 rounded-xl border border-brand-tan bg-brand-light-cream px-4 py-2.5 text-sm"
                />
                <button
                  type="button"
                  onClick={() =>
                    updateSettings({
                      announcementEnabled: !settings.announcementEnabled,
                    })
                  }
                  className={`rounded-full px-5 py-2.5 text-xs font-extrabold ${
                    settings.announcementEnabled
                      ? "bg-emerald-700 text-white"
                      : "bg-brand-cream text-chocolate"
                  }`}
                >
                  {settings.announcementEnabled ? "Enabled" : "Disabled"}
                </button>
              </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-12">
              <form
                onSubmit={handleAddBanner}
                className="diary-card space-y-3 p-5 lg:col-span-4"
              >
                <h2 className="font-display text-2xl text-chocolate">
                  Add Promo Banner
                </h2>
                <input
                  value={bBadge}
                  onChange={(e) => setBBadge(e.target.value)}
                  placeholder="Badge (e.g. Weekend Offer)"
                  className="w-full rounded-xl border border-brand-tan bg-brand-light-cream px-3 py-2 text-sm"
                />
                <input
                  required
                  value={bTitle}
                  onChange={(e) => setBTitle(e.target.value)}
                  placeholder="Headline"
                  className="w-full rounded-xl border border-brand-tan bg-brand-light-cream px-3 py-2 text-sm"
                />
                <input
                  value={bSubtitle}
                  onChange={(e) => setBSubtitle(e.target.value)}
                  placeholder="Subtitle"
                  className="w-full rounded-xl border border-brand-tan bg-brand-light-cream px-3 py-2 text-sm"
                />
                <div className="grid grid-cols-2 gap-2">
                  <input
                    value={bCta}
                    onChange={(e) => setBCta(e.target.value)}
                    placeholder="Button text"
                    className="rounded-xl border border-brand-tan bg-brand-light-cream px-3 py-2 text-sm"
                  />
                  <select
                    value={bColor}
                    onChange={(e) => setBColor(e.target.value)}
                    className="rounded-xl border border-brand-tan bg-brand-light-cream px-3 py-2 text-sm"
                  >
                    <option value="#552014">Chocolate</option>
                    <option value="#DD7D20">Brand Orange</option>
                    <option value="#3D160D">Deep Cocoa</option>
                  </select>
                </div>
                <button
                  type="submit"
                  className="w-full rounded-full bg-brand-orange py-2.5 text-sm font-extrabold text-white hover:bg-brand-orange-dark"
                >
                  Create Banner
                </button>
              </form>

              <div className="space-y-3 lg:col-span-8">
                {banners.map((b) => (
                  <div
                    key={b.id}
                    className="diary-card flex flex-wrap items-center justify-between gap-4 p-4"
                  >
                    <div>
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-brand-orange">
                        {b.badge}
                      </span>
                      <h3 className="text-base font-extrabold text-chocolate">
                        {b.title}
                      </h3>
                      <p className="text-xs text-chocolate-soft">{b.subtitle}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          updateBanner(b.id, { isActive: !b.isActive })
                        }
                        className={`rounded-full px-3 py-1 text-xs font-bold ${
                          b.isActive
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-gray-200 text-gray-700"
                        }`}
                      >
                        {b.isActive ? "Active" : "Paused"}
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteBanner(b.id)}
                        aria-label={`Delete banner ${b.title}`}
                        className="rounded-full p-1.5 text-chocolate/50 hover:bg-red-50 hover:text-red-700"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === "coupons" && (
          <div className="grid gap-6 lg:grid-cols-12">
            <form
              onSubmit={handleAddCoupon}
              className="diary-card space-y-3 p-5 lg:col-span-4"
            >
              <h2 className="font-display text-2xl text-chocolate">
                Add Coupon
              </h2>
              <input
                required
                value={cCode}
                onChange={(e) => setCCode(e.target.value.toUpperCase())}
                placeholder="CODE (e.g. FESTIVE20)"
                className="w-full rounded-xl border border-brand-tan bg-brand-light-cream px-3 py-2 text-sm font-bold uppercase"
              />
              <select
                value={cType}
                onChange={(e) =>
                  setCType(
                    e.target.value as "percent" | "flat" | "free-shipping"
                  )
                }
                className="w-full rounded-xl border border-brand-tan bg-brand-light-cream px-3 py-2 text-sm"
              >
                <option value="percent">Percentage Off (%)</option>
                <option value="flat">Flat Amount Off (₹)</option>
                <option value="free-shipping">Free Delivery</option>
              </select>
              <div className="grid grid-cols-2 gap-2">
                {cType !== "free-shipping" && (
                  <input
                    type="number"
                    min={1}
                    value={cValue}
                    onChange={(e) => setCValue(e.target.value)}
                    placeholder={cType === "percent" ? "% value" : "₹ value"}
                    className="rounded-xl border border-brand-tan bg-brand-light-cream px-3 py-2 text-sm"
                  />
                )}
                <input
                  type="number"
                  min={0}
                  value={cMin}
                  onChange={(e) => setCMin(e.target.value)}
                  placeholder="Min order ₹"
                  className="rounded-xl border border-brand-tan bg-brand-light-cream px-3 py-2 text-sm"
                />
              </div>
              {cType === "percent" && (
                <input
                  type="number"
                  min={0}
                  value={cMax}
                  onChange={(e) => setCMax(e.target.value)}
                  placeholder="Max discount ₹"
                  className="w-full rounded-xl border border-brand-tan bg-brand-light-cream px-3 py-2 text-sm"
                />
              )}
              <input
                value={cDesc}
                onChange={(e) => setCDesc(e.target.value)}
                placeholder="Description (optional)"
                className="w-full rounded-xl border border-brand-tan bg-brand-light-cream px-3 py-2 text-sm"
              />
              <button
                type="submit"
                className="w-full rounded-full bg-brand-orange py-2.5 text-sm font-extrabold text-white hover:bg-brand-orange-dark"
              >
                Create Coupon
              </button>
            </form>

            <div className="space-y-3 lg:col-span-8">
              {coupons.map((c) => (
                <div
                  key={c.id}
                  className="diary-card flex flex-wrap items-center justify-between gap-4 p-4"
                >
                  <div>
                    <span className="rounded-full bg-brand-cream px-3 py-0.5 text-xs font-extrabold text-brand-orange">
                      {c.code}
                    </span>
                    <p className="mt-1.5 text-sm font-bold text-chocolate">
                      {c.description}
                    </p>
                    <p className="text-xs text-chocolate-soft">
                      Min order: {formatINR(c.minOrder)}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        updateCoupon(c.id, { isActive: !c.isActive })
                      }
                      className={`rounded-full px-3 py-1 text-xs font-bold ${
                        c.isActive
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-gray-200 text-gray-700"
                      }`}
                    >
                      {c.isActive ? "Active" : "Inactive"}
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteCoupon(c.id)}
                      aria-label={`Delete coupon ${c.code}`}
                      className="rounded-full p-1.5 text-chocolate/50 hover:bg-red-50 hover:text-red-700"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "settings" && (
          <div className="diary-card max-w-2xl space-y-5 p-6">
            <h2 className="font-display text-2xl text-chocolate">
              Store &amp; Delivery Settings
            </h2>

            <div>
              <label
                htmlFor="set-wa"
                className="mb-1 block text-xs font-extrabold uppercase tracking-wider text-chocolate"
              >
                WhatsApp Number (with country code, e.g. 917385237358)
              </label>
              <input
                id="set-wa"
                value={settings.whatsappNumber}
                onChange={(e) =>
                  updateSettings({
                    whatsappNumber: e.target.value.replace(/[^\d]/g, ""),
                  })
                }
                className="w-full rounded-xl border border-brand-tan bg-brand-light-cream px-4 py-2.5 text-sm font-bold"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="set-ship-fee"
                  className="mb-1 block text-xs font-extrabold uppercase tracking-wider text-chocolate"
                >
                  Standard Shipping Fee (₹)
                </label>
                <input
                  id="set-ship-fee"
                  type="number"
                  min={0}
                  value={settings.shippingFee}
                  onChange={(e) =>
                    updateSettings({
                      shippingFee: Math.max(0, Number(e.target.value) || 0),
                    })
                  }
                  className="w-full rounded-xl border border-brand-tan bg-brand-light-cream px-4 py-2.5 text-sm font-bold"
                />
              </div>

              <div>
                <label
                  htmlFor="set-free-thresh"
                  className="mb-1 block text-xs font-extrabold uppercase tracking-wider text-chocolate"
                >
                  Free Delivery Threshold (₹)
                </label>
                <input
                  id="set-free-thresh"
                  type="number"
                  min={0}
                  value={settings.freeShippingThreshold}
                  onChange={(e) =>
                    updateSettings({
                      freeShippingThreshold: Math.max(
                        0,
                        Number(e.target.value) || 0
                      ),
                    })
                  }
                  className="w-full rounded-xl border border-brand-tan bg-brand-light-cream px-4 py-2.5 text-sm font-bold"
                />
              </div>
            </div>

            <label className="flex items-center gap-3 text-sm font-bold text-chocolate">
              <input
                type="checkbox"
                checked={settings.shippingEnabled}
                onChange={(e) =>
                  updateSettings({ shippingEnabled: e.target.checked })
                }
                className="h-4 w-4 accent-brand-orange"
              />
              Enable delivery charge calculation in Cart &amp; Checkout
            </label>

            <p className="text-xs text-chocolate-soft">
              Changes save automatically in your browser and update the live
              storefront immediately.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
