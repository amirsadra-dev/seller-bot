import { expect, test } from "@playwright/test";

test.describe("blog", () => {
  test("lists published articles", async ({ page }) => {
    await page.goto("/blog");

    const cards = page.locator("article");
    await expect(cards.first()).toBeVisible();
    expect(await cards.count()).toBeGreaterThanOrEqual(1);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });

  test("opens an article and renders its body", async ({ page }) => {
    await page.goto("/blog");

    const firstLink = page.locator("article h3 a").first();
    await firstLink.click();

    await expect(page).toHaveURL(/\/blog\/[a-z0-9-]+$/);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();

    const body = await page.locator("article").first().innerText();
    expect(body.length).toBeGreaterThan(400);
    expect(await page.locator("h2").count()).toBeGreaterThanOrEqual(1);
  });

  test("returns 404 for unknown articles", async ({ page }) => {
    const response = await page.goto("/blog/this-article-does-not-exist");
    expect(response?.status()).toBe(404);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });

  test("filters by category without leaving the page", async ({ page }) => {
    await page.goto("/blog");

    const total = await page.locator("article").count();
    await page.getByRole("button", { name: /کنترل و مستندات/ }).click();

    await expect(page.locator("article").first()).toBeVisible();
    expect(await page.locator("article").count()).toBeLessThan(total);
  });
});
