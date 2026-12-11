import { chromium } from "@playwright/test";
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const baseURL = process.env.UI_AUDIT_BASE_URL ?? "http://localhost:3000";
const outputDirectory = process.env.UI_AUDIT_OUTPUT_DIR ?? join(process.cwd(), "docs/design/screenshots/audit");
const routes = [
  "/", "/about", "/services", "/services/commercial-refrigeration",
  "/services/industrial-refrigeration", "/services/cold-room-solutions",
  "/services/installation", "/services/maintenance", "/services/energy-efficiency",
  "/industries", "/projects", "/projects/chilled-process-skid-brief",
  "/projects/multi-rack-cold-storage-brief", "/projects/modular-cold-room-monoblock-brief",
  "/insights", "/insights/superheat-and-compressor-longevity",
  "/insights/condenser-fouling-and-head-pressure", "/insights/cold-room-envelope-integrity",
  "/careers", "/contact", "/request-a-quote", "/privacy-policy", "/cookie-policy", "/terms",
];
const viewports = [2560, 1920, 1440, 1280, 1024, 768, 430, 390, 360];
const slug = (route) => route === "/" ? "home" : route.slice(1).replaceAll("/", "-");

await mkdir(outputDirectory, { recursive: true });
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.addInitScript(() => {
  localStorage.setItem("shacoolease_cookie_consent_v1", JSON.stringify({ choice: "essential" }));
});
const runtimeErrors = [];
page.on("pageerror", (error) => runtimeErrors.push(error.message));
page.on("console", (message) => {
  if (message.type() === "error") runtimeErrors.push(message.text());
});

const results = [];
for (const route of routes) {
  await page.setViewportSize({ width: 1440, height: 900 });
  const response = await page.goto(`${baseURL}${route}`, { waitUntil: "networkidle" });
  await page.locator("main").waitFor({ state: "visible" });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: join(outputDirectory, `desktop-${slug(route)}.png`) });

  const pageInfo = await page.evaluate(() => {
    const sections = [...document.querySelectorAll("main section")];
    return {
      title: document.title,
      h1: document.querySelector("main h1")?.innerText.trim() ?? "",
      h2: [...document.querySelectorAll("main h2")].map((node) => node.innerText.trim()).filter(Boolean),
      sections: sections.map((section) => {
        const rect = section.getBoundingClientRect();
        const heading = section.querySelector("h2, h3");
        return {
          label: section.getAttribute("aria-label") ?? heading?.textContent?.trim() ?? section.id ?? "unlabelled section",
          x: Math.round(rect.x),
          width: Math.round(rect.width),
          height: Math.round(rect.height),
        };
      }),
      brokenImages: [...document.images]
        .filter((image) => image.complete && image.naturalWidth === 0)
        .map((image) => image.getAttribute("src")),
    };
  });

  const viewportResults = [];
  for (const width of viewports) {
    const height = width === 768 ? 1024 : width <= 430 ? 844 : width === 1024 ? 768 : 900;
    await page.setViewportSize({ width, height });
    const layout = await page.evaluate(() => ({
      viewport: window.innerWidth,
      document: document.documentElement.clientWidth,
      scroll: document.documentElement.scrollWidth,
    }));
    viewportResults.push({ width, overflow: layout.scroll > layout.document + 1, ...layout });
  }

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(`${baseURL}${route}`, { waitUntil: "networkidle" });
  await page.locator("main").waitFor({ state: "visible" });
  await page.screenshot({ path: join(outputDirectory, `mobile-${slug(route)}.png`) });

  results.push({ route, status: response?.status() ?? null, ...pageInfo, viewports: viewportResults });
}

await writeFile(
  join(outputDirectory, "route-audit.json"),
  JSON.stringify({ baseURL, viewports, runtimeErrors, routes: results }, null, 2),
);
await browser.close();
process.stdout.write(JSON.stringify({
  routes: results.length,
  non200: results.filter((result) => result.status !== 200).map((result) => result.route),
  brokenImages: results.flatMap((result) => result.brokenImages.map((src) => `${result.route}: ${src}`)),
  overflow: results.flatMap((result) => result.viewports.filter((viewport) => viewport.overflow).map((viewport) => `${result.route} @ ${viewport.width}px`)),
  runtimeErrors,
}, null, 2));
