import type { Metadata } from "next";
import { WaffleBuilderClient } from "@/components/builder/WaffleBuilderClient";

export const metadata: Metadata = {
  title: "Build Your Waffle",
  description:
    "Create your own custom waffle — choose your base, sauces, toppings and extras with live price calculation.",
};

export default function BuildYourWafflePage() {
  return <WaffleBuilderClient />;
}
