import React from "react";
import Link from "next/link";
import { ArrowRight, ChefHat, Heart, Instagram, ShoppingBag, Smile } from "lucide-react";
import { getFeaturedProducts } from "@/data/products";
import { CATEGORIES } from "@/data/categories";
import { SITE_CONFIG } from "@/data/links";
import { ProductCard } from "@/components/common/ProductCard";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ChocolateDrip } from "@/components/common/ChocolateDrip";
import { ExternalLinkAction } from "@/components/common/ExternalLinkAction";
import { PromoBanners } from "@/components/home/PromoBanners";

const INSTA_PHOTOS = [
  {
    src: "https://images.unsplash.com/photo-1613483515012-8879be29b578?auto=format&fit=crop&w=600&q=80",
    alt: "Belgian waffle drizzled with dark chocolate",
  },
  {
    src: "https://images.unsplash.com/photo-1558584724-0e4d32ca55a4?auto=format&fit=crop&w=600&q=80",
    alt: "Golden waffle topped with fresh strawberries and blueberries",
  },
  {
    src: "https://images.unsplash.com/photo-1647210391533-5fe30109e94a?auto=format&fit=crop&w=600&q=80",
    alt: "Stack of crispy waffles with butter and maple syrup",
  },
  {
    src: "https://images.unsplash.com/photo-1567000833363-b25413f86c35?auto=format&fit=crop&w=600&q=80",
    alt: "Chocolate waffle with whipped cream",
  },
  {
    src: "https://images.unsplash.com/photo-1721116070052-ca9c90f48ad4?auto=format&fit=crop&w=600&q=80",
    alt: "Chilled iced coffee topped with cream and chocolate shavings",
  },
  {
    src: "https://images.unsplash.com/photo-1521887585115-4ed3c8b62b65?auto=format&fit=crop&w=600&q=80",
    alt: "Waffles plated with fresh berries and sweet cream",
  },
];

