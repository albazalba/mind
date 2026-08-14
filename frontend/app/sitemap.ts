import type { MetadataRoute } from "next";
import { publicKnowledgePaths } from "@/content/knowledge";
import { SITE, absoluteUrl } from "@/lib/seo";

const TRUST = ["/about", "/editorial", "/methodology", "/disclaimer", "/contact", "/privacy", "/terms"];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date("2026-08-14");
  const staticPaths = ["/", "/research", ...TRUST];
  return [
    ...staticPaths.map((path) => ({
      url: absoluteUrl(path),
      lastModified: now,
      changeFrequency: (path === "/" ? "weekly" : "monthly") as "weekly" | "monthly",
      priority: path === "/" ? 1 : path === "/research" ? 0.8 : 0.5,
    })),
    ...publicKnowledgePaths().map((path) => ({
      url: `${SITE.url}${path}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: path.split("/").filter(Boolean).length === 1 ? 0.85 : 0.7,
    })),
  ];
}
