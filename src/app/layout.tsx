import type { Metadata, Viewport } from "next";
import { Leckerli_One, Nunito, Caveat } from "next/font/google";
import "./globals.css";
import { ClientProviders } from "@/components/layout/ClientProviders";
import { SITE_CONFIG } from "@/data/links";

const leckerliOne = Leckerli_One({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-leckerli",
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

const SITE_URL = "https://wafflediaries.example";

export const viewport: Viewport = {
  themeColor: "#552014",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "The Waffle Diaries | Freshly Made Waffles in Mumbai",
    template: "%s | The Waffle Diaries",
  },
  description:
    "Golden, crispy Belgian-style waffles, loaded chocolate creations, drinks and shareable dessert boxes in Mumbai. A Little Happiness in Every Bite.",
  keywords: [
    "The Waffle Diaries",
    "waffles Mumbai",
    "Belgian waffles",
    "chocolate waffle",
    "build your waffle",
    "dessert cloud kitchen Mumbai",
    "waffle boxes",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "The Waffle Diaries — A Little Happiness in Every Bite.",
    description:
      "Explore golden, crispy waffles layered with chocolate, crunch and fruity toppings. Customise your own waffle and order on WhatsApp.",
    type: "website",
    locale: "en_IN",
    siteName: SITE_CONFIG.brandName,
    url: SITE_URL,
    images: [
      {
        url: "https://images.unsplash.com/photo-1613483515012-8879be29b578?auto=format&fit=crop&w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "Golden Belgian waffle drizzled with rich chocolate from The Waffle Diaries",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Waffle Diaries | Freshly Made Waffles in Mumbai",
    description: "A Little Happiness in Every Bite. Explore our menu and build your own waffle.",
    images: [
      "https://images.unsplash.com/photo-1613483515012-8879be29b578?auto=format&fit=crop&w=1200&q=80",
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Honest brand JSON-LD (no invented ratings, reviews, phone or street address)
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_CONFIG.brandName,
    slogan: SITE_CONFIG.tagline,
    url: SITE_URL,
    logo: `${SITE_URL}/images/logo/logo-horizontal.png`,
    areaServed: "Mumbai, Maharashtra, India",
  };

  return (
    <html
      lang="en-IN"
      className={`${leckerliOne.variable} ${nunito.variable} ${caveat.variable}`}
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
