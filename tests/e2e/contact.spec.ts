import { expect, test, type Page } from "@playwright/test";

/** A distinct forwarded IP per run avoids the 5-per-hour submission limit. */
test.use({
  extraHTTPHeaders: {
    "x-forwarded-for": `198.51.100.${Math.floor(Math.random() * 200) + 10}`,
  },
});

async function fillForm(page: Page) {
  await page.locator("#name").fill("Test User");
  await page.locator("#phone").fill("09121112233");
  await page.locator("#subject").selectOption({ index: 1 });
  await page.locator("#message").fill("Automated contact form submission.");
  await page.locator("#consent").check();
}

test("shows accessible field errors for an empty submission", async ({ page }) => {
  await page.goto("/contact");
  await page.locator("form button[type=submit]").click();

  await expect(page.locator("form [role=alert]")).toBeVisible();
  await expect(page.locator("#name-error")).toBeVisible();
  await expect(page.locator("#phone-error")).toBeVisible();
  await expect(page.locator("form [role=status]")).toHaveCount(0);
});

test("validates the Iranian mobile number", async ({ page }) => {
  await page.goto("/contact");
  await fillForm(page);
  await page.locator("#phone").fill("12345");
  await page.locator("form button[type=submit]").click();

  await expect(page.locator("#phone-error")).toContainText("موبایل");
});

test("never reports success while no delivery destination is configured", async ({
  page,
}) => {
  await page.goto("/contact");
  await fillForm(page);
  await page.locator("form button[type=submit]").click();

  const alert = page.locator("form [role=alert]");
  await expect(alert).toBeVisible();
  await expect(alert).toContainText("ارسال نشد");
  await expect(page.locator("form [role=status]")).toHaveCount(0);
});
