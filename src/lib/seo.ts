import type { Metadata } from "next";
import { pages, site } from "@/content/site";

type PageKey = keyof typeof pages;

export const absoluteUrl = (path: string) => `${site.url}${path === "/" ? "/" : path}`;

/** Per-page metadata: unique title + description, canonical URL and Open Graph. */
export function pageMetadata(key: PageKey, opts: { ogType?: "website" | "article" | "profile" } = {}): Metadata {
  const page = pages[key];
  const fullTitle = key === "home" ? page.title : `${page.title} | ${site.name}`;
  return {
    title: key === "home" ? { absolute: page.title } : page.title,
    description: page.description,
    alternates: { canonical: page.path },
    openGraph: {
      type: opts.ogType ?? "website",
      url: absoluteUrl(page.path),
      siteName: site.name,
      title: fullTitle,
      description: page.description,
      locale: "en_US",
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: `${site.name} — Software Engineer & Product Builder` }],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description: page.description, images: ["/opengraph-image"] },
  };
}

export const personRef = { "@id": `${site.url}/#person` };

export function breadcrumbs(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
