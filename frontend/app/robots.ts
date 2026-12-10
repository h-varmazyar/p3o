import type { MetadataRoute } from "next"

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/dashboard/", "/_next/", "/private/"],
      },
    ],
    sitemap: "https://p3o.ir/sitemap.xml",
    host: "https://p3o.ir",
  }
}
