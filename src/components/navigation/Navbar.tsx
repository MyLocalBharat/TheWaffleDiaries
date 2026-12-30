"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Search, ShoppingBag, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useUI } from "@/context/UIContext";
import { cn } from "@/lib/format";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/build-your-waffle", label: "Build Your Waffle" },
  { href: "/explore", label: "Explore" },
  { href: "/about", label: "Our Story" },
];

export function Navbar() {
  const pathname = usePathname();
  const { totalItems, isHydrated } = useCart();
  const { openSearch } = useUI();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 w-full transition-all duration-300",
          scrolled
            ? "border-b border-brand-tan/70 bg-brand-light-cream/95 shadow-soft backdrop-blur-md"
            : "border-b border-brand-tan/40 bg-brand-light-cream/90 backdrop-blur-sm"
        )}
      >
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Official Brand Logo */}
          <Link
            href="/"
            className="flex shrink-0 items-center focus-visible:rounded-lg"
            aria-label="The Waffle Diaries — Home"
          >
            <img
              src="/images/logo/logo-horizontal.png"
              alt="Waffle Diaries official logo"
              className="h-10 w-auto object-contain sm:h-12"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "relative rounded-full px-4 py-2 text-sm font-bold transition",
                    isActive
                      ? "bg-brand-cream text-chocolate"
                      : "text-chocolate/80 hover:bg-brand-cream/60 hover:text-chocolate"
                  )}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-1 left-1/2 h-1 w-5 -translate-x-1/2 rounded-full bg-brand-orange" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            <button
              type="button"
              onClick={openSearch}
              aria-label="Search menu"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-brand-tan/60 bg-white/70 text-chocolate transition hover:border-brand-orange hover:bg-brand-cream"
            >
              <Search className="h-[18px] w-[18px]" />
            </button>

            <Link
              href="/cart"
              aria-label={`Shopping cart with ${isHydrated ? totalItems : 0} items`}
              className="relative flex h-10 w-10 items-center justify-center rounded-full border border-brand-tan/60 bg-white/70 text-chocolate transition hover:border-brand-orange hover:bg-brand-cream"
            >
              <ShoppingBag className="h-[18px] w-[18px]" />
              {isHydrated && totalItems > 0 && (
                <motion.span
                  key={totalItems}
                  initial={{ scale: 0.6 }}
                  animate={{ scale: 1 }}
                  className="absolute -right-1 -top-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-brand-orange px-1 text-[11px] font-extrabold text-white shadow-sm"
                >
                  {totalItems}
                </motion.span>
              )}
            </Link>

            <Link
              href="/menu"
              className="hidden rounded-full bg-brand-orange px-5 py-2.5 text-sm font-extrabold text-white shadow-soft transition hover:bg-brand-orange-dark active:scale-[0.98] sm:inline-flex"
            >
              Order Now
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-brand-tan/60 bg-white/70 text-chocolate transition hover:bg-brand-cream lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div
            className="fixed inset-0 z-50 lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="absolute inset-0 bg-chocolate-deep/50 backdrop-blur-[2px]"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              className="absolute inset-y-0 right-0 flex w-[84%] max-w-xs flex-col border-l border-brand-tan bg-brand-light-cream shadow-card-hover"
            >
              <div className="flex items-center justify-between border-b border-brand-tan/60 px-5 py-4">
                <img
                  src="/images/logo/logo-horizontal.png"
                  alt="Waffle Diaries logo"
                  className="h-9 w-auto object-contain"
                />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="flex h-9 w-9 items-center justify-center rounded-full text-chocolate transition hover:bg-brand-cream"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav className="flex-1 space-y-1.5 overflow-y-auto p-4">
                {NAV_LINKS.map((link) => {
                  const isActive =
                    link.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(link.href);
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={cn(
                        "flex items-center justify-between rounded-2xl px-4 py-3 text-base font-bold transition",
                        isActive
                          ? "bg-brand-cream text-chocolate"
                          : "text-chocolate/85 hover:bg-brand-cream/60"
                      )}
                    >
                      <span>{link.label}</span>
                      {isActive && (
                        <span className="h-2 w-2 rounded-full bg-brand-orange" />
                      )}
                    </Link>
                  );
                })}
                <div className="my-4 border-t border-brand-tan/60" />
                <Link
                  href="/coming-soon"
                  className="block rounded-2xl px-4 py-2.5 text-sm font-semibold text-chocolate-soft hover:bg-brand-cream/60"
                >
                  Coming Soon
                </Link>
                <Link
                  href="/contact"
                  className="block rounded-2xl px-4 py-2.5 text-sm font-semibold text-chocolate-soft hover:bg-brand-cream/60"
                >
                  Contact
                </Link>
                <Link
                  href="/faq"
                  className="block rounded-2xl px-4 py-2.5 text-sm font-semibold text-chocolate-soft hover:bg-brand-cream/60"
                >
                  FAQ
                </Link>
              </nav>

              <div className="border-t border-brand-tan/60 p-4">
                <Link
                  href="/menu"
                  className="flex w-full items-center justify-center rounded-full bg-brand-orange px-5 py-3 text-sm font-extrabold text-white shadow-soft transition hover:bg-brand-orange-dark"
                >
                  Order Now
                </Link>
                <p className="mt-3 text-center font-hand text-lg text-chocolate-soft">
                  A Little Happiness in Every Bite.
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
