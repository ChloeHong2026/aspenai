import type { MetadataRoute } from "next";

export const dynamic = "force-static";

// All routes in this staging build are excluded from search indexing.
export default function sitemap(): MetadataRoute.Sitemap {
  return [];
}
