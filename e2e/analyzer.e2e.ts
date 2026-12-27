import type { Page } from "@playwright/test";
import { expect, open, ready, test } from "./fixtures";

/** A page is settled when React controls it and its stylesheet is applied. */
async function settled(page: Page) {
  await page.waitForFunction(
    () =>
      document.readyState === "complete" &&
      [...document.querySelectorAll("link[rel=stylesheet]")].every(
        (link) => (link as HTMLLinkElement).sheet,
      ),
  );
  await ready(page);
}

const STORAGE_KEY = "realestate-own-listings";
const stats = (page: Page, name: string) => page.getByRole("list", { name: `${name} at a glance` });
const ledger = (page: Page, label: string) => page.getByText(label, { exact: true }).locator("..");
const row = (page: Page, name: string) => page.getByRole("button", { name: name });

async function addListing(
  page: Page,
  values: { name: string; price: string; rent: string; area: string },
) {
  await page.getByRole("button", { name: "Add your listing" }).click();
  await page.getByLabel("Name").fill(values.name);
  await page.getByLabel("Asking price, ฿").fill(values.price);
  await page.getByLabel("Monthly rent, ฿").fill(values.rent);
  await page.getByLabel("Floor area, m²").fill(values.area);
  await page.getByRole("button", { name: "Add listing", exact: true }).click();
}

test("the numbers for each sample listing match a hand calculation", async ({ page }) => {
  await open(page);
  // North Pier: rent 18,500 x 12 = 222,000 a year; 222,000 / 3,250,000 = 6.83%;
  // 30% down = 975,000; 975,000 / 222,000 = 4.39 -> 4.4 years.
  const river = stats(page, "North Pier Residence");
  await expect(river).toContainText("฿3,250,000");
  await expect(river).toContainText("฿18,500");
  await expect(river).toContainText("6.83%");
  await expect(river).toContainText("4.4yrs");
  await expect(ledger(page, "Initial cash")).toContainText("฿975,000");
  await expect(ledger(page, "Annual gross rent")).toContainText("฿222,000");

  // Soi Pradu House: 24,000 x 12 = 288,000; 288,000 / 4,890,000 = 5.89%; 30% = 1,467,000; /288,000 = 5.09 -> 5.1.
  await row(page, "Soi Pradu House").click();
  await expect(stats(page, "Soi Pradu House")).toContainText("5.89%");
  await expect(stats(page, "Soi Pradu House")).toContainText("5.1yrs");
  await expect(ledger(page, "Initial cash")).toContainText("฿1,467,000");
  // Station Room 08: 168,000 / 2,190,000 = 7.67%; 657,000 / 168,000 = 3.91 -> 3.9.
  await row(page, "Station Room 08").click();
  await expect(stats(page, "Station Room 08")).toContainText("7.67%");
  await expect(stats(page, "Station Room 08")).toContainText("3.9yrs");
  // Market Court: 432,000 / 6,750,000 = 6.40%; 2,025,000 / 432,000 = 4.69 -> 4.7.
  await row(page, "Market Court").click();
  await expect(stats(page, "Market Court")).toContainText("6.40%");
  await expect(stats(page, "Market Court")).toContainText("4.7yrs");
  await expect(row(page, "Market Court")).toHaveAttribute("aria-pressed", "true");
  await expect(row(page, "North Pier Residence")).toHaveAttribute("aria-pressed", "false");
  await settled(page);
});

