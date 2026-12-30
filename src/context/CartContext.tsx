"use client";

import React, { createContext, useContext, useEffect, useState, useCallback, useMemo } from "react";
import type { CartItem } from "@/types";
import { SITE_CONFIG } from "@/data/links";

const CART_STORAGE_KEY = "the-waffle-diaries-cart-v1";

interface CartContextValue {
  items: CartItem[];
  isHydrated: boolean;
  totalItems: number;
  subtotal: number;
  deliveryCharge: number;
  total: number;
  addItem: (item: Omit<CartItem, "cartItemId">) => void;
  removeItem: (cartItemId: string) => void;
  updateQuantity: (cartItemId: string, quantity: number) => void;
  updateItemAddOns: (
    cartItemId: string,
    selectedAddOns: CartItem["selectedAddOns"],
    newUnitPrice: number
  ) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

function generateCartItemId(item: Omit<CartItem, "cartItemId">): string {
  const addOnKey = [...item.selectedAddOns]
    .map((a) => a.id)
    .sort()
    .join(",");
  return `${item.productId}::${addOnKey}::${item.isCustom ? "custom" : "std"}`;
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);

  // Hydrate from localStorage safely on client mount
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(CART_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setItems(parsed);
        }
      }
    } catch {
      // Ignore storage read errors
    } finally {
      setIsHydrated(true);
    }
  }, []);

  // Persist to localStorage whenever items change post-hydration
  useEffect(() => {
    if (!isHydrated) return;
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors
    }
  }, [items, isHydrated]);

  const addItem = useCallback((item: Omit<CartItem, "cartItemId">) => {
    const cartItemId = generateCartItemId(item);
    setItems((prev) => {
      const existing = prev.find((i) => i.cartItemId === cartItemId);
      if (existing) {
        return prev.map((i) =>
          i.cartItemId === cartItemId
            ? { ...i, quantity: i.quantity + item.quantity }
            : i
        );
      }
      return [...prev, { ...item, cartItemId }];
    });
  }, []);

  const removeItem = useCallback((cartItemId: string) => {
    setItems((prev) => prev.filter((i) => i.cartItemId !== cartItemId));
  }, []);

  const updateQuantity = useCallback((cartItemId: string, quantity: number) => {
    if (quantity <= 0) {
      setItems((prev) => prev.filter((i) => i.cartItemId !== cartItemId));
      return;
    }
    setItems((prev) =>
      prev.map((i) =>
        i.cartItemId === cartItemId ? { ...i, quantity } : i
      )
    );
  }, []);

  const updateItemAddOns = useCallback(
    (
      cartItemId: string,
      selectedAddOns: CartItem["selectedAddOns"],
      newUnitPrice: number
    ) => {
      setItems((prev) =>
        prev.map((i) =>
          i.cartItemId === cartItemId
            ? { ...i, selectedAddOns, unitPrice: newUnitPrice }
            : i
        )
      );
    },
    []
  );

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const totalItems = useMemo(
    () => items.reduce((sum, i) => sum + i.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0),
    [items]
  );

  const deliveryCharge =
    SITE_CONFIG.deliveryChargeEnabled && items.length > 0
      ? SITE_CONFIG.deliveryChargeAmount
      : 0;

  const total = subtotal + deliveryCharge;

  const value = useMemo(
    () => ({
      items,
      isHydrated,
      totalItems,
      subtotal,
      deliveryCharge,
      total,
      addItem,
      removeItem,
      updateQuantity,
      updateItemAddOns,
      clearCart,
    }),
    [
      items,
      isHydrated,
      totalItems,
      subtotal,
      deliveryCharge,
      total,
      addItem,
      removeItem,
      updateQuantity,
      updateItemAddOns,
      clearCart,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return ctx;
}
