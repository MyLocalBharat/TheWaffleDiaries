import React from "react";
import { cn } from "@/lib/format";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
  chapter?: string;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  tone = "dark",
  chapter,
  className,
}: SectionHeadingProps) {
  const isCenter = align === "center";
  const isLight = tone === "light";

  return (
    <div
      className={cn(
        "max-w-2xl",
        isCenter && "mx-auto text-center",
        className
      )}
    >
      {(eyebrow || chapter) && (
        <div
          className={cn(
            "mb-3 inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-bold uppercase tracking-[0.14em]",
            isLight
              ? "border border-brand-tan/40 bg-white/10 text-brand-yellow"
              : "diary-stamp bg-brand-cream/70 text-chocolate"
          )}
        >
          {chapter && (
            <span
              className={cn(
                "font-hand text-base font-semibold normal-case tracking-normal",
                isLight ? "text-brand-yellow" : "text-brand-orange"
              )}
            >
              {chapter}
            </span>
          )}
          {chapter && eyebrow && (
            <span className="h-1 w-1 rounded-full bg-brand-orange" />
          )}
          {eyebrow && <span>{eyebrow}</span>}
        </div>
      )}
      <h2
        className={cn(
          "font-display text-3xl leading-[1.18] sm:text-4xl md:text-[2.75rem]",
          isLight ? "text-brand-light-cream" : "text-chocolate"
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "mt-3.5 text-base leading-relaxed sm:text-lg",
            isLight ? "text-brand-cream/90" : "text-chocolate-soft"
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