test("the down payment slider and the number box move cash and payback together", async ({
  page,
}) => {
  await open(page);
  // One keyboard step: 30% -> 31% of 3,250,000 = 1,007,500; / 222,000 = 4.54 -> 4.5.
  await page.getByRole("slider", { name: "Share of the price paid up front" }).focus();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByText("31%", { exact: true })).toBeVisible();
  await expect(ledger(page, "Initial cash")).toContainText("฿1,007,500");
  await expect(stats(page, "North Pier Residence")).toContainText("4.5yrs");

  const box = page.getByLabel("Or type it, %");
  // 50% -> 1,625,000 / 222,000 = 7.32 -> 7.3.
  await box.fill("50");
  await expect(ledger(page, "Initial cash")).toContainText("฿1,625,000");
  await expect(stats(page, "North Pier Residence")).toContainText("7.3yrs");
  // Below the lowest: raised to 10% -> 325,000 / 222,000 = 1.46 -> 1.5.
  await box.fill("5");
  await box.press("Enter");
  await expect(page.getByText("Raised to 10%, the lowest this tool takes.")).toBeVisible();
  await expect(ledger(page, "Initial cash")).toContainText("฿325,000");
  await expect(stats(page, "North Pier Residence")).toContainText("1.5yrs");
  // Above the highest: lowered to 80% -> 2,600,000 / 222,000 = 11.71 -> 11.7.
  await box.fill("90");
  await box.press("Tab");
  await expect(page.getByText("Lowered to 80%, the highest this tool takes.")).toBeVisible();
  await expect(stats(page, "North Pier Residence")).toContainText("11.7yrs");
  // A part of a percent is rounded: 45.5 -> 46% -> 1,495,000 / 222,000 = 6.73 -> 6.7.
  await box.fill("45.5");
  await box.press("Enter");
  await expect(page.getByText("Rounded to 46%, a whole percent.")).toBeVisible();
  await expect(stats(page, "North Pier Residence")).toContainText("6.7yrs");
  // Moving the slider clears the note.
  await page.getByRole("slider", { name: "Share of the price paid up front" }).focus();
  await page.keyboard.press("ArrowLeft");
  await expect(page.getByText("Rounded to 46%, a whole percent.")).toHaveCount(0);
  await settled(page);
});

test("add your own listing by keyboard: figures are exact, saved, then removed", async ({
  page,
}) => {
  await open(page);
  await page.getByRole("button", { name: "Add your listing" }).focus();
  await page.keyboard.press("Enter");
  await expect(page.getByLabel("Name")).toBeFocused();
  await page.keyboard.type("Ari Test");
  await page.keyboard.press("Tab");
  await page.keyboard.type("3,500,000");
  await page.keyboard.press("Tab");
  await page.keyboard.type("17,000");
  await page.keyboard.press("Tab");
  await page.keyboard.type("35");
  await page.keyboard.press("Enter");
  // 17,000 x 12 = 204,000; 204,000 / 3,500,000 = 5.83%; the row rounds to 5.8%.
  const own = stats(page, "Ari Test");
  await expect(own).toContainText("฿3,500,000");
  await expect(own).toContainText("฿17,000");
  await expect(own).toContainText("35 m²");
  await expect(own).toContainText("5.83%");
  await expect(row(page, "Ari Test")).toContainText("5.8%");
  await expect(page.getByText("Your figures")).toBeVisible();
  await expect(page.getByRole("button", { name: "Add your listing" })).toBeFocused();
  // 20% down = 700,000; 700,000 / 204,000 = 3.43 -> 3.4.
  await page.getByLabel("Or type it, %").fill("20");
  await expect(ledger(page, "Initial cash")).toContainText("฿700,000");
  await expect(own).toContainText("3.4yrs");

  await page.reload();
  await settled(page);
  await expect(row(page, "Ari Test")).toBeVisible();
  await row(page, "Ari Test").click();
  await expect(stats(page, "Ari Test")).toContainText("5.83%");

  await page.getByRole("button", { name: "Remove this listing" }).click();
  await expect(row(page, "Ari Test")).toHaveCount(0);
  await expect(stats(page, "North Pier Residence")).toBeVisible();
  await page.reload();
  await settled(page);
  await expect(row(page, "Ari Test")).toHaveCount(0);
  await expect(page.getByText("No listings of your own yet.")).toBeVisible();
});

