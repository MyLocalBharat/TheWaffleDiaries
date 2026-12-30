"use client";

import React from "react";
import {
  Award,
  Bell,
  CalendarHeart,
  MapPin,
  Shirt,
  Smartphone,
  Store,
} from "lucide-react";
import { useUI } from "@/context/UIContext";
import { SectionHeading } from "@/components/common/SectionHeading";

const UPCOMING_FEATURES = [
  {
    title: "Waffle Club Rewards",
    desc: "Earn sweet points on every order and unlock special treats as a returning member.",
    icon: Award,
  },
  {
    title: "Mobile App",
    desc: "One-tap reordering, saved custom waffles and instant order updates on iOS & Android.",
    icon: Smartphone,
  },
  {
    title: "Waffle Subscriptions",
    desc: "Scheduled weekend dessert boxes curated around your favourite flavours.",
    icon: CalendarHeart,
  },
  {
    title: "Franchise Opportunities",
    desc: "Partner with The Waffle Diaries as we thoughtfully expand to new neighbourhoods.",
    icon: Store,
  },
  {
    title: "Merchandise",
    desc: "Warm aprons, mugs, tote bags and diary stationery inspired by our brand.",
    icon: Shirt,
  },
  {
    title: "New Outlets",
    desc: "Additional cloud kitchens and dessert stops across Mumbai and other Indian cities.",
    icon: MapPin,
  },
];

export default function ComingSoonPage() {
  const { openComingSoon } = useUI();

  const handleNotify = (title: string) => {
    openComingSoon({
      title: "Something sweet is on its way!",
      message: `"${title}" is not available yet. Stay tuned for updates. (Demo preview — no personal data is collected or saved.)`,
    });
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <SectionHeading
        eyebrow="Future Chapters"
        title="Coming Soon"
        subtitle="We're starting with freshly crafted waffles in Mumbai. Here's a peek at what we hope to build next."
        align="center"
      />

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {UPCOMING_FEATURES.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.title} className="diary-card flex flex-col p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-cream text-brand-orange">
                <Icon className="h-6 w-6" />
              </div>
              <h2 className="mt-4 font-display text-2xl text-chocolate">
                {item.title}
              </h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-chocolate-soft">
                {item.desc}
              </p>
              <button
                type="button"
                onClick={() => handleNotify(item.title)}
                className="mt-5 inline-flex items-center justify-center gap-2 rounded-full border border-brand-orange bg-brand-light-cream px-5 py-2.5 text-sm font-extrabold text-brand-orange transition hover:bg-brand-orange hover:text-white"
              >
                <Bell className="h-4 w-4" />
                Notify Me
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}
