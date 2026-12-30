import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Compass,
  Flame,
  Heart,
  Layers,
  Leaf,
  MapPin,
  Sparkles,
  Store,
  UtensilsCrossed,
} from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ChocolateDrip } from "@/components/common/ChocolateDrip";
import { SITE_CONFIG } from "@/data/links";
import { DIARY_STORIES } from "@/data/stories";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "Discover the philosophy, chapters and vision behind The Waffle Diaries — A Little Happiness in Every Bite.",
};

const PILLARS = [
  {
    chapter: "01",
    title: "Our Philosophy",
    text: "Great desserts turn ordinary afternoons into memorable pauses. We want every box from The Waffle Diaries to feel warm, thoughtful and joyful.",
    icon: Heart,
    accent: "bg-brand-cream text-brand-orange",
  },
  {
    chapter: "02",
    title: "Why Waffles",
    text: "Golden pockets made to hold melted chocolate, biscuit crunch and creamy toppings — waffles are endlessly customisable and fun to share.",
    icon: Layers,
    accent: "bg-amber-100 text-amber-700",
  },
  {
    chapter: "03",
    title: "Our Approach to Quality",
    text: "We aim for consistent, freshly prepared waffles packed with care so texture and flavour shine when they reach your table.",
    icon: Flame,
    accent: "bg-orange-100 text-orange-700",
  },
  {
    chapter: "04",
    title: "Ingredient Philosophy",
    text: "We focus on familiar, crowd-pleasing flavour pairings. Exact ingredient lists and allergen disclosures will be published once final kitchen recipes are confirmed.",
    icon: Leaf,
    accent: "bg-emerald-50 text-emerald-700",
  },
  {
    chapter: "05",
    title: "What Makes It Special",
    text: "From diary-inspired packaging to a playful custom waffle builder, we want ordering dessert to feel like opening a sweet little chapter.",
    icon: BookOpen,
    accent: "bg-brand-cream text-chocolate",
  },
  {
    chapter: "06",
    title: "Our Vision",
    text: "Starting as a cloud kitchen in Mumbai, Maharashtra, our goal is to earn love one honest bite at a time and grow thoughtfully into a recognised Indian waffle brand.",
    icon: Compass,
    accent: "bg-yellow-100 text-amber-800",
  },
];

const JOURNEY_STEPS = [
  {
    step: "Chapter 01",
    title: "The Spark",
    desc: "A simple belief that everyday moments deserve something warm, crispy, and lovingly topped.",
  },
  {
    step: "Chapter 02",
    title: "The Kitchen",
    desc: "Launching as a dedicated cloud kitchen focused on fresh batter, balanced crunch, and careful delivery packaging.",
  },
  {
    step: "Chapter 03",
    title: "Your Rules",
    desc: "Introducing Build Your Waffle so every dessert lover can craft their own signature chapter.",
  },
  {
    step: "Chapter 04",
    title: "Growing Together",
    desc: "Expanding menus, seasonal boxes, and sweet memories across Mumbai and beyond.",
  },
];

