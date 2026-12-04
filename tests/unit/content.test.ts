import { describe, expect, it } from "vitest";

import {
  getPublishedPost,
  listCategories,
  listPublishedPostSlugs,
  listPublishedPosts,
  blogPosts,
} from "@/content/blog";
import { listFeatures, listWorkflowSteps } from "@/content/features";
import { listFaqs } from "@/content/faq";
import { getNavigation } from "@/content/navigation";
import {
  getPage,
  getPageSlugs,
  getRequiredPage,
  pageMetadata,
} from "@/content/pages";
import { getSiteSettings, resolvePrimaryCta } from "@/content/site";

const PUBLIC_PATHS = new Set([
  "/",
  "/about",
  "/features",
  "/how-it-works",
  "/faq",
  "/contact",
  "/blog",
  "/privacy",
  "/terms",
]);

describe("pages", () => {
  it("provides every public page", () => {
    expect(getPageSlugs().sort()).toEqual(
      ["about", "blog", "contact", "faq", "features", "home", "how-it-works", "privacy", "terms"].sort(),
    );
  });

  it("gives every page a unique title, description and canonical", () => {
    const titles = new Set<string>();
    const canonicals = new Set<string>();

    for (const slug of getPageSlugs()) {
      const page = getRequiredPage(slug);
      expect(page.title.length).toBeGreaterThan(2);
      expect(page.seoDescription?.length ?? 0).toBeGreaterThan(40);
      expect(page.sections.length).toBeGreaterThan(0);
      titles.add(page.seoTitle ?? page.title);
      canonicals.add(page.canonicalPath ?? "");
    }

    expect(titles.size).toBe(getPageSlugs().length);
    expect(canonicals.size).toBe(getPageSlugs().length);
  });

  it("has unique section keys inside each page", () => {
    for (const slug of getPageSlugs()) {
      const keys = getRequiredPage(slug).sections.map((section) => section.key);
      expect(new Set(keys).size, slug).toBe(keys.length);
    }
  });

  it("returns null for unknown pages", () => {
    expect(getPage("nope")).toBeNull();
  });

  it("builds metadata with a canonical URL for each page", () => {
    const metadata = pageMetadata({ slug: "faq", path: "/faq", fallbackTitle: "x" });
    expect(metadata.alternates?.canonical).toBe("http://localhost:3000/faq");
    expect(metadata.openGraph?.locale).toBe("fa_IR");
  });
});

describe("navigation", () => {
  it("links only to existing public pages", () => {
    for (const location of ["HEADER", "FOOTER"] as const) {
      const links = getNavigation(location);
      expect(links.length).toBeGreaterThan(3);
      for (const link of links) {
        expect(PUBLIC_PATHS.has(link.href), `${location}: ${link.href}`).toBe(true);
      }
    }
  });
});

describe("features and workflow", () => {
  it("returns ordered feature cards without duplicate keys", () => {
    const features = listFeatures();
    expect(features.length).toBeGreaterThanOrEqual(6);
    expect(new Set(features.map((feature) => feature.key)).size).toBe(features.length);
    expect(features.every((feature) => feature.title && feature.description)).toBe(true);
  });

  it("returns workflow steps in numeric order", () => {
    const steps = listWorkflowSteps();
    expect(steps.length).toBeGreaterThanOrEqual(4);
    const numbers = steps.map((step) => step.number);
    expect([...numbers].sort((a, b) => a - b)).toEqual(numbers);
  });
});

describe("faq", () => {
  it("has answers and a homepage subset", () => {
    const all = listFaqs();
    const homepage = listFaqs({ homepageOnly: true });

    expect(all.length).toBeGreaterThan(4);
    expect(homepage.length).toBeLessThanOrEqual(all.length);
    expect(all.every((faq) => faq.question.endsWith("؟") && faq.answer.length > 30)).toBe(true);
  });
});

describe("blog", () => {
  it("lists only published posts with unique slugs, newest first", () => {
    const posts = listPublishedPosts();
    expect(posts.length).toBe(listPublishedPostSlugs().length);
    expect(new Set(posts.map((post) => post.slug)).size).toBe(posts.length);

    for (const post of posts) {
      expect(blogPosts.find((entry) => entry.slug === post.slug)?.published).toBe(true);
      expect(post.excerpt.length).toBeGreaterThan(40);
      expect(post.readingMinutes).toBeGreaterThanOrEqual(1);
    }

    const dates = posts.map((post) => post.publishedAt?.getTime() ?? 0);
    expect([...dates].sort((a, b) => b - a)).toEqual(dates);
  });

  it("loads Markdown bodies from disk", () => {
    for (const slug of listPublishedPostSlugs().map((post) => post.slug)) {
      const post = getPublishedPost(slug);
      expect(post, slug).not.toBeNull();
      expect(post?.content.length ?? 0).toBeGreaterThan(500);
      expect(post?.content.startsWith("##")).toBe(true);
    }
  });

  it("returns null for unknown or unpublished slugs", () => {
    expect(getPublishedPost("does-not-exist")).toBeNull();
    expect(getPublishedPost("")).toBeNull();
  });

  it("counts posts per category", () => {
    const categories = listCategories();
    const total = categories.reduce((sum, category) => sum + category.postCount, 0);
    expect(total).toBe(listPublishedPosts().length);
  });
});

describe("site settings", () => {
  it("has an honest fallback CTA when no bot URL is configured", () => {
    const settings = getSiteSettings();
    const cta = resolvePrimaryCta({ ...settings.cta, botUrl: null });

    expect(cta.href).toBe("/contact");
    expect(cta.external).toBe(false);
  });

  it("points the CTA at the bot only when a valid URL is configured", () => {
    const settings = getSiteSettings();
    const cta = resolvePrimaryCta({ ...settings.cta, botUrl: "https://example.com/bot" });

    expect(cta.href).toBe("https://example.com/bot");
    expect(cta.external).toBe(true);
  });
});
