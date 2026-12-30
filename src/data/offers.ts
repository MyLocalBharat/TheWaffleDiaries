import type { OfferItem } from "@/types";

export const EXPLORE_OFFERS: OfferItem[] = [
  {
    id: "offer-date-night",
    title: "Date Night Box",
    subtitle: "Made for two · Sample Combo",
    description:
      "A cosy box designed for sharing warm, freshly prepared waffles over good conversations. Final flavours and pricing to be confirmed before launch.",
    badge: "Sample Combo",
    image:
      "https://images.unsplash.com/photo-1558584724-0e4d32ca55a4?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Date Night Box golden waffles topped with berries",
    isSampleOffer: true,
    ctaType: "product",
    ctaLabel: "View Combo",
    href: "/product/date-night-box",
  },
  {
    id: "offer-friends-box",
    title: "Friends Box",
    subtitle: "Made for sharing · Sample Combo",
    description:
      "An assorted waffle sharing box built for hangouts, movie nights and weekend cravings. Final box selection to be confirmed.",
    badge: "Sample Combo",
    image:
      "https://images.unsplash.com/photo-1647210391533-5fe30109e94a?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Friends Box stack of golden waffles with syrup",
    isSampleOffer: true,
    ctaType: "product",
    ctaLabel: "View Combo",
    href: "/product/friends-box",
  },
  {
    id: "offer-gift-boxes",
    title: "Gift Boxes",
    subtitle: "Enquiry-only curated boxes",
    description:
      "Planning a thoughtful sweet surprise for a birthday, thank-you note or celebration? Reach out to enquire about custom waffle gift boxes.",
    badge: "Enquiry Only",
    image:
      "https://images.unsplash.com/photo-1521887585115-4ed3c8b62b65?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Curated waffle gift box assortment with berries and cream",
    isSampleOffer: true,
    ctaType: "whatsapp",
    ctaLabel: "Ask on WhatsApp",
  },
  {
    id: "offer-party-orders",
    title: "Party Orders",
    subtitle: "Gatherings & events",
    description:
      "House parties, office treats or small celebrations — ask us about planning custom waffle assortments for your upcoming event in Mumbai.",
    badge: "Enquiry Only",
    image:
      "https://images.unsplash.com/photo-1613483515012-8879be29b578?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Party platter of chocolate-drizzled Belgian waffles",
    isSampleOffer: true,
    ctaType: "whatsapp",
    ctaLabel: "Ask on WhatsApp",
  },
  {
    id: "offer-seasonal",
    title: "Seasonal Specials",
    subtitle: "Limited diary chapters",
    description:
      "We plan to introduce rotating flavours inspired by seasons and Indian dessert favourites. Stay tuned as each new chapter opens.",
    badge: "Coming Soon",
    image:
      "https://images.unsplash.com/photo-1567000833363-b25413f86c35?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Seasonal special chocolate waffle creation",
    isSampleOffer: true,
    ctaType: "coming-soon",
    ctaLabel: "Learn More",
    href: "/coming-soon",
  },
];
