"use client";

import React, { useState } from "react";
import { Instagram, Mail, MapPin, MessageCircle, Send } from "lucide-react";
import { SITE_CONFIG } from "@/data/links";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ExternalLinkAction } from "@/components/common/ExternalLinkAction";
import { useUI } from "@/context/UIContext";

export default function ContactPage() {
  const { showToast } = useUI();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("General Enquiry");
  const [message, setMessage] = useState("");

  const handleDemoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    showToast(
      "Demo mode: Enquiry form is not connected to a backend service yet.",
      "info"
    );
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <SectionHeading
        eyebrow="Say Hello"
        title="Contact Us"
        subtitle="Questions, party boxes or business enquiries — reach out once our official channels go live."
      />

      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-5">
          <div className="diary-card p-6">
            <h2 className="font-display text-2xl text-chocolate">
              Brand Channels
            </h2>
            <div className="mt-5 space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-orange" />
                <div>
                  <p className="font-extrabold text-chocolate">Location</p>
                  <p className="text-chocolate-soft">
                    {SITE_CONFIG.businessModel} · {SITE_CONFIG.market}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-brand-orange" />
                <div>
                  <p className="font-extrabold text-chocolate">Email</p>
                  <p className="text-chocolate-soft">
                    {SITE_CONFIG.emailPlaceholder}
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2.5 pt-2">
                <ExternalLinkAction
                  linkKey="whatsapp"
                  className="inline-flex items-center gap-2 rounded-full bg-brand-orange px-4 py-2 text-xs font-extrabold text-white transition hover:bg-brand-orange-dark"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp
                </ExternalLinkAction>
                <ExternalLinkAction
                  linkKey="instagram"
                  className="inline-flex items-center gap-2 rounded-full border border-brand-tan bg-brand-light-cream px-4 py-2 text-xs font-extrabold text-chocolate transition hover:bg-brand-cream"
                >
                  <Instagram className="h-4 w-4" />
                  Instagram
                </ExternalLinkAction>
              </div>
            </div>
          </div>

          <div className="diary-card p-6">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-brand-orange">
              Enquiry Categories
            </h3>
            <ul className="mt-3 space-y-1.5 text-sm text-chocolate-soft">
              <li>• Party Orders &amp; Events</li>
              <li>• Gift Boxes &amp; Bulk Enquiries</li>
              <li>• Business &amp; Future Franchise Enquiries</li>
              <li>• General Questions</li>
            </ul>
          </div>
        </div>

        <form
          onSubmit={handleDemoSubmit}
          className="diary-card space-y-4 p-6 lg:col-span-7"
        >
          <h2 className="font-display text-2xl text-chocolate">
            Send a Message (Demo)
          </h2>
          <p className="text-xs font-semibold text-chocolate/65">
            Note: This form is a frontend demo and does not transmit or store
            personal data. Connect it to a real email/form service before launch.
          </p>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="contact-name"
                className="mb-1 block text-xs font-extrabold uppercase tracking-wider text-chocolate"
              >
                Name
              </label>
              <input
                id="contact-name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-2xl border border-brand-tan bg-brand-light-cream px-4 py-2.5 text-sm focus:border-brand-orange focus:outline-none"
              />
            </div>
            <div>
              <label
                htmlFor="contact-email"
                className="mb-1 block text-xs font-extrabold uppercase tracking-wider text-chocolate"
              >
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-2xl border border-brand-tan bg-brand-light-cream px-4 py-2.5 text-sm focus:border-brand-orange focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="contact-topic"
              className="mb-1 block text-xs font-extrabold uppercase tracking-wider text-chocolate"
            >
              Enquiry Type
            </label>
            <select
              id="contact-topic"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="w-full rounded-2xl border border-brand-tan bg-brand-light-cream px-4 py-2.5 text-sm focus:border-brand-orange focus:outline-none"
            >
              <option>General Enquiry</option>
              <option>Party Order Enquiry</option>
              <option>Business Enquiry</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="contact-msg"
              className="mb-1 block text-xs font-extrabold uppercase tracking-wider text-chocolate"
            >
              Message
            </label>
            <textarea
              id="contact-msg"
              rows={4}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full rounded-2xl border border-brand-tan bg-brand-light-cream px-4 py-2.5 text-sm focus:border-brand-orange focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-full bg-brand-orange px-6 py-3 text-sm font-extrabold text-white shadow-soft transition hover:bg-brand-orange-dark"
          >
            <Send className="h-4 w-4" />
            Submit Demo Enquiry
          </button>
        </form>
      </div>
    </section>
  );
}
