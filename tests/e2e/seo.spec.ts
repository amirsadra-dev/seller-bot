import { expect, test } from "@playwright/test";

const JSON_LD = 'script[type="application/ld+json"]';

test("homepage exposes canonical, description and JSON-LD", async ({ page }) => {
  await page.goto("/");

  const canonical = await page.locator("link[rel=canonical]").getAttribute("href");
  expect(canonical).toBeTruthy();
  expect(new URL(canonical as string).pathname).toBe("/");

  const description = await page.locator("meta[name=description]").getAttribute("content");
  expect((description ?? "").length).toBeGreaterThan(60);

  const ogTitle = await page.locator("meta[property='og:title']").getAttribute("content");
  expect(ogTitle).toBeTruthy();

  expect(await page.locator(JSON_LD).count()).toBeGreaterThanOrEqual(2);
});

test("each public page has a unique title and canonical URL", async ({ request }) => {
  const paths = ["/", "/about", "/features", "/how-it-works", "/faq", "/contact", "/blog", "/privacy", "/terms"];
  const titles = new Set<string>();

  for (const path of paths) {
    const response = await request.get(path);
    expect(response.status(), path).toBe(200);

    const html = await response.text();
    const title = /<title>([^<]+)<\/title>/.exec(html)?.[1];
    expect(title, path).toBeTruthy();
    titles.add(title as string);

    expect(html, path).toContain(`rel="canonical"`);
  }

  expect(titles.size).toBe(paths.length);
});

test("article page includes BlogPosting structured data", async ({ page }) => {
  await page.goto("/blog");
  await page.locator("article h3 a").first().click();

  await page.waitForURL(/\/blog\/[a-z0-9-]+$/);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();

  const blocks = await page.locator(JSON_LD).allTextContents();
  expect(blocks.some((block) => block.includes("BlogPosting"))).toBe(true);
  expect(blocks.some((block) => block.includes("BreadcrumbList"))).toBe(true);
});

test("robots.txt allows crawling and points to the sitemap", async ({ request }) => {
  const response = await request.get("/robots.txt");
  expect(response.status()).toBe(200);

  const body = await response.text();
  expect(body).toContain("Allow: /");
  expect(body).toContain("Disallow: /api/");
  expect(body).toContain("Sitemap:");
});

test("sitemap.xml lists public pages and published articles only", async ({ request }) => {
  const response = await request.get("/sitemap.xml");
  expect(response.status()).toBe(200);

  const body = await response.text();
  expect(body).toContain("<urlset");
  for (const path of ["/features", "/how-it-works", "/faq", "/blog"]) {
    expect(body).toContain(path);
  }
  expect(body).toContain("/blog/what-is-credit-capacity-transfer");
  expect(body).not.toContain("/api/");
});

test("HTML is rendered on the server without JavaScript", async ({ request }) => {
  const response = await request.get("/features");
  const html = await response.text();

  expect(html).toContain("قابلیت‌هایی که واقعاً در سامانه وجود دارند");
  expect(html).toContain("مدیریت فروشندگان");
});
