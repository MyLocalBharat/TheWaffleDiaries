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
    default: "The Waffle Diaries | Fresh Waffles Delivered in Mumbai Only",
    template: "%s | The Waffle Diaries",
  },
  description:
    "Order freshly made golden Belgian waffles, loaded chocolate creations, drinks and shareable boxes — delivered exclusively in Mumbai. Build your own waffle and order easily on WhatsApp.",
  keywords: [
    "The Waffle Diaries",
    "waffles in Mumbai",
    "waffle delivery Mumbai",
    "Mumbai dessert cloud kitchen",
    "Belgian waffles Mumbai",
    "chocolate waffle Mumbai",
    "build your waffle",
    "waffle boxes Mumbai",
    "late night desserts Mumbai",
  ],
  authors: [{ name: SITE_CONFIG.brandName, url: SITE_URL }],
  creator: SITE_CONFIG.brandName,
  publisher: SITE_CONFIG.brandName,
  category: "Food & Drink",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "The Waffle Diaries — Fresh Waffles in Mumbai Only",
    description:
      "Golden, crispy waffles layered with chocolate, crunch and fruity toppings. Delivered exclusively across Mumbai. A Little Happiness in Every Bite.",
    type: "website",
    locale: "en_IN",
    siteName: SITE_CONFIG.brandName,
    url: SITE_URL,
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Golden Belgian waffle drizzled with rich chocolate from The Waffle Diaries, Mumbai",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Waffle Diaries | Fresh Waffles in Mumbai",
    description:
      "A Little Happiness in Every Bite. Freshly baked waffles delivered in Mumbai only.",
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
  // Structured data scoped honestly to our Mumbai cloud kitchen
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FoodEstablishment",
    name: SITE_CONFIG.brandName,
    slogan: SITE_CONFIG.tagline,
    description:
      "Mumbai-based cloud kitchen serving freshly prepared golden Belgian waffles, custom waffles, drinks and shareable boxes.",
    url: SITE_URL,
    logo: `${SITE_URL}/images/logo/logo-horizontal.png`,
    image: OG_IMAGE,
    servesCuisine: ["Waffles", "Desserts", "Beverages"],
    priceRange: "₹₹",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Mumbai",
      addressRegion: "Maharashtra",
      addressCountry: "IN",
    },
    areaServed: {
      "@type": "City",
      name: "Mumbai",
      containedInPlace: {
        "@type": "State",
        name: "Maharashtra",
      },
    },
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
