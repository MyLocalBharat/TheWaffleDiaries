import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ChefHat,
  Clock,
  Heart,
  MapPin,
  ShoppingBag,
  Smile,
  Sparkles,
} from "lucide-react";
import { getFeaturedProducts } from "@/data/products";
import { CATEGORIES } from "@/data/categories";
import { SITE_CONFIG } from "@/data/links";
import { ProductCard } from "@/components/common/ProductCard";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ChocolateDrip } from "@/components/common/ChocolateDrip";
import { PromoBanners } from "@/components/home/PromoBanners";

const HERO_HIGHLIGHTS = [
  { icon: MapPin, label: "Delivery in Mumbai Only" },
  { icon: Clock, label: "Freshly Made to Order" },
  { icon: Sparkles, label: "Custom Toppings" },
] as const;

const HOW_IT_WORKS_STEPS = [
  {
    step: "01",
    title: "Pick Your Favourite",
    desc: "Browse classic, loaded, and fruity waffles or grab a shareable box.",
    icon: ShoppingBag,
  },
  {
    step: "02",
    title: "Make It Yours",
    desc: "Add extra drizzle, biscuit crunch, or craft your own waffle from scratch.",
    icon: ChefHat,
  },
  {
    step: "03",
    title: "Delivered in Mumbai",
    desc: "Order on WhatsApp and enjoy warm, crispy waffles anywhere in Mumbai.",
    icon: Smile,
  },
] as const;

export default function HomePage() {
  const bestsellers = getFeaturedProducts().slice(0, 6);

  return (
    <div className="overflow-x-clip">
      {/* HERO — Calm, uncluttered, Mumbai-first */}
      <section className="bg-waffle-grid bg-brand-light-cream">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 pb-14 pt-8 sm:px-6 sm:pt-12 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:pb-20 lg:pt-14">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-orange/30 bg-brand-cream px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-[0.12em] text-chocolate shadow-sm">
              <MapPin className="h-3.5 w-3.5 text-brand-orange" />
              <span>{SITE_CONFIG.city} Cloud Kitchen · Mumbai Delivery Only</span>
            </div>

            <h1 className="mt-5 font-display text-4xl leading-[1.12] text-chocolate sm:text-5xl lg:text-6xl">
              Fresh, crispy waffles for{" "}
              <span className="text-brand-orange">Mumbai.</span>
            </h1>

            <p className="mt-4 max-w-md text-base leading-relaxed text-chocolate-soft sm:text-lg">
              Golden pockets layered with rich chocolate, crunch, and creamy
              toppings — baked fresh to make your day a little sweeter.
            </p>

            <p className="mt-2 font-hand text-2xl text-chocolate/80">
              {SITE_CONFIG.tagline}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/menu"
                className="inline-flex items-center gap-2 rounded-full bg-brand-orange px-7 py-3.5 text-sm font-extrabold text-white shadow-soft transition hover:bg-brand-orange-dark active:scale-[0.98] sm:text-base"
              >
                Order Now
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/build-your-waffle"
                className="inline-flex items-center gap-2 rounded-full border border-brand-tan bg-white px-6 py-3.5 text-sm font-extrabold text-chocolate transition hover:bg-brand-cream sm:text-base"
              >
                Build Your Waffle
              </Link>
            </div>

            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-xs font-bold text-chocolate-soft">
              {HERO_HIGHLIGHTS.map(({ icon: Icon, label }) => (
                <span key={label} className="inline-flex items-center gap-1.5">
                  <Icon className="h-3.5 w-3.5 text-brand-orange" />
                  {label}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-[2rem] border-4 border-brand-cream bg-brand-cream shadow-card">
              <img
                src="https://images.unsplash.com/photo-1613483515012-8879be29b578?auto=format&fit=crop&w=1200&q=85"
                alt="Freshly made golden Belgian waffle drizzled with rich chocolate for delivery in Mumbai"
                loading="eager"
                fetchPriority="high"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <ChocolateDrip topColor="#552014" bottomColor="#FDE2C5" />

      {/* DYNAMIC OFFERS & BANNERS (editable via /admin) */}
      <PromoBanners />

      {/* BESTSELLERS */}
      <section className="bg-brand-cream py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Most Loved"
              title="Popular Waffles"
              subtitle="Handpicked favourites ready to order across Mumbai."
              align="left"
            />
            <Link
              href="/menu"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-extrabold text-chocolate transition hover:text-brand-orange"
            >
              View Full Menu
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-3">
            {bestsellers.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                showBestsellerLabel
              />
            ))}
          </div>
        </div>
      </section>

      {/* BROWSE BY CRAVING — Compact & clean */}
      <section className="bg-brand-light-cream py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Menu"
            title="Browse by Craving"
            align="center"
          />

          <div className="mt-8 grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-3">
            {CATEGORIES.map((category) => (
              <Link
                key={category.id}
                href={`/menu?category=${category.id}`}
                className="group overflow-hidden rounded-2xl border border-brand-tan/55 bg-white shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-card"
              >
                <div className="aspect-[16/10] overflow-hidden bg-brand-cream">
                  <img
                    src={category.image}
                    alt={category.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex items-center justify-between gap-2 px-4 py-3.5">
                  <h3 className="text-sm font-extrabold text-chocolate group-hover:text-brand-orange sm:text-base">
                    {category.name}
                  </h3>
                  <ArrowRight className="h-4 w-4 shrink-0 text-brand-orange transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CUSTOM WAFFLE BUILDER + MUMBAI DELIVERY */}
      <section className="bg-brand-cream py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-[2rem] border-4 border-brand-light-cream shadow-card">
              <img
                src="https://images.unsplash.com/photo-1558584724-0e4d32ca55a4?auto=format&fit=crop&w=1000&q=80"
                alt="Customisable waffle topped with fresh berries and sweet sauce"
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="Customise It"
              title="Your Waffle. Your Rules."
              subtitle="Pick your base, layer your favourite chocolate or sauce, and finish it with crunch or berries."
              align="left"
            />
            <div className="mt-5 inline-flex items-center gap-2 rounded-2xl border border-brand-tan/70 bg-white/85 px-4 py-2.5 text-xs font-bold text-chocolate shadow-sm">
              <MapPin className="h-4 w-4 shrink-0 text-brand-orange" />
              <span>{SITE_CONFIG.deliveryNote}</span>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/build-your-waffle"
                className="inline-flex items-center gap-2 rounded-full bg-brand-orange px-7 py-3.5 text-sm font-extrabold text-white shadow-soft transition hover:bg-brand-orange-dark sm:text-base"
              >
                Build My Waffle
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-full border border-chocolate/20 bg-white px-6 py-3.5 text-sm font-extrabold text-chocolate transition hover:bg-brand-light-cream sm:text-base"
              >
                <Heart className="h-4 w-4 text-brand-orange" />
                Our Story
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SIMPLE 3-STEP ORDERING */}
      <section className="bg-brand-light-cream py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Easy Ordering"
            title="How It Works"
            subtitle="Three simple steps from craving to warm waffle box."
            align="center"
          />

          <div className="mt-9 grid gap-5 md:grid-cols-3">
            {HOW_IT_WORKS_STEPS.map(({ step, title, desc, icon: Icon }) => (
              <div key={step} className="diary-card p-6">
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-cream text-chocolate">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-hand text-3xl text-brand-orange">
                    {step}
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-extrabold text-chocolate">
                  {title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-chocolate-soft">
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
