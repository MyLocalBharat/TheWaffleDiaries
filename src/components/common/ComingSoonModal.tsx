"use client";

import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Sparkles } from "lucide-react";
import { useUI } from "@/context/UIContext";

export function ComingSoonModal() {
  const { comingSoonModal, closeComingSoon } = useUI();

  useEffect(() => {
    if (!comingSoonModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeComingSoon();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [comingSoonModal, closeComingSoon]);

  return (
    <AnimatePresence>
      {comingSoonModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="coming-soon-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeComingSoon}
            className="absolute inset-0 bg-chocolate-deep/55 backdrop-blur-[2px]"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="relative z-10 w-full max-w-md overflow-hidden rounded-3xl border border-brand-tan bg-brand-light-cream p-6 text-center shadow-card-hover sm:p-8"
          >
            <button
              type="button"
              onClick={closeComingSoon}
              aria-label="Close dialog"
              className="absolute right-4 top-4 rounded-full p-2 text-chocolate/70 transition hover:bg-brand-cream hover:text-chocolate"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-cream text-brand-orange">
              <Sparkles className="h-7 w-7" />
            </div>

            <span className="diary-stamp mb-3 inline-block rounded-full bg-brand-cream/70 px-3 py-1 text-xs font-bold uppercase tracking-widest text-chocolate">
              {comingSoonModal.badge || "Coming Soon"}
            </span>

            <h3
              id="coming-soon-title"
              className="font-display text-2xl text-chocolate sm:text-3xl"
            >
              {comingSoonModal.title}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-chocolate-soft sm:text-base">
              {comingSoonModal.message}
            </p>

            <div className="mt-6 flex justify-center">
              <button
                type="button"
                onClick={closeComingSoon}
                className="rounded-full bg-brand-orange px-7 py-2.5 text-sm font-bold text-white shadow-soft transition hover:bg-brand-orange-dark active:scale-[0.98]"
              >
                Got it!
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
