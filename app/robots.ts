import type { MetadataRoute } from "next";

const BASE_URL =
  process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

/**
 * Generates robots.txt to guide search engine crawlers.
 * - Allows all bots to crawl public content
 * - Disallows admin, auth, API, and private routes
 * - Leaves /_next/ open: Google needs its CSS, JS and images to render the pages
 * - Points crawlers to the sitemap
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/admin/",
          "/admin",
          "/api/",
          "/auth/",
          "/newsletter/",
          "/unsubscribe/",
        ],
      },
    ],
    sitemap: `${BASE_URL}/sitemap.xml`,
    host: BASE_URL,
  };
}
