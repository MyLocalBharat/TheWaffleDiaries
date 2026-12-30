"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import type { Product } from "@/types";
import { PRODUCTS as DEFAULT_PRODUCTS } from "@/data/products";

export interface BannerItem {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  bgColor: string;
  textColor: string;
  isActive: boolean;
}

export interface CouponItem {
  id: string;
  code: string;
  description: string;
  type: "percent" | "flat" | "free-shipping";
  value: number; // % for percent, INR for flat, 0 for free-shipping
  minOrder: number;
  maxDiscount?: number;
  isActive: boolean;
}

export interface StoreSettings {
  brandName: string;
  whatsappNumber: string; // digits only e.g. 917385237358
  shippingEnabled: boolean;
  shippingFee: number;
  freeShippingThreshold: number;
  announcementEnabled: boolean;
  announcementText: string;
}

const STORAGE_KEY = "waffle_diaries_store_v1";

export const DEFAULT_SETTINGS: StoreSettings = {
  brandName: "The Waffle Diaries",
  whatsappNumber: "917385237358",
  shippingEnabled: true,
  shippingFee: 39,
  freeShippingThreshold: 299,
  announcementEnabled: true,
  announcementText:
    "FREE Delivery on orders ₹299+ · Use code SWEET10 for 10% OFF or WAFFLE50 for ₹50 OFF!",
};

export const DEFAULT_BANNERS: BannerItem[] = [
  {
    id: "banner-freedel",
    badge: "Launch Offer",
    title: "Free Delivery on orders ₹299+",
    subtitle: "Order your favourite warm waffles across Mumbai — zero delivery fee above ₹299.",
    ctaLabel: "Order Now",
    ctaHref: "/menu",
    bgColor: "#552014",
    textColor: "#FFF4E6",
    isActive: true,
  },
  {
    id: "banner-sweet10",
    badge: "Coupon Inside",
    title: "Flat 10% OFF with SWEET10",
    subtitle: "Valid on orders above ₹199 (up to ₹100 off). Apply right inside your cart!",
    ctaLabel: "View Menu",
    ctaHref: "/menu",
    bgColor: "#DD7D20",
    textColor: "#FFFFFF",
    isActive: true,
  },
];

export const DEFAULT_COUPONS: CouponItem[] = [
  {
    id: "cpn-sweet10",
    code: "SWEET10",
    description: "10% off orders ₹199+ (max ₹100 off)",
    type: "percent",
    value: 10,
    minOrder: 199,
    maxDiscount: 100,
    isActive: true,
  },
  {
    id: "cpn-waffle50",
    code: "WAFFLE50",
    description: "Flat ₹50 off on orders ₹399+",
    type: "flat",
    value: 50,
    minOrder: 399,
    isActive: true,
  },
  {
    id: "cpn-freeship",
    code: "FREESHIP",
    description: "Free delivery on orders ₹199+",
    type: "free-shipping",
    value: 0,
    minOrder: 199,
    isActive: true,
  },
];

interface PersistedStore {
  products: Product[];
  banners: BannerItem[];
  coupons: CouponItem[];
  settings: StoreSettings;
}

