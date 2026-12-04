import { expect, test } from "@playwright/test";

test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });

test.describe("mobile navigation", () => {
  test("opens the sheet and navigates", async ({ page }) => {
    await page.goto("/");

    await page.getByRole("button", { name: "باز کردن منو" }).click();

    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();

    await dialog
      .getByRole("navigation", { name: "منوی موبایل" })
      .getByRole("link", { name: "مقالات" })
      .click();

    await expect(page).toHaveURL(/\/blog$/);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });

  test("closes with the close button", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "باز کردن منو" }).click();
    await expect(page.getByRole("dialog")).toBeVisible();

    await page.getByRole("button", { name: "بستن منو" }).click();
    await expect(page.getByRole("dialog")).toHaveCount(0);
  });

  test("keeps content within the viewport width", async ({ page }) => {
    await page.goto("/");
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(1);
  });
});