test("wrong or empty input is explained and nothing is added", async ({ page }) => {
  await open(page);
  await page.getByRole("button", { name: "Add your listing" }).click();
  await page.getByRole("button", { name: "Add listing", exact: true }).click();
  await expect(page.getByText("Enter a name, such as the building or street.")).toBeVisible();
  await expect(page.getByText("Enter the asking price in baht.")).toBeVisible();
  await expect(page.getByText("Enter the monthly rent in baht.")).toBeVisible();
  await expect(page.getByText("Enter the floor area in m².")).toBeVisible();
  await expect(page.getByLabel("Name")).toBeFocused();
  await expect(page.getByLabel("Name")).toHaveAttribute("aria-invalid", "true");

  await page.getByLabel("Name").fill("Typo Flat");
  await page.getByLabel("Asking price, ฿").fill("3,25");
  await page.getByLabel("Monthly rent, ฿").fill("100,000");
  await page.getByLabel("Floor area, m²").fill("35,5");
  await page.getByRole("button", { name: "Add listing", exact: true }).click();
  await expect(page.getByText("Enter a price of at least ฿100,000, digits only.")).toBeVisible();
  await expect(
    page.getByText("Enter an area between 1 and 10,000 m², with a dot for decimals."),
  ).toBeVisible();

  await page.getByLabel("Asking price, ฿").fill("1,000,000");
  await page.getByLabel("Floor area, m²").fill("35.5");
  await page.getByRole("button", { name: "Add listing", exact: true }).click();
  await expect(
    page.getByText("A year of rent is above the price; check both figures."),
  ).toBeVisible();
  await expect(row(page, "Typo Flat")).toHaveCount(0);
  await page.getByRole("button", { name: "Cancel" }).click();
  await expect(page.getByRole("button", { name: "Add your listing" })).toBeFocused();
  await expect(page.getByRole("button", { name: /^(?!Add)/ })).not.toHaveCount(0);
  await settled(page);
});

test("damaged saved data is ignored; a full browser store is reported", async ({ page }) => {
  await page.addInitScript((key) => {
    if (!sessionStorage.getItem("seeded")) {
      sessionStorage.setItem("seeded", "1");
      localStorage.setItem(
        key,
        JSON.stringify([
          { id: "a", name: "Kept House", price: 3000000, rent: 15000, area: 30 },
          { id: 1, name: "Bad id" },
          { id: "b", name: "Zero", price: 0, rent: 1, area: 1 },
        ]),
      );
    }
  }, STORAGE_KEY);
  await open(page);
  await expect(row(page, "Kept House")).toBeVisible();
  await expect(row(page, "Zero")).toHaveCount(0);
  await expect(page.getByRole("list", { name: "North Pier Residence at a glance" })).toBeVisible();

  await page.evaluate((key) => localStorage.setItem(key, "{broken"), STORAGE_KEY);
  await page.reload();
  await settled(page);
  await expect(row(page, "Kept House")).toHaveCount(0);
  await expect(stats(page, "North Pier Residence")).toContainText("6.83%");

  await page.evaluate(() => {
    Storage.prototype.setItem = () => {
      throw new DOMException("full", "QuotaExceededError");
    };
  });
  await addListing(page, { name: "Unsaved Loft", price: "2,000,000", rent: "10,000", area: "30" });
  // 120,000 / 2,000,000 = 6.00%: it works for this visit.
  await expect(stats(page, "Unsaved Loft")).toContainText("6.00%");
  await expect(
    page.getByText(
      "This browser would not save your listings, so they last only until you leave the page.",
    ),
  ).toBeVisible();
  await settled(page);
});

test("a second tab sees what the first saved", async ({ page, context }) => {
  await open(page);
  const other = await context.newPage();
  await open(other);
  await addListing(page, { name: "Shared Flat", price: "4,000,000", rent: "20,000", area: "40" });
  await expect(row(page, "Shared Flat")).toBeVisible();
  await expect(row(other, "Shared Flat")).toBeVisible();
  await other.close();
  await settled(page);
});

test("security headers, and a real 404 page", async ({ request }) => {
  const home = await request.get("/");
  expect(home.headers()).toMatchObject({
    "x-content-type-options": "nosniff",
    "referrer-policy": "strict-origin-when-cross-origin",
  });
  expect(home.headers()["content-security-policy"]).toBe(
    "frame-ancestors 'self' https://bookchaowalit.com https://*.bookchaowalit.com",
  );
  const missing = await request.get("/no-such-page");
  expect(missing.status()).toBe(404);
  expect(await missing.text()).toContain("<h1");
});
