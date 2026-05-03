import type { MetadataRoute } from "next";
import { getAllArticles } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://docs.boxpress.io";
  const articles = getAllArticles();
  return [
    {
      url: base,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    ...articles.map((a) => ({
      url: `${base}/docs/${a.slug.join("/")}`,
      lastModified: a.frontmatter.lastUpdated
        ? new Date(a.frontmatter.lastUpdated)
        : new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
