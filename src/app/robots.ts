import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/sarathy-admin"],
    },
    sitemap: "https://sarathy.me/sitemap.xml",
  };
}
