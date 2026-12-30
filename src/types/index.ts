export type ProductCategory =
  | "classics"
  | "loaded"
  | "fruity"
  | "desserts"
  | "drinks"
  | "combos";

export interface AddOnOption {
  id: string;
  name: string;
  price: number;
  isSamplePrice: boolean;
  group: "base" | "sauce" | "topping" | "extra";
  color?: string;
  note?: string;
  isAvailable: boolean;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  description: string;
  price: number;
  isSamplePrice: boolean;
  image: string;
  imageAlt: string;
  isVegetarian: boolean | null;
  isEggFree: boolean | null;
  allergens: string;
  ingredients: string;
  isAvailable: boolean;
  isFeatured: boolean;
  isNew: boolean;
  preparationNote: string;
  addOns: string[];
  tags: string[];
}

export interface CategoryInfo {
  id: ProductCategory;
  name: string;
  shortName: string;
  description: string;
  image: string;
  imageAlt: string;
  chapter: string;
}

export interface CartItem {
  cartItemId: string;
  productId: string;
  slug: string;
  name: string;
  unitPrice: number;
  quantity: number;
  image: string;
  selectedAddOns: {
    id: string;
    name: string;
    price: number;
    group: string;
  }[];
  isCustom?: boolean;
  customSummary?: string;
}

export interface ExternalLinkConfig {
  label: string;
  url?: string;
  number?: string;
  enabled: boolean;
  comingSoonTitle: string;
  comingSoonMessage: string;
}

export interface DiaryStory {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  readTime: string;
  chapter: string;
  image: string;
  imageAlt: string;
  isSampleContent: boolean;
  content: string[];
}

export interface OfferItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  badge: string;
  image: string;
  imageAlt: string;
  isSampleOffer: boolean;
  ctaType: "product" | "whatsapp" | "coming-soon";
  ctaLabel: string;
  href?: string;
}

export interface FAQItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}