interface StoreContextValue extends PersistedStore {
  isHydrated: boolean;
  // Product mutations
  addProduct: (product: Product) => void;
  updateProduct: (id: string, patch: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  // Banner mutations
  addBanner: (banner: BannerItem) => void;
  updateBanner: (id: string, patch: Partial<BannerItem>) => void;
  deleteBanner: (id: string) => void;
  // Coupon mutations
  addCoupon: (coupon: CouponItem) => void;
  updateCoupon: (id: string, patch: Partial<CouponItem>) => void;
  deleteCoupon: (id: string) => void;
  // Settings
  updateSettings: (patch: Partial<StoreSettings>) => void;
  // Reset
  resetStore: () => void;
  // Coupon helper
  computePricing: (subtotal: number, couponCode?: string | null) => {
    discount: number;
    shipping: number;
    total: number;
    appliedCoupon: CouponItem | null;
    couponError: string | null;
    amountToFreeShipping: number;
  };
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState<Product[]>(DEFAULT_PRODUCTS);
  const [banners, setBanners] = useState<BannerItem[]>(DEFAULT_BANNERS);
  const [coupons, setCoupons] = useState<CouponItem[]>(DEFAULT_COUPONS);
  const [settings, setSettings] = useState<StoreSettings>(DEFAULT_SETTINGS);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<PersistedStore>;
        if (Array.isArray(parsed.products) && parsed.products.length > 0) {
          setProducts(parsed.products);
        }
        if (Array.isArray(parsed.banners)) setBanners(parsed.banners);
        if (Array.isArray(parsed.coupons)) setCoupons(parsed.coupons);
        if (parsed.settings) {
          setSettings({ ...DEFAULT_SETTINGS, ...parsed.settings });
        }
      }
    } catch {
      // Ignore corrupt storage
    } finally {
      setIsHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!isHydrated) return;
    try {
      const payload: PersistedStore = { products, banners, coupons, settings };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore quota issues
    }
  }, [products, banners, coupons, settings, isHydrated]);

  const addProduct = useCallback((product: Product) => {
    setProducts((prev) => [product, ...prev]);
  }, []);

  const updateProduct = useCallback((id: string, patch: Partial<Product>) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...patch } : p))
    );
  }, []);

  const deleteProduct = useCallback((id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  }, []);

  const addBanner = useCallback((banner: BannerItem) => {
    setBanners((prev) => [banner, ...prev]);
  }, []);

  const updateBanner = useCallback((id: string, patch: Partial<BannerItem>) => {
    setBanners((prev) =>
      prev.map((b) => (b.id === id ? { ...b, ...patch } : b))
    );
  }, []);

  const deleteBanner = useCallback((id: string) => {
    setBanners((prev) => prev.filter((b) => b.id !== id));
  }, []);

  const addCoupon = useCallback((coupon: CouponItem) => {
    setCoupons((prev) => [
      { ...coupon, code: coupon.code.trim().toUpperCase() },
      ...prev,
    ]);
  }, []);

  const updateCoupon = useCallback((id: string, patch: Partial<CouponItem>) => {
    setCoupons((prev) =>
      prev.map((c) =>
        c.id === id
          ? {
              ...c,
              ...patch,
              code: patch.code ? patch.code.trim().toUpperCase() : c.code,
            }
          : c
      )
    );
  }, []);

  const deleteCoupon = useCallback((id: string) => {
    setCoupons((prev) => prev.filter((c) => c.id !== id));
  }, []);

  const updateSettings = useCallback((patch: Partial<StoreSettings>) => {
    setSettings((prev) => ({ ...prev, ...patch }));
  }, []);

  const resetStore = useCallback(() => {
    setProducts(DEFAULT_PRODUCTS);
    setBanners(DEFAULT_BANNERS);
    setCoupons(DEFAULT_COUPONS);
    setSettings(DEFAULT_SETTINGS);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  }, []);

  const computePricing = useCallback(
    (subtotal: number, couponCode?: string | null) => {
      let discount = 0;
      let appliedCoupon: CouponItem | null = null;
      let couponError: string | null = null;
      let freeShipByCoupon = false;

      if (couponCode && couponCode.trim()) {
        const normalized = couponCode.trim().toUpperCase();
        const found = coupons.find(
          (c) => c.code.toUpperCase() === normalized && c.isActive
        );
        if (!found) {
          couponError = "Invalid or inactive coupon code.";
        } else if (subtotal < found.minOrder) {
          couponError = `Add ₹${found.minOrder - subtotal} more to use ${found.code}.`;
        } else {
          appliedCoupon = found;
          if (found.type === "percent") {
            const raw = Math.round((subtotal * found.value) / 100);
            discount = found.maxDiscount
              ? Math.min(raw, found.maxDiscount)
              : raw;
          } else if (found.type === "flat") {
            discount = Math.min(found.value, subtotal);
          } else if (found.type === "free-shipping") {
            freeShipByCoupon = true;
          }
        }
      }

      const afterDiscount = Math.max(0, subtotal - discount);
      const qualifiesFreeShip =
        !settings.shippingEnabled ||
        subtotal === 0 ||
        afterDiscount >= settings.freeShippingThreshold ||
        freeShipByCoupon;

      const shipping = qualifiesFreeShip ? 0 : settings.shippingFee;
      const amountToFreeShipping =
        !settings.shippingEnabled || qualifiesFreeShip
          ? 0
          : Math.max(0, settings.freeShippingThreshold - afterDiscount);

      return {
        discount,
        shipping,
        total: afterDiscount + shipping,
        appliedCoupon,
        couponError,
        amountToFreeShipping,
      };
    },
    [coupons, settings]
  );

  return (
    <StoreContext.Provider
      value={{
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
        computePricing,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used within a StoreProvider");
  }
  return ctx;
}