export default function HomePage() {
  const bestsellers = getFeaturedProducts().slice(0, 6);

  return (
    <div className="overflow-x-clip">
      {/* HERO — Clean, fast, food-first */}
      <section className="bg-brand-light-cream">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 pb-14 pt-8 sm:px-6 sm:pt-12 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:pb-20 lg:pt-14">
          <div className="lg:col-span-6">
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-brand-orange">
              A little something to make your day sweeter
            </p>

            <h1 className="mt-4 font-display text-4xl leading-[1.12] text-chocolate sm:text-5xl lg:text-6xl">
              Some days need
              <br />
              a little extra{" "}
              <span className="text-brand-orange">waffle.</span>
            </h1>

            <p className="mt-4 max-w-md text-base leading-relaxed text-chocolate-soft sm:text-lg">
              Golden, crispy waffles layered with delicious toppings, crafted to
              turn ordinary moments into something special.
            </p>

            <p className="mt-2 font-hand text-2xl text-chocolate/80">
              {SITE_CONFIG.tagline}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/menu"
                className="inline-flex items-center gap-2 rounded-full bg-brand-orange px-7 py-3 text-sm font-extrabold text-white shadow-soft transition hover:bg-brand-orange-dark active:scale-[0.98] sm:text-base"
              >
                Order Now
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/build-your-waffle"
                className="inline-flex items-center gap-2 rounded-full border border-brand-tan bg-white px-6 py-3 text-sm font-extrabold text-chocolate transition hover:bg-brand-cream sm:text-base"
              >
                Build Your Waffle
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-[2rem] border-4 border-brand-cream bg-brand-cream shadow-card">
              <img
                src="https://images.unsplash.com/photo-1613483515012-8879be29b578?auto=format&fit=crop&w=1200&q=85"
                alt="Freshly made golden Belgian waffle generously drizzled with rich chocolate"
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
              eyebrow="Editor's Picks"
              title="Your Next Favourite Bite"
              subtitle="A few delicious reasons to make today sweeter."
            />
            <Link
              href="/menu"
              className="inline-flex items-center gap-1.5 text-sm font-extrabold text-chocolate transition hover:text-brand-orange"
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

      {/* CATEGORIES */}
      <section className="bg-brand-light-cream py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Browse by Craving"
            title="Every Craving Has a Chapter"
            subtitle="From timeless classics to loaded creations and shareable boxes."
            align="center"
          />

          <div className="mt-9 grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-3">
            {CATEGORIES.map((category) => (
              <Link
                key={category.id}
                href={`/menu?category=${category.id}`}
                className="group overflow-hidden rounded-2xl border border-brand-tan/55 bg-white shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-card"
              >
                <div className="aspect-[4/3] overflow-hidden bg-brand-cream">
                  <img
                    src={category.image}
                    alt={category.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex items-center justify-between gap-2 p-3.5 sm:p-4">
                  <div>
                    <h3 className="text-sm font-extrabold text-chocolate group-hover:text-brand-orange sm:text-base">
                      {category.name}
                    </h3>
                    <p className="mt-0.5 hidden text-xs text-chocolate-soft sm:block">
                      {category.chapter}
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-brand-orange transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* BUILD YOUR WAFFLE */}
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
              subtitle="Choose your favourite base, drizzle on your favourite sauce and finish it with toppings you love."
            />
            <div className="mt-7">
              <Link
                href="/build-your-waffle"
                className="inline-flex items-center gap-2 rounded-full bg-brand-orange px-7 py-3.5 text-sm font-extrabold text-white shadow-soft transition hover:bg-brand-orange-dark sm:text-base"
              >
                Build My Waffle
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ChocolateDrip topColor="#552014" bottomColor="#FFF4E6" />

      {/* HOW IT WORKS */}
      <section className="bg-brand-light-cream py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Simple Ordering"
            title="How It Works"
            align="center"
          />

          <div className="mt-9 grid gap-5 md:grid-cols-3">
            {[
              {
                step: "01",
                title: "Pick Your Favourite",
                desc: "Explore the menu and find the waffle, drink or box you're craving.",
                icon: ShoppingBag,
              },
              {
                step: "02",
                title: "Make It Yours",
                desc: "Add sauces, crunch or build a completely custom creation.",
                icon: ChefHat,
              },
              {
                step: "03",
                title: "Enjoy The Happiness",
                desc: "Send your order on WhatsApp and enjoy freshly prepared waffles.",
                icon: Smile,
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.step} className="diary-card p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-cream text-chocolate">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-hand text-3xl text-brand-orange">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="mt-4 text-lg font-extrabold text-chocolate">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-chocolate-soft">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* BRAND STORY */}
      <section className="bg-brand-cream py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="Our Story"
              title="Every Bite Has a Story."
            />
            <p className="mt-4 max-w-xl text-base leading-relaxed text-chocolate-soft">
              The Waffle Diaries is built around a simple idea: happiness
              doesn&apos;t need a big occasion. Just a warm, crispy waffle,
              thoughtful toppings and a moment worth sharing.
            </p>
            <div className="mt-6">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-full bg-chocolate px-6 py-3 text-sm font-extrabold text-brand-light-cream transition hover:bg-chocolate-deep"
              >
                <Heart className="h-4 w-4 text-brand-yellow" />
                Read Our Story
              </Link>
            </div>
          </div>

          <div className="flex justify-center lg:col-span-5">
            <div className="rounded-3xl border border-brand-tan/60 bg-brand-light-cream p-8 shadow-soft">
              <img
                src="/images/logo/logo-stacked.png"
                alt="The Waffle Diaries official stacked logo"
                loading="lazy"
                decoding="async"
                className="mx-auto h-36 w-auto object-contain sm:h-40"
              />
            </div>
          </div>
        </div>
      </section>

      {/* INSTAGRAM */}
      <section className="bg-brand-light-cream py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Social Feed"
              title="A Little Sweetness on Your Feed"
              subtitle="Sample waffle gallery — swap with your own photography anytime."
            />
            <ExternalLinkAction
              linkKey="instagram"
              className="inline-flex items-center gap-2 rounded-full bg-brand-orange px-5 py-2.5 text-sm font-extrabold text-white transition hover:bg-brand-orange-dark"
            >
              <Instagram className="h-4 w-4" />
              Instagram
            </ExternalLinkAction>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {INSTA_PHOTOS.map((photo, idx) => (
              <ExternalLinkAction
                key={idx}
                linkKey="instagram"
                className="group aspect-square overflow-hidden rounded-2xl border border-brand-tan/50 bg-brand-cream shadow-sm"
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </ExternalLinkAction>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
