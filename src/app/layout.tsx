import type { Metadata, Viewport } from "next";
import { Fredoka, Nunito, Caveat } from "next/font/google";
import "./globals.css";
import { ClientProviders } from "@/components/layout/ClientProviders";
import { SITE_CONFIG } from "@/data/links";

const fredoka = Fredoka({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-nunito",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-caveat",
  display: "swap",
});

const SITE_URL = SITE_CONFIG.siteUrl;
const OG_IMAGE =
  "https://images.unsplash.com/photo-1613483515012-8879be29b578?auto=format&fit=crop&w=1200&q=80";

export const viewport: Viewport = {
  themeColor: "#552014",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "The Waffle Diaries | A Little Happiness in Every Bite",
    template: "%s | The Waffle Diaries",
  },
  description:
    "Discover golden, crispy Belgian waffles, loaded chocolate creations, drinks, and shareable dessert boxes from The Waffle Diaries. Customise your waffle and order easily on WhatsApp.",
  keywords: [
    "The Waffle Diaries",
    "waffles",
    "Belgian waffles",
    "chocolate waffle",
    "build your waffle",
    "waffle boxes",
    "dessert brand",
    "fresh waffles",
  ],
  authors: [{ name: SITE_CONFIG.brandName, url: SITE_URL }],
  creator: SITE_CONFIG.brandName,
  publisher: SITE_CONFIG.brandName,
  category: "Food & Drink",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "The Waffle Diaries: A Little Happiness in Every Bite",
    description:
      "Golden, crispy waffles layered with chocolate, crunch, and fruity toppings. Build your own waffle and order easily on WhatsApp.",
    type: "website",
    locale: "en_IN",
    siteName: SITE_CONFIG.brandName,
    url: SITE_URL,
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Golden Belgian waffle drizzled with rich chocolate from The Waffle Diaries",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Waffle Diaries | Freshly Made Waffles",
    description:
      "A Little Happiness in Every Bite. Explore our menu and build your own waffle.",
    images: [OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FoodEstablishment",
    name: SITE_CONFIG.brandName,
    slogan: SITE_CONFIG.tagline,
    description:
      "A dessert brand serving freshly prepared golden Belgian waffles, custom waffles, drinks, and shareable boxes.",
    url: SITE_URL,
    logo: `${SITE_URL}/images/logo/logo-horizontal.png`,
    image: OG_IMAGE,
    servesCuisine: ["Waffles", "Desserts", "Beverages"],
    priceRange: "₹₹",
  };

  return (
    <html
      lang="en-IN"
      className={`${fredoka.variable} ${nunito.variable} ${caveat.variable}`}
    >
      <head>
        <link rel="preconnect" href="https://images.unsplash.com" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans antialiased">
        <ClientProviders>{children}</ClientProviders>
      </body>
    </html>
  );
}
