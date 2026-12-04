import { expect, test } from "@playwright/test";

test.describe("homepage", () => {
  test("renders the primary content server-side", async ({ page }) => {
    const response = await page.goto("/");
    expect(response?.status()).toBe(200);

    await expect(
      page.getByRole("heading", {
        level: 1,
        name: /مدیریت هوشمند معاملات امتیاز و تسهیلات بانکی/,
      }),
    ).toBeVisible();

    expect(await page.locator("h1").count()).toBe(1);

    await expect(page.getByText("مدیریت فروشندگان", { exact: false }).first()).toBeVisible();
    await expect(page.getByText("نحوه عملکرد").first()).toBeVisible();
  });

  test("navigates to the features page from the header", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("navigation", { name: "منوی اصلی" }).getByRole("link", { name: "امکانات" }).click();

    await expect(page).toHaveURL(/\/features$/);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("قابلیت");
  });

  test("expands an FAQ entry", async ({ page }) => {
    await page.goto("/faq");

    const firstQuestion = page.locator("details").first();
    await expect(firstQuestion).not.toHaveAttribute("open", "");

    await firstQuestion.locator("summary").click();
    await expect(firstQuestion).toHaveAttribute("open", "");
  });

  test("exposes accessible skip link and landmarks", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("link", { name: "پرش به محتوای اصلی" })).toHaveCount(1);
    await expect(page.locator("main#main-content")).toHaveCount(1);
    await expect(page.getByRole("contentinfo")).toHaveCount(1);
  });
});
