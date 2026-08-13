import type { MetadataRoute } from "next";
import { TOPICS } from "@/content/topics";
import { SITE } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = ["", "/research", "/privacy", "/terms", "/login", "/register"];
  const now = new Date();
  return [
    ...staticPaths.map((path) => ({
      url: `${SITE.url}${path || "/"}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: path === "" ? 1 : 0.6,
    })),
    ...TOPICS.map((topic) => ({
      url: `${SITE.url}/${topic.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
