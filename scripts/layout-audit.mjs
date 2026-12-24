/**
 * Layout audit. Loads every route against a running dev server at three
 * viewports (desktop, tablet, phone) and fails on the defects that screenshots alone let through:
 *
 *   - horizontal overflow (the body scrolling sideways)
 *   - a non-200 response or a request that 404s
 *   - an uncaught page error
 *   - content that is invisible without JavaScript, which is what a
 *     scroll-reveal library does by default (see docs/DESIGN.md §6)
 *
 * Usage:
 *   npm run dev          # in one terminal
 *   npm run audit:layout # in another
 *
 * Against the production build (what CI does):
 *   npm run build && npm run preview                         # port 3002
 *   AUDIT_BASE_URL=http://127.0.0.1:3002 npm run audit:layout
 *
 * Requires the Playwright browser binary: `npx playwright install chromium`.
 */
import { chromium } from "playwright";

const BASE = process.env.AUDIT_BASE_URL ?? "http://localhost:3001";
const ROUTES = [
  "/",
  "/research",
  "/publications",
  "/team",
  "/gallery",
  "/news",
];
const VIEWPORTS = [
  { label: "desktop", width: 1440, height: 900 },
  { label: "tablet", width: 768, height: 1024 },
  { label: "mobile", width: 390, height: 844 },
];

const failures = [];

function fail(route, viewport, message) {
  failures.push(`${viewport.padEnd(7)} ${route.padEnd(14)} ${message}`);
}

const browser = await chromium.launch();

for (const viewport of VIEWPORTS) {
  const context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    // The reveal animation is disabled under this preference, so the audit
    // measures the settled page rather than a mid-animation frame.
    reducedMotion: "reduce",
  });
  const page = await context.newPage();

  for (const route of ROUTES) {
    const problems = [];
    page.on("pageerror", (error) => problems.push(`page error: ${error.message}`));
    page.on("response", (response) => {
      if (response.status() >= 400) {
        problems.push(`HTTP ${response.status()} ${response.url()}`);
      }
    });

    const response = await page.goto(BASE + route, {
      waitUntil: "networkidle",
      timeout: 30_000,
    });

    if (!response || response.status() !== 200) {
      fail(route, viewport.label, `status ${response?.status() ?? "none"}`);
    }

    const overflow = await page.evaluate(() => {
      const root = document.documentElement;
      if (root.scrollWidth <= root.clientWidth + 1) return null;
      const culprits = [...document.querySelectorAll("body *")]
        .filter((el) => el.getBoundingClientRect().right > root.clientWidth + 1)
        .slice(0, 3)
        .map((el) => `${el.tagName.toLowerCase()}.${String(el.className).slice(0, 40)}`);
      return { width: root.scrollWidth, viewport: root.clientWidth, culprits };
    });

    if (overflow) {
      fail(
        route,
        viewport.label,
        `overflows ${overflow.width}px in ${overflow.viewport}px — ${overflow.culprits.join(" | ")}`,
      );
    }

    for (const problem of new Set(problems)) fail(route, viewport.label, problem);
    page.removeAllListeners("pageerror");
    page.removeAllListeners("response");
  }

  await context.close();
}

// A page whose sections are hidden without JS is a regression the visual
// checks above cannot see: they run with JS enabled.
const noScript = await browser.newContext({ javaScriptEnabled: false });
const bare = await noScript.newPage();
for (const route of ROUTES) {
  await bare.goto(BASE + route, { waitUntil: "domcontentloaded", timeout: 30_000 });
  const hidden = await bare.evaluate(() =>
    [...document.querySelectorAll(".reveal")].filter(
      (el) => getComputedStyle(el).opacity === "0",
    ).length,
  );
  if (hidden > 0) {
    fail(route, "no-js", `${hidden} revealed block(s) invisible without JavaScript`);
  }
}
await noScript.close();
await browser.close();

if (failures.length > 0) {
  console.error(`\nLayout audit failed (${failures.length}):\n`);
  for (const failure of failures) console.error(`  ${failure}`);
  process.exit(1);
}

console.log(
  `Layout audit passed — ${ROUTES.length} routes × ${VIEWPORTS.length} viewports, plus a no-JavaScript pass.`,
);
