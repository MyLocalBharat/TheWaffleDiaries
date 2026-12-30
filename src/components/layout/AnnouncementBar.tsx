"use client";

import React from "react";
import { useStore } from "@/context/StoreContext";
import { Sparkles } from "lucide-react";

export function AnnouncementBar() {
  const { settings, isHydrated } = useStore();

  if (!isHydrated || !settings.announcementEnabled || !settings.announcementText.trim()) {
    return null;
  }

  return (
    <div className="bg-chocolate px-4 py-2 text-center text-xs font-bold text-brand-light-cream">
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-2">
        <Sparkles className="h-3.5 w-3.5 shrink-0 text-brand-yellow" />
        <p className="line-clamp-1">{settings.announcementText}</p>
      </div>
    </div>
  );
}
