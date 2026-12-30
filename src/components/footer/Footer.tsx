import React from "react";
import Link from "next/link";
import { SITE_CONFIG } from "@/data/links";
import { ExternalLinkAction } from "@/components/common/ExternalLinkAction";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-chocolate text-brand-light-cream">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link
              href="/"
              className="inline-flex rounded-2xl bg-brand-light-cream px-3.5 py-2.5 shadow-soft"
              aria-label="The Waffle Diaries Home"
            >
              <img
                src="/images/logo/logo-horizontal.png"
                alt="Waffle Diaries official logo"
                className="h-10 w-auto object-contain"
              />
            </Link>
            <p className="font-hand text-2xl text-brand-yellow">
              {SITE_CONFIG.tagline}
            </p>
            <p className="text-sm leading-relaxed text-brand-cream/80">
              {SITE_CONFIG.businessModel} · {SITE_CONFIG.market}
            </p>
            <div className="flex flex-wrap gap-2">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-brand-yellow/40 bg-brand-yellow/10 px-3 py-1 text-xs font-bold text-brand-yellow">
                <span>Delivery: {SITE_CONFIG.deliveryScope}</span>
              </div>
              <div className="inline-flex items-center gap-2 rounded-full border border-brand-tan/30 bg-chocolate-deep/40 px-3 py-1 text-xs font-semibold text-brand-cream/80">
                <span>FSSAI Lic. No.: {SITE_CONFIG.fssaiNumber}</span>
              </div>
            </div>
          </div>

          {/* Explore Menu */}
          <div>
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-brand-yellow">
              Explore Menu
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-brand-cream/85">
              <li>
                <Link href="/menu" className="transition hover:text-brand-yellow">
                  Full Menu
                </Link>
              </li>
              <li>
                <Link
                  href="/menu?category=classics"
                  className="transition hover:text-brand-yellow"
                >
                  Classic Waffles
                </Link>
              </li>
              <li>
                <Link
                  href="/menu?category=loaded"
                  className="transition hover:text-brand-yellow"
                >
                  Loaded Waffles
                </Link>
              </li>
              <li>
                <Link
                  href="/menu?category=fruity"
                  className="transition hover:text-brand-yellow"
                >
                  Fruity Waffles
                </Link>
              </li>
              <li>
                <Link
                  href="/build-your-waffle"
                  className="transition hover:text-brand-yellow"
                >
                  Build Your Waffle
                </Link>
              </li>
            </ul>
          </div>

          {/* Brand & Support */}
          <div>
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-brand-yellow">
              Support &amp; Brand
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-brand-cream/85">
              <li>
                <Link href="/about" className="transition hover:text-brand-yellow">
                  Our Story
                </Link>
              </li>
              <li>
                <Link
                  href="/explore"
                  className="transition hover:text-brand-yellow"
                >
                  Explore &amp; Stories
                </Link>
              </li>
              <li>
                <Link href="/faq" className="transition hover:text-brand-yellow">
                  FAQ
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="transition hover:text-brand-yellow"
                >
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  href="/coming-soon"
                  className="transition hover:text-brand-yellow"
                >
                  Coming Soon
                </Link>
              </li>
            </ul>
          </div>

          {/* Order & Social */}
          <div>
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-brand-yellow">
              Connect &amp; Order
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-brand-cream/85">
              <li>
                <ExternalLinkAction
                  linkKey="whatsapp"
                  className="transition hover:text-brand-yellow"
                >
                  WhatsApp Orders
                </ExternalLinkAction>
              </li>
              <li>
                <ExternalLinkAction
                  linkKey="swiggy"
                  className="transition hover:text-brand-yellow"
                >
                  Swiggy
                </ExternalLinkAction>
              </li>
              <li>
                <ExternalLinkAction
                  linkKey="zomato"
                  className="transition hover:text-brand-yellow"
                >
                  Zomato
                </ExternalLinkAction>
              </li>
              <li>
                <ExternalLinkAction
                  linkKey="instagram"
                  className="transition hover:text-brand-yellow"
                >
                  Instagram
                </ExternalLinkAction>
              </li>
              <li>
                <ExternalLinkAction
                  linkKey="franchise"
                  className="transition hover:text-brand-yellow"
                >
                  Franchise
                </ExternalLinkAction>
              </li>
              <li>
                <ExternalLinkAction
                  linkKey="careers"
                  className="transition hover:text-brand-yellow"
                >
                  Careers
                </ExternalLinkAction>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-brand-tan/25 pt-6 text-xs text-brand-cream/70 sm:flex-row sm:items-center">
          <p>
            © {year} {SITE_CONFIG.brandName}. Pre-launch brand website preview.
            All sample prices &amp; placeholders require confirmation.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/privacy" className="transition hover:text-brand-yellow">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition hover:text-brand-yellow">
              Terms
            </Link>
            <Link href="/refunds" className="transition hover:text-brand-yellow">
              Refunds
            </Link>
            <Link href="/admin" className="font-bold text-brand-yellow/90 transition hover:text-brand-yellow">
              Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
