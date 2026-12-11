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

test("enquiry system executes email, whatsapp, native share, zip package, clipboard and back preservation", async ({
  page,
  context,
}) => {
  const runtimeErrors: string[] = [];
  const apiQuoteRequests: string[] = [];
  page.on("pageerror", (e) => runtimeErrors.push(e.message));
  page.on("request", (req) => {
    if (req.url().includes("/api/quote")) apiQuoteRequests.push(req.url());
  });

  await context.addInitScript(() => {
    window.sessionStorage.setItem("shacoolease_loaded", "1");
    window.localStorage.setItem("shacoolease_cookie_consent", "essential");
    const w = window as unknown as { __clipboardWritten: string[] };
    w.__clipboardWritten = [];
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: {
        writeText: async (text: string) => {
          w.__clipboardWritten.push(text);
        },
      },
    });
  });

  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/request-a-quote", { waitUntil: "networkidle" });

  // Complete Step 1
  await page.fill("#quote-name", "Oliver Smith & Co");
  await page.fill("#quote-company", "ColdChain UK Ltd");
  await page.fill("#quote-email", "oliver@coldchain.co.uk");
  await page.fill("#quote-telephone", "07495 786293");
  await page.locator("#quote-telephone").blur();
  await page.getByRole("button", { name: "Continue" }).click();

  // Complete Step 2
  await page.locator("#quote-location").waitFor({ state: "visible" });
  await page.fill("#quote-location", "Birmingham B1");
  await page.fill("#quote-description", "Sub-zero cold store (-22°C).\nInclude heat recovery.");
  await page.locator("#quote-description").blur();
  await page.getByRole("button", { name: "Continue" }).click();

  // Step 3: attach PDF + CAD (.dwg)
  await page.locator("#quote-file").waitFor({ state: "attached" });
  await page.locator("#quote-file").setInputFiles([
    { name: "plant-layout.pdf", mimeType: "application/pdf", buffer: Buffer.from("%PDF-1.4 test") },
    { name: "coldroom-cad.dwg", mimeType: "application/octet-stream", buffer: Buffer.from("AC1027 DWG") },
  ]);

  // TEST 06: Native share hidden on unsupported desktop
  await expect(page.getByRole("button", { name: "Share enquiry with documents" })).toBeHidden();

  // TEST 12: Missing privacy consent blocks communication & clipboard actions
  await page.getByRole("button", { name: /Send via Email/i }).click();
  await expect(page.locator("form")).toContainText(/privacy acknowledgement/i);

  // Accept privacy consent -> real anchors become active
  await page.locator("form input[type='checkbox']").check();

  // TEST 01 & 02: Email mailto anchor URL and content
  const emailLink = page.locator("form a[href^='mailto:sales@shacoolease.co.uk']");
  await expect(emailLink).toBeVisible();
  const mailtoHref = (await emailLink.getAttribute("href")) || "";
  expect(mailtoHref).toContain("mailto:sales@shacoolease.co.uk?subject=");
  const decodedMailto = decodeURIComponent(mailtoHref);
  expect(decodedMailto).toContain("Oliver Smith & Co");
  expect(decodedMailto).toContain("Birmingham B1");
  expect(decodedMailto).toContain("-22°C");
  expect(decodedMailto).toContain("plant-layout.pdf");
  expect(decodedMailto).toContain("coldroom-cad.dwg");

  // TEST 03 & 04: WhatsApp anchor URL and content
  const waLink = page.locator("a[href^='https://wa.me/447495786293?text=']");
  await expect(waLink).toBeVisible();
  const waHref = (await waLink.getAttribute("href")) || "";
  const decodedWa = decodeURIComponent(waHref.split("?text=")[1] || "");
  expect(decodedWa).toContain("ColdChain UK Ltd");
  expect(decodedWa).toContain("Sub-zero cold store (-22°C).\nInclude heat recovery.");

  // TEST 07 & 08: Download ZIP archive and verify contents via fflate
  const [download] = await Promise.all([
    page.waitForEvent("download"),
    page.getByRole("button", { name: /Download enquiry package/i }).click(),
  ]);
  expect(download.suggestedFilename()).toMatch(/^SHA-CoolEase-Enquiry-\d{8}\.zip$/);
  const zipPath = await download.path();
  expect(zipPath).toBeTruthy();
  const { unzipSync, strFromU8 } = await import("fflate");
  const fs = await import("fs");
  const unzipped = unzipSync(new Uint8Array(fs.readFileSync(zipPath!)));
  expect(Object.keys(unzipped)).toEqual([
    "01-Enquiry-Summary.txt",
    "Supporting-Documents/plant-layout.pdf",
    "Supporting-Documents/coldroom-cad.dwg",
  ]);
  expect(strFromU8(unzipped["01-Enquiry-Summary.txt"])).toContain("Oliver Smith & Co");
  expect(strFromU8(unzipped["Supporting-Documents/plant-layout.pdf"])).toBe("%PDF-1.4 test");
  expect(strFromU8(unzipped["Supporting-Documents/coldroom-cad.dwg"])).toBe("AC1027 DWG");

  // TEST 09: Clipboard copies formatted enquiry
  await page.getByRole("button", { name: /Copy enquiry/i }).click();
  await expect(page.locator("form")).toContainText("Enquiry copied");
  const copiedList = await page.evaluate(() => (window as unknown as { __clipboardWritten: string[] }).__clipboardWritten);
  expect(copiedList[0]).toContain("ColdChain UK Ltd");

  // TEST 10: Back preserves form values and selected files across steps
  await page.getByRole("button", { name: "Back", exact: true }).click();
  await expect(page.locator("#quote-location")).toHaveValue("Birmingham B1");
  await page.getByRole("button", { name: "Continue" }).click();
  await expect(page.locator("form")).toContainText("plant-layout.pdf");
  await expect(page.locator("form")).toContainText("coldroom-cad.dwg");

  // TEST 13, 14, 15: No /api/quote calls, no runtime errors, no overflow
  expect(apiQuoteRequests).toEqual([]);
  expect(runtimeErrors).toEqual([]);
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
  expect(overflow).toBe(false);
});

