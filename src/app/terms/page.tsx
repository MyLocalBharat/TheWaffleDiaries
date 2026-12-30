import type { Metadata } from "next";
import { SectionHeading } from "@/components/common/SectionHeading";

export const metadata: Metadata = {
  title: "Terms & Conditions (Draft)",
};

export default function TermsPage() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <SectionHeading
        eyebrow="Draft Legal Document"
        title="Terms & Conditions"
        subtitle="Draft terms requiring legal review and business detail confirmation before launch."
      />
      <div className="diary-card mt-8 space-y-5 p-6 text-sm leading-relaxed text-chocolate-soft sm:p-8">
        <div className="rounded-2xl border border-brand-orange/30 bg-brand-cream p-4 text-xs font-bold text-chocolate">
          DRAFT NOTICE: Sample prices, menus, delivery availability and FSSAI
          licensing details are placeholders to be confirmed prior to launch.
        </div>
        <h2 className="text-lg font-extrabold text-chocolate">
          1. Sample Pricing &amp; Availability
        </h2>
        <p>
          All prices currently displayed on this website are sample INR
          development prices and may change before official launch. Menu item
          availability is subject to kitchen confirmation.
        </p>
        <h2 className="text-lg font-extrabold text-chocolate">
          2. Order Confirmation
        </h2>
        <p>
          Placing an order through WhatsApp does not automatically confirm the
          order. Orders are confirmed only after direct acknowledgement of
          availability, total amount and delivery details.
        </p>
        <h2 className="text-lg font-extrabold text-chocolate">
          3. Ingredients &amp; Allergens
        </h2>
        <p>
          Final ingredient lists and allergen disclosures are pending
          confirmation. Customers with allergies should confirm directly before
          consuming any product.
        </p>
      </div>
    </section>
  );
}
