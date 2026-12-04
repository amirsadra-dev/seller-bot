import type { MetadataRoute } from "next";

import { listPublishedPostSlugs } from "@/content/blog";
import { CONTENT_UPDATED_AT, getPage } from "@/content/pages";
import { getBaseUrl } from "@/lib/seo/metadata";

const PUBLIC_PAGES: Array<{ slug: string; path: string; priority: number }> = [
  { slug: "home", path: "/", priority: 1 },
  { slug: "features", path: "/features", priority: 0.9 },
  { slug: "how-it-works", path: "/how-it-works", priority: 0.9 },
  { slug: "about", path: "/about", priority: 0.7 },
  { slug: "blog", path: "/blog", priority: 0.8 },
  { slug: "faq", path: "/faq", priority: 0.7 },
  { slug: "contact", path: "/contact", priority: 0.7 },
  { slug: "privacy", path: "/privacy", priority: 0.3 },
  { slug: "terms", path: "/terms", priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getBaseUrl();

  const pages: MetadataRoute.Sitemap = PUBLIC_PAGES.filter(
    (page) => getPage(page.slug) && !getPage(page.slug)?.noIndex,
  ).map((page) => ({
    url: `${base}${page.path === "/" ? "" : page.path}`,
    lastModified: CONTENT_UPDATED_AT,
    changeFrequency: page.slug === "home" ? "weekly" : "monthly",
    priority: page.priority,
  }));

  const posts: MetadataRoute.Sitemap = listPublishedPostSlugs().map((post) => ({
    url: `${base}/blog/${post.slug}`,
    lastModified: post.updatedAt,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...pages, ...posts];
}