export default function AboutPage() {
  return (
    <div className="overflow-x-clip">
      {/* HERO */}
      <section className="bg-waffle-grid bg-brand-light-cream">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 pb-16 pt-10 sm:px-6 sm:pt-14 lg:grid-cols-12 lg:px-8 lg:pb-24 lg:pt-16">
          <div className="lg:col-span-7">
            <div className="diary-stamp mb-4 inline-flex items-center gap-2 rounded-full bg-brand-cream/80 px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.14em] text-chocolate">
              <span className="font-hand text-base font-semibold normal-case tracking-normal text-brand-orange">
                Our Story
              </span>
              <span className="h-1 w-1 rounded-full bg-brand-orange" />
              <span>Chapter 01</span>
            </div>

            <h1 className="font-display text-4xl leading-[1.12] text-chocolate sm:text-5xl lg:text-6xl">
              Every Bite Has a{" "}
              <span className="text-brand-orange">Story.</span>
            </h1>

            <p className="mt-3 font-hand text-2xl text-chocolate/80 sm:text-3xl">
              {SITE_CONFIG.tagline}
            </p>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-chocolate-soft sm:text-lg">
              {SITE_CONFIG.businessModel} preparing to launch in{" "}
              {SITE_CONFIG.market}. Built around happiness, thoughtful flavour
              combinations, and everyday affordability paired with a premium
              experience.
            </p>

            {/* Quick Info Chips */}
            <div className="mt-6 flex flex-wrap gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-tan/70 bg-white/90 px-3.5 py-1.5 text-xs font-bold text-chocolate shadow-sm">
                <Store className="h-3.5 w-3.5 text-brand-orange" />
                Cloud Kitchen
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-tan/70 bg-white/90 px-3.5 py-1.5 text-xs font-bold text-chocolate shadow-sm">
                <MapPin className="h-3.5 w-3.5 text-brand-orange" />
                {SITE_CONFIG.market}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-tan/70 bg-white/90 px-3.5 py-1.5 text-xs font-bold text-chocolate shadow-sm">
                <Sparkles className="h-3.5 w-3.5 text-brand-orange" />
                Freshly Made to Order
              </span>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/menu"
                className="inline-flex items-center gap-2 rounded-full bg-brand-orange px-7 py-3 text-sm font-extrabold text-white shadow-soft transition hover:bg-brand-orange-dark active:scale-[0.98] sm:text-base"
              >
                <UtensilsCrossed className="h-4 w-4" />
                Explore Menu
              </Link>
              <Link
                href="/build-your-waffle"
                className="inline-flex items-center gap-2 rounded-full border border-brand-tan bg-white px-6 py-3 text-sm font-extrabold text-chocolate transition hover:bg-brand-cream sm:text-base"
              >
                Build Your Waffle
              </Link>
            </div>
          </div>

          {/* Layered Polaroid / Diary Cover Visual */}
          <div className="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
            <div className="relative rounded-[2rem] border-4 border-brand-cream bg-white p-3 shadow-card">
              <div className="overflow-hidden rounded-[1.5rem] bg-brand-cream">
                <img
                  src="https://images.unsplash.com/photo-1558584724-0e4d32ca55a4?auto=format&fit=crop&w=1000&q=80"
                  alt="Freshly made golden waffle topped with berries and cream"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              <div className="flex items-center justify-between px-2 pb-1 pt-3">
                <p className="font-hand text-xl text-chocolate">
                  Warm pockets, happy hearts.
                </p>
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-brand-orange">
                  Est. Diary
                </span>
              </div>
            </div>

            {/* Floating Logo Stamp */}
            <div className="mt-4 flex justify-center sm:absolute sm:-bottom-7 sm:-left-6 sm:mt-0">
              <div className="diary-card flex items-center gap-3 px-4 py-3 shadow-card">
                <img
                  src="/images/logo/logo-stacked.png"
                  alt="Waffle Diaries stacked logo"
                  className="h-14 w-auto object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <ChocolateDrip topColor="#552014" bottomColor="#FDE2C5" />

      {/* BRAND QUOTE / NOTE */}
      <section className="bg-brand-cream py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <div className="diary-card relative overflow-hidden px-6 py-10 sm:px-12 sm:py-12">
            <Sparkles className="mx-auto h-6 w-6 text-brand-orange" />
            <p className="mt-4 font-display text-2xl leading-snug text-chocolate sm:text-3xl md:text-4xl">
              &ldquo;Happiness doesn&apos;t need a big occasion — just a warm,
              crispy waffle, thoughtful toppings, and a moment worth
              sharing.&rdquo;
            </p>
            <p className="mt-4 font-hand text-2xl text-brand-orange">
              — The Waffle Diaries
            </p>
          </div>
        </div>
      </section>

      {/* SIX PILLARS — NUMBERED DIARY CHAPTERS */}
      <section className="bg-brand-light-cream py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="What We Stand For"
            chapter="Chapters"
            title="Notes From Our Kitchen Diary"
            subtitle="Six simple principles that guide every waffle we bake, box, and send your way."
            align="center"
          />

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {PILLARS.map((p) => {
              const Icon = p.icon;
              return (
                <article
                  key={p.title}
                  className="diary-card group flex flex-col p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover"
                >
                  <div className="flex items-center justify-between">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-105 ${p.accent}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-hand text-3xl text-brand-orange/90">
                      {p.chapter}
                    </span>
                  </div>
                  <h2 className="mt-5 font-display text-2xl text-chocolate">
                    {p.title}
                  </h2>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-chocolate-soft">
                    {p.text}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* JOURNEY TIMELINE */}
      <section className="border-y border-brand-tan/50 bg-white/60 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="The Journey"
            title="How Our Story Unfolds"
            subtitle="From an idea sketched on paper to a warm box arriving at your doorstep."
            align="center"
          />

          <div className="relative mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {JOURNEY_STEPS.map((item, idx) => (
              <div
                key={item.step}
                className="relative rounded-3xl border border-brand-tan/65 bg-brand-light-cream/80 p-6 shadow-soft"
              >
                <span className="inline-flex rounded-full bg-brand-cream px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-brand-orange">
                  {item.step}
                </span>
                <h3 className="mt-3 font-display text-2xl text-chocolate">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-chocolate-soft">
                  {item.desc}
                </p>
                <span className="mt-4 block font-hand text-xl text-chocolate/40">
                  0{idx + 1} / 0{JOURNEY_STEPS.length}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED DIARY STORIES */}
      <section className="bg-brand-cream py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Editorial Entries"
              title="From the Dessert Diary"
              subtitle="Short reads about crispy textures, chocolate pairings, and your favourite combinations."
              align="left"
            />
            <Link
              href="/explore"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-extrabold text-chocolate transition hover:text-brand-orange"
            >
              Read All in Explore
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {DIARY_STORIES.map((story) => (
              <article
                key={story.id}
                className="diary-card group flex flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover"
              >
                <div className="aspect-[4/3] overflow-hidden bg-brand-cream">
                  <img
                    src={story.image}
                    alt={story.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between text-xs font-bold text-brand-orange">
                    <span>{story.chapter}</span>
                    <span className="inline-flex items-center gap-1 text-chocolate/60">
                      <BookOpen className="h-3.5 w-3.5" />
                      {story.readTime}
                    </span>
                  </div>
                  <h3 className="mt-2 text-lg font-extrabold text-chocolate group-hover:text-brand-orange">
                    {story.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-chocolate-soft">
                    {story.excerpt}
                  </p>
                  <Link
                    href="/explore"
                    className="mt-4 inline-flex items-center gap-1 text-xs font-extrabold uppercase tracking-wider text-chocolate transition hover:text-brand-orange"
                  >
                    Read Entry
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ChocolateDrip topColor="#552014" bottomColor="#FFF4E6" />

      {/* CLOSING CTA */}
      <section className="bg-brand-light-cream py-14 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-[2rem] bg-chocolate px-6 py-12 text-center shadow-card sm:px-12 sm:py-16">
            <Sparkles className="mx-auto h-7 w-7 text-brand-yellow" />
            <h2 className="mt-4 font-display text-3xl text-brand-light-cream sm:text-4xl md:text-5xl">
              Ready to write your sweet chapter?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-brand-cream/85 sm:text-base">
              Pick a signature bestseller from our menu or build a custom waffle
              layered exactly the way you love it.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                href="/menu"
                className="inline-flex items-center gap-2 rounded-full bg-brand-orange px-7 py-3.5 text-sm font-extrabold text-white shadow-soft transition hover:bg-brand-orange-dark"
              >
                <UtensilsCrossed className="h-4 w-4" />
                Explore Menu
              </Link>
              <Link
                href="/build-your-waffle"
                className="rounded-full border border-brand-tan/50 bg-white/10 px-6 py-3.5 text-sm font-extrabold text-brand-light-cream transition hover:bg-white/20"
              >
                Build Your Waffle
              </Link>
              <Link
                href="/contact"
                className="rounded-full border border-brand-tan/30 px-6 py-3.5 text-sm font-extrabold text-brand-cream/90 transition hover:bg-white/10"
              >
                Say Hello
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
