"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useStore } from "@/context/StoreContext";

export function PromoBanners() {
  const { banners, isHydrated } = useStore();

  const activeBanners = banners.filter((b) => b.isActive);
  if (!isHydrated || activeBanners.length === 0) return null;

  return (
    <section className="bg-brand-light-cream py-8 sm:py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className={`grid gap-4 ${
            activeBanners.length >= 2 ? "md:grid-cols-2" : "grid-cols-1"
          }`}
        >
          {activeBanners.map((banner) => (
            <div
              key={banner.id}
              className="flex flex-col justify-between gap-4 rounded-3xl p-6 shadow-soft sm:flex-row sm:items-center sm:p-7"
              style={{
                backgroundColor: banner.bgColor,
                color: banner.textColor,
              }}
            >
              <div>
                {banner.badge && (
                  <span className="inline-block rounded-full bg-white/20 px-3 py-0.5 text-[10px] font-extrabold uppercase tracking-wider">
                    {banner.badge}
                  </span>
                )}
                <h2 className="mt-2 font-display text-2xl sm:text-3xl">
                  {banner.title}
                </h2>
                <p className="mt-1 text-xs opacity-90 sm:text-sm">
                  {banner.subtitle}
                </p>
              </div>
              <Link
                href={banner.ctaHref || "/menu"}
                className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full bg-brand-light-cream px-5 py-2.5 text-xs font-extrabold text-chocolate transition hover:bg-brand-yellow sm:text-sm"
              >
                {banner.ctaLabel || "Explore"}
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
