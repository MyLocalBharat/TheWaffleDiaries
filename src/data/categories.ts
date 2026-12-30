import type { CategoryInfo } from "@/types";

export const CATEGORIES: CategoryInfo[] = [
  {
    id: "classics",
    name: "Classic Waffles",
    shortName: "Classics",
    description: "Warm, golden, timeless favourites crafted simply and crisply.",
    image:
      "https://images.unsplash.com/photo-1647210391533-5fe30109e94a?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Golden classic Belgian waffles stacked with warm syrup",
    chapter: "Ch. 01",
  },
  {
    id: "loaded",
    name: "Loaded Waffles",
    shortName: "Loaded",
    description: "Generous layers of chocolate, crunch and signature spreads.",
    image:
      "https://images.unsplash.com/photo-1613483515012-8879be29b578?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Loaded chocolate Belgian waffles with rich drizzle",
    chapter: "Ch. 02",
  },
  {
    id: "fruity",
    name: "Fruity Waffles",
    shortName: "Fruity",
    description: "Bright, creamy pairings balanced with fruity notes.",
    image:
      "https://images.unsplash.com/photo-1558584724-0e4d32ca55a4?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Square golden waffle topped with strawberries and blueberries",
    chapter: "Ch. 03",
  },
  {
    id: "desserts",
    name: "Dessert Waffles",
    shortName: "Desserts",
    description: "Indulgent waffle creations designed for sweet celebrations.",
    image:
      "https://images.unsplash.com/photo-1600239448128-917653c5bf77?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Warm chocolate brownie dessert waffle with vanilla ice cream",
    chapter: "Ch. 04",
  },
  {
    id: "drinks",
    name: "Drinks",
    shortName: "Drinks",
    description: "Chilled sips brewed and blended to pair with every bite.",
    image:
      "https://images.unsplash.com/photo-1721116070052-ca9c90f48ad4?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Chilled iced coffee topped with cream and chocolate shavings",
    chapter: "Ch. 05",
  },
  {
    id: "combos",
    name: "Combos",
    shortName: "Combos",
    description: "Curated boxes made for sharing moments with people you love.",
    image:
      "https://images.unsplash.com/photo-1521887585115-4ed3c8b62b65?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Shareable waffle combo topped with fresh berries and cream",
    chapter: "Ch. 06",
  },
];

export const CATEGORY_MAP = Object.fromEntries(
  CATEGORIES.map((c) => [c.id, c])
) as Record<CategoryInfo["id"], CategoryInfo>;
