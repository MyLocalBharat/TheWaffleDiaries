import type { Metadata } from "next";
import { SectionHeading } from "@/components/common/SectionHeading";

export const metadata: Metadata = {
  title: "Refunds & Cancellations (Draft)",
};

export default function RefundsPage() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <SectionHeading
        eyebrow="Draft Legal Document"
        title="Refunds & Cancellations"
        subtitle="Draft policy requiring operational review and confirmation before live launch."
      />
      <div className="diary-card mt-8 space-y-5 p-6 text-sm leading-relaxed text-chocolate-soft sm:p-8">
        <div className="rounded-2xl border border-brand-orange/30 bg-brand-cream p-4 text-xs font-bold text-chocolate">
          DRAFT NOTICE: Exact cancellation windows and refund terms will be
          published here once business operations are finalised. No online
          payments are collected on this website.
        </div>
        <h2 className="text-lg font-extrabold text-chocolate">
          1. Cancellations
        </h2>
        <p>
          Because waffles are intended to be freshly made to order, cancellation
          eligibility and timing rules will be confirmed before accepting live
          orders.
        </p>
        <h2 className="text-lg font-extrabold text-chocolate">
          2. Order Issues &amp; Refunds
        </h2>
        <p>
          If an order issue arises after launch, customers will be able to reach
          out directly through the official WhatsApp or support channel listed
          on the Contact page.
        </p>
      </div>
    </section>
  );
}
