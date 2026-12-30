import type { Product } from "@/types";

/**
 * Editable product catalogue for The Waffle Diaries.
 * NOTE: All prices below are sample development prices (isSamplePrice: true).
 * Dietary flags, ingredients, and allergen details must be confirmed
 * against final kitchen recipes before launch.
 */

const UNCONFIRMED_INFO =
  "Ingredient and allergen information to be confirmed.";

export const PRODUCTS: Product[] = [
  // CLASSICS
  {
    id: "prod-honey-butter",
    slug: "honey-butter",
    name: "Honey Butter",
    category: "classics",
    description:
      "Warm, golden Belgian-style waffle brushed lightly with butter and finished with a gentle drizzle of honey.",
    price: 99,
    isSamplePrice: true,
    image: "https://images.unsplash.com/photo-1647210391533-5fe30109e94a?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Golden Honey Butter Belgian waffle topped with warm syrup",
    isVegetarian: true,
    isEggFree: null,
    allergens: UNCONFIRMED_INFO,
    ingredients: UNCONFIRMED_INFO,
    isAvailable: true,
    isFeatured: true,
    isNew: false,
    preparationNote:
      "Best enjoyed warm soon after delivery for a crisp outer bite.",
    addOns: ["extra-sauce", "extra-ice-cream", "top-nuts"],
    tags: ["classic", "sweet", "light"],
  },
  {
    id: "prod-classic-chocolate",
    slug: "classic-chocolate",
    name: "Classic Chocolate",
    category: "classics",
    description:
      "A crisp golden waffle generously layered with smooth, comforting milk chocolate drizzle.",
    price: 119,
    isSamplePrice: true,
    image: "https://images.unsplash.com/photo-1613483515012-8879be29b578?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Classic Chocolate waffle drizzled with smooth milk chocolate",
    isVegetarian: true,
    isEggFree: null,
    allergens: UNCONFIRMED_INFO,
    ingredients: UNCONFIRMED_INFO,
    isAvailable: true,
    isFeatured: true,
    isNew: false,
    preparationNote:
      "Prepared fresh to order and packed to hold its waffle crunch.",
    addOns: ["extra-sauce", "top-chocochips", "top-oreo", "extra-ice-cream"],
    tags: ["classic", "chocolate"],
  },
  {
    id: "prod-dark-chocolate",
    slug: "dark-chocolate",
    name: "Dark Chocolate",
    category: "classics",
    description:
      "Balanced and rich — our crispy waffle finished with silky dark chocolate for deeper cocoa notes.",
    price: 129,
    isSamplePrice: true,
    image: "https://images.unsplash.com/photo-1567000833363-b25413f86c35?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Rich Dark Chocolate waffle topped with cocoa drizzle",
    isVegetarian: true,
    isEggFree: null,
    allergens: UNCONFIRMED_INFO,
    ingredients: UNCONFIRMED_INFO,
    isAvailable: true,
    isFeatured: false,
    isNew: false,
    preparationNote:
      "Prepared fresh to order. Pair with chilled coffee for an evening treat.",
    addOns: ["extra-sauce", "top-nuts", "top-chocochips", "extra-ice-cream"],
    tags: ["classic", "dark-chocolate"],
  },

  // LOADED
  {
    id: "prod-triple-chocolate",
    slug: "triple-chocolate",
    name: "Triple Chocolate",
    category: "loaded",
    description:
      "An indulgent trio of chocolate sauces layered generously across a warm, crisp waffle.",
    price: 159,
    isSamplePrice: true,
    image: "https://images.unsplash.com/photo-1613483515012-8879be29b578?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Triple Chocolate loaded waffle with generous chocolate layers",
    isVegetarian: true,
    isEggFree: null,
    allergens: UNCONFIRMED_INFO,
    ingredients: UNCONFIRMED_INFO,
    isAvailable: true,
    isFeatured: true,
    isNew: false,
    preparationNote:
      "Sauces are layered generously; enjoy with a fork or fold-and-bite.",
    addOns: ["extra-sauce", "top-chocochips", "top-oreo", "extra-ice-cream"],
    tags: ["loaded", "chocolate", "indulgent"],
  },
  {
    id: "prod-biscoff-crunch",
    slug: "biscoff-crunch",
    name: "Biscoff Crunch",
    category: "loaded",
    description:
      "Caramelised biscuit spread drizzled over a golden waffle and topped with crunchy biscuit crumbs.",
    price: 179,
    isSamplePrice: true,
    image: "https://images.unsplash.com/photo-1441633980922-d18ca151ee64?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Biscoff Crunch golden waffle topped with caramelised biscuit drizzle",
    isVegetarian: true,
    isEggFree: null,
    allergens: UNCONFIRMED_INFO,
    ingredients: UNCONFIRMED_INFO,
    isAvailable: true,
    isFeatured: true,
    isNew: true,
    preparationNote:
      "Topped right before packing to help keep the biscuit crunch lively.",
    addOns: ["extra-sauce", "top-biscoff-crumbs", "extra-ice-cream"],
    tags: ["loaded", "biscoff", "crunch"],
  },
  {
    id: "prod-nutella-banana",
    slug: "nutella-banana",
    name: "Nutella Banana",
    category: "loaded",
    description:
      "A warm waffle layered with hazelnut chocolate spread and sliced bananas for a timeless pairing.",
    price: 179,
    isSamplePrice: true,
    image: "https://images.unsplash.com/photo-1675062521080-b7080b7b47cc?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Nutella Banana loaded waffle with sweet toppings",
    isVegetarian: true,
    isEggFree: null,
    allergens: UNCONFIRMED_INFO,
    ingredients: UNCONFIRMED_INFO,
    isAvailable: true,
    isFeatured: false,
    isNew: false,
    preparationNote: "Freshly sliced banana added shortly before dispatch.",
    addOns: ["extra-sauce", "top-nuts", "top-chocochips", "extra-ice-cream"],
    tags: ["loaded", "chocolate", "fruit"],
  },
  {
    id: "prod-oreo-blast",
    slug: "oreo-blast",
    name: "Oreo Blast",
    category: "loaded",
    description:
      "Crisp golden waffle dressed with chocolate drizzle and crushed chocolate cookie crumbs.",
    price: 149,
    isSamplePrice: true,
    image: "https://images.unsplash.com/photo-1567000833363-b25413f86c35?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Oreo Blast chocolate waffle with crushed cookies",
    isVegetarian: true,
    isEggFree: null,
    allergens: UNCONFIRMED_INFO,
    ingredients: UNCONFIRMED_INFO,
    isAvailable: true,
    isFeatured: false,
    isNew: false,
    preparationNote: "Best enjoyed right after arrival for cookie crunch.",
    addOns: ["extra-sauce", "top-oreo", "extra-toppings", "extra-ice-cream"],
    tags: ["loaded", "cookies", "crunch"],
  },
  {
    id: "prod-kitkat-crunch",
    slug: "kitkat-crunch",
    name: "KitKat Crunch",
    category: "loaded",
    description:
      "Smooth chocolate layers paired with crisp wafer pieces over our freshly griddled waffle.",
    price: 159,
    isSamplePrice: true,
    image: "https://images.unsplash.com/photo-1613483515012-8879be29b578?auto=format&fit=crop&w=900&q=80",
    imageAlt: "KitKat Crunch waffle with smooth chocolate and crispy wafers",
    isVegetarian: true,
    isEggFree: null,
    allergens: UNCONFIRMED_INFO,
    ingredients: UNCONFIRMED_INFO,
    isAvailable: true,
    isFeatured: false,
    isNew: false,
    preparationNote: "Prepared fresh to order and packed with care.",
    addOns: ["extra-sauce", "top-chocochips", "extra-toppings"],
    tags: ["loaded", "wafer", "crunch"],
  },

  // FRUITY
  {
    id: "prod-strawberry-cream",
    slug: "strawberry-cream",
    name: "Strawberry Cream",
    category: "fruity",
    description:
      "Delicate creamy layers paired with bright strawberry drizzle for a cheerful, refreshing bite.",
    price: 169,
    isSamplePrice: true,
    image: "https://images.unsplash.com/photo-1558584724-0e4d32ca55a4?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Strawberry Cream waffle topped with fresh berries",
    isVegetarian: true,
    isEggFree: null,
    allergens: UNCONFIRMED_INFO,
    ingredients: UNCONFIRMED_INFO,
    isAvailable: true,
    isFeatured: true,
    isNew: true,
    preparationNote: "Served fresh; chilled cream layers pair best eaten soon.",
    addOns: ["extra-sauce", "extra-toppings", "extra-ice-cream"],
    tags: ["fruity", "strawberry", "cream"],
  },
  {
    id: "prod-blueberry-cheesecake",
    slug: "blueberry-cheesecake",
    name: "Blueberry Cheesecake",
    category: "fruity",
    description:
      "Tangy blueberry compote notes balanced with creamy cheesecake-style topping on a golden waffle.",
    price: 189,
    isSamplePrice: true,
    image: "https://images.unsplash.com/photo-1521887585115-4ed3c8b62b65?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Blueberry Cheesecake waffle topped with berries and cream",
    isVegetarian: true,
    isEggFree: null,
    allergens: UNCONFIRMED_INFO,
    ingredients: UNCONFIRMED_INFO,
    isAvailable: true,
    isFeatured: false,
    isNew: false,
    preparationNote: "Crafted fresh with creamy topping added just before packing.",
    addOns: ["extra-sauce", "top-biscoff-crumbs", "extra-ice-cream"],
    tags: ["fruity", "blueberry", "cheesecake"],
  },

  // DESSERTS
  {
    id: "prod-waffle-sundae",
    slug: "waffle-sundae",
    name: "Waffle Sundae",
    category: "desserts",
    description:
      "A playful dessert waffle layered with warm sauce, sweet crunch and a chilled scoop pairing.",
    price: 199,
    isSamplePrice: true,
    image: "https://images.unsplash.com/photo-1675062521080-b7080b7b47cc?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Waffle Sundae layered with chilled ice cream and drizzle",
    isVegetarian: true,
    isEggFree: null,
    allergens: UNCONFIRMED_INFO,
    ingredients: UNCONFIRMED_INFO,
    isAvailable: true,
    isFeatured: false,
    isNew: false,
    preparationNote: "Cold scoop availability depends on delivery distance.",
    addOns: ["extra-sauce", "top-nuts", "top-chocochips"],
    tags: ["dessert", "sundae"],
  },
  {
    id: "prod-brownie-waffle",
    slug: "brownie-waffle",
    name: "Brownie Waffle",
    category: "desserts",
    description:
      "Rich brownie pieces nestled over a warm chocolate-drizzled waffle for double the dessert joy.",
    price: 189,
    isSamplePrice: true,
    image: "https://images.unsplash.com/photo-1600239448128-917653c5bf77?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Warm Brownie Waffle dessert drizzled with melted chocolate",
    isVegetarian: true,
    isEggFree: null,
    allergens: UNCONFIRMED_INFO,
    ingredients: UNCONFIRMED_INFO,
    isAvailable: true,
    isFeatured: false,
    isNew: true,
    preparationNote: "Prepared warm and packed separately from cold drinks.",
    addOns: ["extra-sauce", "extra-ice-cream", "top-nuts"],
    tags: ["dessert", "brownie", "chocolate"],
  },

  // DRINKS
  {
    id: "prod-cold-coffee",
    slug: "cold-coffee",
    name: "Cold Coffee",
    category: "drinks",
    description:
      "Smooth, chilled classic cold coffee blended to balance rich waffles and chocolate bites.",
    price: 129,
    isSamplePrice: true,
    image: "https://images.unsplash.com/photo-1721116070052-ca9c90f48ad4?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Chilled Cold Coffee topped with cream and chocolate shavings",
    isVegetarian: true,
    isEggFree: null,
    allergens: UNCONFIRMED_INFO,
    ingredients: UNCONFIRMED_INFO,
    isAvailable: true,
    isFeatured: false,
    isNew: false,
    preparationNote: "Served chilled in sealed takeaway packaging.",
    addOns: ["extra-ice-cream"],
    tags: ["drink", "coffee", "chilled"],
  },
  {
    id: "prod-chocolate-shake",
    slug: "chocolate-shake",
    name: "Chocolate Shake",
    category: "drinks",
    description:
      "Creamy, chilled chocolate shake made to be sipped alongside your favourite golden waffle.",
    price: 149,
    isSamplePrice: true,
    image: "https://images.unsplash.com/photo-1619158403521-ed9795026d47?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Thick creamy Chocolate Shake served chilled",
    isVegetarian: true,
    isEggFree: null,
    allergens: UNCONFIRMED_INFO,
    ingredients: UNCONFIRMED_INFO,
    isAvailable: true,
    isFeatured: false,
    isNew: false,
    preparationNote: "Best enjoyed chilled right upon arrival.",
    addOns: ["top-chocochips", "top-oreo"],
    tags: ["drink", "chocolate", "shake"],
  },

  // COMBOS
  {
    id: "prod-date-night-box",
    slug: "date-night-box",
    name: "Date Night Box",
    category: "combos",
    description:
      "A shareable waffle box curated for two — designed for cosy evenings and sweet conversations.",
    price: 349,
    isSamplePrice: true,
    image: "https://images.unsplash.com/photo-1558584724-0e4d32ca55a4?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Date Night Box shareable waffle combo for two",
    isVegetarian: true,
    isEggFree: null,
    allergens: UNCONFIRMED_INFO,
    ingredients: UNCONFIRMED_INFO,
    isAvailable: true,
    isFeatured: true,
    isNew: false,
    preparationNote:
      "Final box contents to be confirmed before launch. Mention preferences on WhatsApp.",
    addOns: ["extra-sauce", "extra-ice-cream"],
    tags: ["combo", "sharing", "box"],
  },
  {
    id: "prod-friends-box",
    slug: "friends-box",
    name: "Friends Box",
    category: "combos",
    description:
      "An assorted waffle sharing box built for group hangouts, movie nights and celebrations.",
    price: 599,
    isSamplePrice: true,
    image: "https://images.unsplash.com/photo-1647210391533-5fe30109e94a?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Friends Box assorted golden waffle sharing combo",
    isVegetarian: true,
    isEggFree: null,
    allergens: UNCONFIRMED_INFO,
    ingredients: UNCONFIRMED_INFO,
    isAvailable: true,
    isFeatured: false,
    isNew: false,
    preparationNote:
      "Final box contents to be confirmed before launch. Mention preferences on WhatsApp.",
    addOns: ["extra-sauce", "extra-toppings"],
    tags: ["combo", "group", "party"],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getFeaturedProducts(): Product[] {
  return PRODUCTS.filter((p) => p.isFeatured);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  const sameCategory = PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id
  );
  const others = PRODUCTS.filter(
    (p) => p.category !== product.category && p.id !== product.id
  );
  return [...sameCategory, ...others].slice(0, limit);
}
