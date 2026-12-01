import type { MetadataRoute } from "next";
import { pages, site } from "@/content/site";

const priority: Record<string, number> = { "/": 1, "/work": 0.9, "/work/tailors": 0.8, "/work/finot-verify": 0.7, "/experiments": 0.6, "/finot": 0.6, "/about": 0.8, "/contact": 0.6 };

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    ...Object.values(pages).map((p) => ({
      url: `${site.url}${p.path === "/" ? "/" : p.path}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: priority[p.path] ?? 0.5,
    })),
    { url: `${site.url}${site.cv}`, lastModified: now, changeFrequency: "yearly" as const, priority: 0.4 },
  ];
}
