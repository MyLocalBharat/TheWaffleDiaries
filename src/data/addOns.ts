import type { AddOnOption } from "@/types";

/**
 * Editable add-ons and Build Your Waffle options.
 * All prices are sample INR development prices (isSamplePrice: true)
 * and must be confirmed before live launch.
 */

export const WAFFLE_BASES: AddOnOption[] = [
  {
    id: "base-classic",
    name: "Classic Vanilla Waffle",
    price: 89,
    isSamplePrice: true,
    group: "base",
    color: "#F9AC37",
    note: "Crisp outside, soft golden inside",
    isAvailable: true,
  },
  {
    id: "base-chocolate",
    name: "Double Chocolate Waffle",
    price: 109,
    isSamplePrice: true,
    group: "base",
    color: "#552014",
    note: "Rich cocoa batter base",
    isAvailable: true,
  },
  {
    id: "base-red-velvet",
    name: "Red Velvet Waffle",
    price: 119,
    isSamplePrice: true,
    group: "base",
    color: "#8E2B2B",
    note: "Velvety cocoa hint with soft crumb",
    isAvailable: true,
  },
];

export const WAFFLE_SAUCES: AddOnOption[] = [
  {
    id: "sauce-milk-choc",
    name: "Milk Chocolate",
    price: 25,
    isSamplePrice: true,
    group: "sauce",
    color: "#7B3F24",
    isAvailable: true,
  },
  {
    id: "sauce-dark-choc",
    name: "Dark Chocolate",
    price: 30,
    isSamplePrice: true,
    group: "sauce",
    color: "#3D160D",
    isAvailable: true,
  },
  {
    id: "sauce-white-choc",
    name: "White Chocolate",
    price: 30,
    isSamplePrice: true,
    group: "sauce",
    color: "#F5EAD6",
    isAvailable: true,
  },
  {
    id: "sauce-caramel",
    name: "Caramel",
    price: 25,
    isSamplePrice: true,
    group: "sauce",
    color: "#DD7D20",
    isAvailable: true,
  },
  {
    id: "sauce-strawberry",
    name: "Strawberry",
    price: 25,
    isSamplePrice: true,
    group: "sauce",
    color: "#C84B4B",
    isAvailable: true,
  },
  {
    id: "sauce-biscoff",
    name: "Biscoff Spread",
    price: 45,
    isSamplePrice: true,
    group: "sauce",
    color: "#B96B27",
    isAvailable: true,
  },
];

export const WAFFLE_TOPPINGS: AddOnOption[] = [
  {
    id: "top-banana",
    name: "Banana Slices",
    price: 20,
    isSamplePrice: true,
    group: "topping",
    color: "#F2D16B",
    isAvailable: true,
  },
  {
    id: "top-strawberry",
    name: "Strawberry",
    price: 30,
    isSamplePrice: true,
    group: "topping",
    color: "#D44D4D",
    isAvailable: true,
  },
  {
    id: "top-oreo",
    name: "Oreo Crumbs",
    price: 25,
    isSamplePrice: true,
    group: "topping",
    color: "#302421",
    isAvailable: true,
  },
  {
    id: "top-brownie",
    name: "Brownie Pieces",
    price: 35,
    isSamplePrice: true,
    group: "topping",
    color: "#4A2116",
    isAvailable: true,
  },
  {
    id: "top-chocochips",
    name: "Choco Chips",
    price: 20,
    isSamplePrice: true,
    group: "topping",
    color: "#552014",
    isAvailable: true,
  },
  {
    id: "top-nuts",
    name: "Roasted Nuts",
    price: 30,
    isSamplePrice: true,
    group: "topping",
    color: "#C28A52",
    isAvailable: true,
  },
  {
    id: "top-biscoff-crumbs",
    name: "Biscoff Crumbs",
    price: 35,
    isSamplePrice: true,
    group: "topping",
    color: "#C77A32",
    isAvailable: true,
  },
];

export const WAFFLE_EXTRAS: AddOnOption[] = [
  {
    id: "extra-sauce",
    name: "Extra Sauce Drizzle",
    price: 25,
    isSamplePrice: true,
    group: "extra",
    isAvailable: true,
  },
  {
    id: "extra-toppings",
    name: "Extra Toppings Scoop",
    price: 35,
    isSamplePrice: true,
    group: "extra",
    isAvailable: true,
  },
  {
    id: "extra-ice-cream",
    name: "Vanilla Ice Cream Scoop",
    price: 45,
    isSamplePrice: true,
    group: "extra",
    isAvailable: true,
  },
];

export const ALL_ADD_ONS: AddOnOption[] = [
  ...WAFFLE_BASES,
  ...WAFFLE_SAUCES,
  ...WAFFLE_TOPPINGS,
  ...WAFFLE_EXTRAS,
];

export const PRODUCT_ADD_ON_OPTIONS: AddOnOption[] = [
  ...WAFFLE_EXTRAS,
  {
    id: "top-oreo",
    name: "Oreo Crumbs",
    price: 25,
    isSamplePrice: true,
    group: "topping",
    isAvailable: true,
  },
  {
    id: "top-chocochips",
    name: "Choco Chips",
    price: 20,
    isSamplePrice: true,
    group: "topping",
    isAvailable: true,
  },
  {
    id: "top-biscoff-crumbs",
    name: "Biscoff Crumbs",
    price: 35,
    isSamplePrice: true,
    group: "topping",
    isAvailable: true,
  },
  {
    id: "top-nuts",
    name: "Roasted Nuts",
    price: 30,
    isSamplePrice: true,
    group: "topping",
    isAvailable: true,
  },
];

export const BUILDER_LIMITS = {
  maxSauces: 2,
  maxToppings: 4,
  maxExtras: 3,
};
