"use client";

import React, { createContext, useContext, useState, useCallback } from "react";

interface ModalContent {
  title: string;
  message: string;
  badge?: string;
}

interface ToastItem {
  id: number;
  message: string;
  type?: "success" | "info";
}

interface UIContextValue {
  comingSoonModal: ModalContent | null;
  openComingSoon: (content?: Partial<ModalContent>) => void;
  closeComingSoon: () => void;
  isSearchOpen: boolean;
  openSearch: () => void;
  closeSearch: () => void;
  toasts: ToastItem[];
  showToast: (message: string, type?: "success" | "info") => void;
  dismissToast: (id: number) => void;
}

const UIContext = createContext<UIContextValue | undefined>(undefined);

let toastSeq = 1;

export function UIProvider({ children }: { children: React.ReactNode }) {
  const [comingSoonModal, setComingSoonModal] = useState<ModalContent | null>(
    null
  );
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const openComingSoon = useCallback((content?: Partial<ModalContent>) => {
    setComingSoonModal({
      badge: content?.badge ?? "Coming Soon",
      title: content?.title ?? "Something sweet is on its way!",
      message:
        content?.message ??
        "This feature is not available yet. Stay tuned for updates.",
    });
  }, []);

  const closeComingSoon = useCallback(() => {
    setComingSoonModal(null);
  }, []);

  const openSearch = useCallback(() => setIsSearchOpen(true), []);
  const closeSearch = useCallback(() => setIsSearchOpen(false), []);

  const dismissToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(
    (message: string, type: "success" | "info" = "success") => {
      const id = toastSeq++;
      setToasts((prev) => [...prev.slice(-2), { id, message, type }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 2800);
    },
    []
  );

  return (
    <UIContext.Provider
      value={{
        comingSoonModal,
        openComingSoon,
        closeComingSoon,
        isSearchOpen,
        openSearch,
        closeSearch,
        toasts,
        showToast,
        dismissToast,
      }}
    >
      {children}
    </UIContext.Provider>
  );
}

export function useUI(): UIContextValue {
  const ctx = useContext(UIContext);
  if (!ctx) {
    throw new Error("useUI must be used within a UIProvider");
  }
  return ctx;
}
