"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQ_ITEMS } from "@/data/faq";
import { SectionHeading } from "@/components/common/SectionHeading";

export default function FAQPage() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  return (
    <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <SectionHeading
        eyebrow="Helpful Notes"
        title="Frequently Asked Questions"
        subtitle="Answers covering ordering, customisation, dietary notes and upcoming launch details."
        align="center"
      />

      <div className="mt-10 space-y-3">
        {FAQ_ITEMS.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div key={item.id} className="diary-card overflow-hidden">
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? null : item.id)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
              >
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-brand-orange">
                    {item.category}
                  </span>
                  <h2 className="text-base font-extrabold text-chocolate sm:text-lg">
                    {item.question}
                  </h2>
                </div>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-chocolate transition-transform ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {isOpen && (
                <div className="border-t border-brand-tan/50 px-5 py-4 text-sm leading-relaxed text-chocolate-soft">
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
