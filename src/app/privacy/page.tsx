import type { Metadata } from "next";
import { SectionHeading } from "@/components/common/SectionHeading";

export const metadata: Metadata = {
  title: "Privacy Policy (Draft)",
};

export default function PrivacyPage() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <SectionHeading
        eyebrow="Draft Legal Document"
        title="Privacy Policy"
        subtitle="Draft policy requiring legal review and confirmation before live launch."
      />
      <div className="diary-card mt-8 space-y-5 p-6 text-sm leading-relaxed text-chocolate-soft sm:p-8">
        <div className="rounded-2xl border border-brand-orange/30 bg-brand-cream p-4 text-xs font-bold text-chocolate">
          DRAFT NOTICE: This website is currently a frontend-only preview. No
          registered company details, addresses or backend data storage exist
          yet.
        </div>
        <h2 className="text-lg font-extrabold text-chocolate">
          1. LocalStorage Cart Data
        </h2>
        <p>
          Your shopping cart items and selected add-ons are stored locally in
          your browser using LocalStorage so your cart persists across page
          refreshes. This data stays on your device and is not uploaded to any
          server.
        </p>
        <h2 className="text-lg font-extrabold text-chocolate">
          2. WhatsApp Order Handoff
        </h2>
        <p>
          When you click &ldquo;Order on WhatsApp&rdquo; (once a business number
          is configured), the form prepares a prefilled message and opens
          WhatsApp directly in your browser or app. No form data is transmitted
          to any server operated by this demo website.
        </p>
        <h2 className="text-lg font-extrabold text-chocolate">
          3. No Analytics / No Accounts
        </h2>
        <p>
          This preview does not require user accounts, does not collect payment
          details and does not include backend databases.
        </p>
      </div>
    </section>
  );
}