test("native file sharing works on supported mobile browser context", async ({ browser }) => {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  await ctx.addInitScript(() => {
    window.sessionStorage.setItem("shacoolease_loaded", "1");
    window.localStorage.setItem("shacoolease_cookie_consent", "essential");
    const w = window as unknown as { __shared: unknown[] };
    w.__shared = [];
    Object.defineProperty(navigator, "canShare", {
      configurable: true,
      value: (data: ShareData) => Boolean(data?.files && data.files.length > 0),
    });
    Object.defineProperty(navigator, "share", {
      configurable: true,
      value: async (data: ShareData) => {
        w.__shared.push({
          title: data.title,
          text: data.text,
          files: (data.files || []).map((f) => f.name),
        });
      },
    });
  });

  const page = await ctx.newPage();
  await page.goto("/request-a-quote", { waitUntil: "networkidle" });

  await page.fill("#quote-name", "Oliver Smith");
  await page.fill("#quote-company", "ColdChain UK Ltd");
  await page.fill("#quote-email", "oliver@coldchain.co.uk");
  await page.fill("#quote-telephone", "07495 786293");
  await page.locator("#quote-telephone").blur();
  await page.getByRole("button", { name: "Continue" }).click();

  await page.locator("#quote-location").waitFor({ state: "visible" });
  await page.fill("#quote-location", "Birmingham B1");
  await page.fill("#quote-description", "Walk-in freezer specification required.");
  await page.locator("#quote-description").blur();
  await page.getByRole("button", { name: "Continue" }).click();

  await page.locator("#quote-file").setInputFiles([
    { name: "site-photo.png", mimeType: "image/png", buffer: Buffer.from("PNGDATA") },
  ]);
  await page.locator("form input[type='checkbox']").check();

  const shareBtn = page.getByRole("button", { name: "Share enquiry with documents" });
  await expect(shareBtn).toBeVisible();
  await shareBtn.click();

  const shared = await page.evaluate(() => (window as unknown as { __shared: Array<{ files: string[]; text: string }> }).__shared);
  expect(shared.length).toBe(1);
  expect(shared[0].files).toEqual(["site-photo.png"]);
  expect(shared[0].text).toContain("Walk-in freezer specification required.");

  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
  expect(overflow).toBe(false);
  await ctx.close();
});
