import type { MetadataRoute } from "next";

const site = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "https://resume-ai-chi-sepia.vercel.app";

export default function robots(): MetadataRoute.Robots {
  return {
    // Private, per-user pages stay out of search results
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/dashboard", "/result/", "/cover-letter/"] },
    sitemap: `${site}/sitemap.xml`,
  };
}
