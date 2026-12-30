import type { ExternalLinkConfig } from "@/types";

/**
 * Central configuration for ALL external links and business contact details.
 * Keep enabled: false and url/number empty until confirmed.
 * When disabled, clicking opens a branded Coming Soon modal.
 */

export const SITE_CONFIG = {
  brandName: "The Waffle Diaries",
  logoText: "Waffle Diaries",
  siteUrl: "https://www.thewafflediaries.shop",
  tagline: "A Little Happiness in Every Bite.",
  city: "Mumbai",
  market: "Mumbai, Maharashtra, India",
  deliveryScope: "Mumbai Only",
  deliveryNote: "Fresh waffles delivered exclusively within Mumbai.",
  businessModel: "Cloud Kitchen",
  fssaiNumber: "to be added",
  emailPlaceholder: "hello@thewafflediaries.shop (to be confirmed)",
  hoursPlaceholder: "Operating hours to be confirmed before launch",
  deliveryChargeEnabled: true,
  deliveryChargeAmount: 39,
  freeDeliveryThreshold: 299,
};

export const EXTERNAL_LINKS: Record<
  | "whatsapp"
  | "swiggy"
  | "zomato"
  | "instagram"
  | "facebook"
  | "youtube"
  | "careers"
  | "franchise"
  | "googlePlay"
  | "appStore",
  ExternalLinkConfig
> = {
  whatsapp: {
    label: "WhatsApp",
    number: "917385237358",
    enabled: true,
    comingSoonTitle: "WhatsApp Ordering is Almost Ready!",
    comingSoonMessage:
      "Our official WhatsApp business number is configured in src/data/links.ts.",
  },
  swiggy: {
    label: "Swiggy",
    url: "",
    enabled: false,
    comingSoonTitle: "Coming Soon to Swiggy!",
    comingSoonMessage:
      "We're getting ready to go live on Swiggy in Mumbai. Stay tuned for our launch announcement!",
  },
  zomato: {
    label: "Zomato",
    url: "",
    enabled: false,
    comingSoonTitle: "Coming Soon to Zomato!",
    comingSoonMessage:
      "Our Zomato storefront isn't live yet. We'll update this link as soon as we launch.",
  },
  instagram: {
    label: "Instagram",
    url: "",
    enabled: false,
    comingSoonTitle: "Our Sweetest Feed is Coming Soon!",
    comingSoonMessage:
      "Our official Instagram handle isn't connected yet. Once ready, you'll find daily waffle pours and behind-the-scenes stories here.",
  },
  facebook: {
    label: "Facebook",
    url: "",
    enabled: false,
    comingSoonTitle: "Facebook Page Coming Soon!",
    comingSoonMessage:
      "Our official Facebook page will be linked here once launched.",
  },
  youtube: {
    label: "YouTube",
    url: "",
    enabled: false,
    comingSoonTitle: "YouTube Channel Coming Soon!",
    comingSoonMessage:
      "Behind-the-scenes waffle reels and sweet stories are on the way.",
  },
  careers: {
    label: "Careers",
    url: "",
    enabled: false,
    comingSoonTitle: "Careers Page Coming Soon!",
    comingSoonMessage:
      "We're building our founding team carefully. Open roles will be posted here when available.",
  },
  franchise: {
    label: "Franchise",
    url: "",
    enabled: false,
    comingSoonTitle: "Franchise Enquiries Coming Soon!",
    comingSoonMessage:
      "Franchise opportunities are planned for a future phase. Check back as we grow.",
  },
  googlePlay: {
    label: "Google Play",
    url: "",
    enabled: false,
    comingSoonTitle: "Android App Coming Soon!",
    comingSoonMessage:
      "Our mobile app is on our future roadmap. For now, enjoy ordering directly from this web experience.",
  },
  appStore: {
    label: "App Store",
    url: "",
    enabled: false,
    comingSoonTitle: "iOS App Coming Soon!",
    comingSoonMessage:
      "Our iOS app is planned for a future release. Stay tuned!",
  },
};
