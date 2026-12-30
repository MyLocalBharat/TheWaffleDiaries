import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/cart", "/checkout", "/admin"],
    },
    sitemap: "https://wafflediaries.example/sitemap.xml",
    host: "https://wafflediaries.example",
  };
}
