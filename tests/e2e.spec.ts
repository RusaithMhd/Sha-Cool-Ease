import { expect, test } from "@playwright/test";

const ROUTES_TO_VERIFY = [
  "/", "/about", "/services",
  "/services/commercial-refrigeration", "/services/industrial-refrigeration",
  "/services/cold-room-solutions", "/services/installation",
  "/services/maintenance", "/services/energy-efficiency", "/industries",
  "/projects", "/projects/chilled-process-skid-brief",
  "/projects/multi-rack-cold-storage-brief", "/projects/modular-cold-room-monoblock-brief",
  "/insights", "/insights/superheat-and-compressor-longevity",
  "/insights/condenser-fouling-and-head-pressure", "/insights/cold-room-envelope-integrity",
  "/careers", "/contact", "/request-a-quote", "/privacy-policy",
  "/cookie-policy", "/terms",
];

test("all published routes return successfully", async ({ page }) => {
  const runtimeErrors: string[] = [];
  page.on("pageerror", (error) => runtimeErrors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") runtimeErrors.push(message.text());
  });

  for (const route of ROUTES_TO_VERIFY) {
    const response = await page.goto(route, { waitUntil: "domcontentloaded" });
    expect(response?.status(), `${route} should return 200`).toBe(200);
    await expect(page.locator("main")).toBeVisible();
  }
  expect(runtimeErrors).toEqual([]);
});

test("custom 404 renders with the expected response", async ({ page }) => {
  const response = await page.goto("/non-existent-engineering-route");
  expect(response?.status()).toBe(404);
  await expect(page.locator("main")).toContainText(/signal lost/i);
});

test("responsive layouts stay within the viewport", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "desktop", "Run breakpoint sweep once on desktop");
  for (const [width, height] of [
    [390, 844], [768, 1024], [1024, 768], [1280, 720],
    [1440, 900], [1920, 1080], [2560, 1440],
  ]) {
    await page.setViewportSize({ width, height });
    for (const route of ["/", "/services", "/industries", "/request-a-quote"]) {
      await page.goto(route, { waitUntil: "domcontentloaded" });
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 2);
      expect(overflow, `${route} at ${width}x${height} should not overflow horizontally`).toBe(false);
    }
  }
});

test("service and industry selectors update their detail panels", async ({ page }) => {
  await page.goto("/services");
  await page.getByRole("button", { name: /Industrial Refrigeration/ }).click();
  await expect(page.getByRole("heading", { name: "Industrial Refrigeration" }).last()).toBeVisible();
  await expect(page.getByRole("link", { name: /View service details/ })).toHaveAttribute("href", "/services/industrial-refrigeration");

  await page.goto("/industries");
  await page.getByRole("button", { name: /Healthcare/ }).click();
  await expect(page.getByRole("heading", { name: /Healthcare/ }).last()).toBeVisible();
});

test("home process, cycle and sequence controls remain usable", async ({ page }) => {
  await page.goto("/");
  const process = page.getByRole("group", { name: "Engineering process stages" });
  await process.getByRole("button", { name: /Commissioning/ }).click();
  await expect(process.getByRole("button", { name: /Commissioning/ })).toHaveAttribute("aria-pressed", "true");

  const cycle = page.locator("#science-of-cooling");
  await cycle.getByRole("button", { name: /Heat Rejection/ }).click();
  await expect(cycle).toContainText("Heat leaves the system.");
  await cycle.getByRole("button", { name: /Next/ }).click();
  await expect(cycle).toContainText("A controlled restriction lowers pressure.");

  const sequence = page.locator("#compressor-experience");
  await sequence.scrollIntoViewIfNeeded();
  await expect(sequence.locator("canvas")).toBeVisible();
  await expect(sequence).toContainText("Frame");
  await sequence.getByRole("tab", { name: /Internals/ }).click();
  await expect(sequence).toContainText("Inside the compression core");
});

test("quote form validation works without submitting an enquiry", async ({ page }) => {
  await page.goto("/request-a-quote");
  const continueButton = page.getByRole("button", { name: "Continue" });
  await continueButton.click();
  await expect(page.locator("main")).toContainText(/required|enter|valid/i);
});
