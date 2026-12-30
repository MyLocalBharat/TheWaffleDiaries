import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, BookOpen, MessageCircle } from "lucide-react";
import { EXPLORE_OFFERS } from "@/data/offers";
import { DIARY_STORIES } from "@/data/stories";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ExternalLinkAction } from "@/components/common/ExternalLinkAction";

export const metadata: Metadata = {
  title: "Explore & Stories",
  description:
    "Discover shareable waffle boxes, party order enquiries, seasonal specials and diary stories.",
};

export default function ExplorePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <SectionHeading
        eyebrow="Diary Discovery"
        title="Explore Sweet Moments"
        subtitle="Special combos, celebration boxes, enquiry-only gifting and quiet stories from our dessert diary."
      />

      {/* Offers & Combos */}
      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {EXPLORE_OFFERS.map((offer) => (
          <article
            key={offer.id}
            className="diary-card flex flex-col overflow-hidden transition hover:-translate-y-1 hover:shadow-card-hover"
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-brand-cream">
              <img
                src={offer.image}
                alt={offer.imageAlt}
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <span className="absolute left-3 top-3 rounded-full bg-chocolate px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-brand-light-cream">
                {offer.badge}
              </span>
            </div>
            <div className="flex flex-1 flex-col p-5">
              <p className="text-xs font-bold uppercase tracking-wider text-brand-orange">
                {offer.subtitle}
              </p>
              <h2 className="mt-1 font-display text-2xl text-chocolate">
                {offer.title}
              </h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-chocolate-soft">
                {offer.description}
              </p>
              <div className="mt-5">
                {offer.ctaType === "whatsapp" ? (
                  <ExternalLinkAction
                    linkKey="whatsapp"
                    className="inline-flex items-center gap-2 rounded-full bg-brand-orange px-5 py-2.5 text-sm font-extrabold text-white transition hover:bg-brand-orange-dark"
                  >
                    <MessageCircle className="h-4 w-4" />
                    {offer.ctaLabel}
                  </ExternalLinkAction>
                ) : (
                  <Link
                    href={offer.href || "/menu"}
                    className="inline-flex items-center gap-2 rounded-full bg-chocolate px-5 py-2.5 text-sm font-extrabold text-brand-light-cream transition hover:bg-chocolate-deep"
                  >
                    {offer.ctaLabel}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Diary Stories */}
      <div className="mt-20">
        <SectionHeading
          eyebrow="Sample Editorial Entries"
          title="Diary Stories"
          subtitle="Warm notes about crispy textures, chocolate pairings and finding your favourite bite."
        />

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {DIARY_STORIES.map((story) => (
            <article key={story.id} className="diary-card overflow-hidden">
              <div className="aspect-[4/3] overflow-hidden bg-brand-cream">
                <img
                  src={story.image}
                  alt={story.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between text-xs font-bold text-brand-orange">
                  <span>{story.chapter}</span>
                  <span className="inline-flex items-center gap-1 text-chocolate/60">
                    <BookOpen className="h-3.5 w-3.5" />
                    {story.readTime}
                  </span>
                </div>
                <h3 className="mt-2 text-lg font-extrabold text-chocolate">
                  {story.title}
                </h3>
                <p className="mt-2 text-sm text-chocolate-soft">
                  {story.excerpt}
                </p>
                <div className="mt-3 space-y-2 border-t border-brand-tan/50 pt-3 text-xs leading-relaxed text-chocolate/75">
                  {story.content.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
