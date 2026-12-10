import { test, expect } from "@playwright/test";

for (const version of ["a", "b"]) {
  test(`version ${version}: a demo order keeps its reference and total after reload`, async ({
    page,
  }) => {
    await page.goto(`/shop-${version}.html`);
    await page.evaluate(() => localStorage.clear());
    await page.reload();

    if (version === "a") {
      await page.locator('label:has(input[value="M"])').click();
      await page.locator("#quantity").fill("3");
      await expect(page.locator("#summary-total")).toHaveText("$84.00");
      await page.locator("#demo-name").fill("Test Shopper");
      await page.getByRole("button", { name: /Place demo order/ }).click();
    } else {
      await page.locator('label:has(input[value="M"])').click();
      await page.getByRole("button", { name: /Next: quantity/ }).click();
      await page.locator("#quantity").fill("3");
      await page.getByRole("button", { name: /Next: review/ }).click();
      await expect(page.locator("#summary-total")).toHaveText("$84.00");
      await page.locator("#demo-name").fill("Test Shopper");
      await page.getByRole("button", { name: /Place demo order/ }).click();
    }

    const reference = await page
      .locator("#confirmation .reference")
      .innerText();
    expect(reference).toMatch(/^ET-[A-Z0-9]{8}$/);
    await expect(page.locator("#confirmation")).toContainText("$84.00");

    await page.reload();
    await page.goto("/orders.html");
    const row = page.locator("#order-list tr", { hasText: reference });
    await expect(row).toContainText("$84.00");
    const saved = await page.evaluate(() =>
      localStorage.getItem("everthread-demo-orders"),
    );
    expect(saved).not.toContain("Test Shopper");
  });
}

test("negative: invalid quantity shows an error and saves nothing", async ({
  page,
}) => {
  await page.goto("/shop-a.html");
  await page.evaluate(() => localStorage.clear());
  await page.locator('label:has(input[value="L"])').click();
  await page.locator("#demo-name").fill("Test Shopper");
  for (const quantity of ["0", "11", "2.5", ""]) {
    await page.locator("#quantity").fill(quantity);
    await page.getByRole("button", { name: /Place demo order/ }).click();
    await expect(page.locator("#quantity-error")).toBeVisible();
  }
  expect(
    await page.evaluate(() => localStorage.getItem("everthread-demo-orders")),
  ).toBeNull();
});
