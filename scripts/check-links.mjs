/**
 * Internal link check. Crawls a running server from the home page and fails
 * on any same-site link, image, script, stylesheet or icon that does not
 * answer 200, and on any #fragment link whose target id is missing from the
 * page it points to. External links are listed by count only: they belong to
 * other sites, and checking them from CI makes the build flaky.
 *
 * Usage:
 *   npm run build && npm run preview   # in one terminal (port 3002)
 *   npm run check:links                # in another
 *
 * LINK_CHECK_BASE_URL (or AUDIT_BASE_URL) points it at another server.
 */
const BASE = new URL(
  process.env.LINK_CHECK_BASE_URL ?? process.env.AUDIT_BASE_URL ?? "http://127.0.0.1:3002",
);
// Pages linked from nowhere that must still exist.
const SEEDS = ["/", "/sitemap.xml", "/robots.txt", "/manifest.webmanifest"];

const ATTR = /\s(?:href|src|srcset|imagesrcset|poster)\s*=\s*("([^"]*)"|'([^']*)')/gi;
const ID = /\sid\s*=\s*("([^"]*)"|'([^']*)')/gi;
const LOC = /<loc>([^<]+)<\/loc>/gi;

const decode = (value) =>
  value
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");

/** url (no hash) -> { status, ids, type } */
const fetched = new Map();
/** url (no hash) -> Set of pages that link to it */
const referrers = new Map();
/** [page, url with hash] for fragment checks after the crawl */
const fragments = [];
const external = new Set();
const queue = [];
/** every URL ever queued, so an in-flight URL is not fetched twice */
const seen = new Set();

function enqueue(raw, from) {
  if (!raw || /^(mailto|tel|javascript|data|blob):/i.test(raw)) return;
  let url;
  try {
    url = new URL(raw, from ?? BASE);
  } catch {
    return;
  }
  if (url.origin !== BASE.origin) {
    if (/^https?:$/.test(url.protocol)) external.add(url.href);
    return;
  }
  const hash = url.hash;
  url.hash = "";
  const key = url.href;
  if (hash.length > 1 && from) fragments.push([from, key, decodeURIComponent(hash.slice(1))]);
  if (!referrers.has(key)) referrers.set(key, new Set());
  if (from) referrers.get(key).add(from);
  if (!seen.has(key)) {
    seen.add(key);
    queue.push(key);
  }
}

async function visit(url) {
  let response;
  try {
    response = await fetch(url, { redirect: "follow" });
  } catch (error) {
    fetched.set(url, { status: `network error: ${error.message}` });
    return;
  }
  const type = response.headers.get("content-type") ?? "";
  const entry = { status: response.status, type, ids: new Set() };
  fetched.set(url, entry);
  if (response.status !== 200) return;

  // Only pages are parsed; assets are fetched to prove they exist.
  if (type.includes("text/html")) {
    const html = await response.text();
    for (const match of html.matchAll(ID)) entry.ids.add(decode(match[2] ?? match[3]));
    for (const match of html.matchAll(ATTR)) {
      const value = decode(match[2] ?? match[3]);
      const isSrcset = /srcset/i.test(match[0]);
      const urls = isSrcset ? value.split(",").map((part) => part.trim().split(/\s+/)[0]) : [value];
      for (const each of urls) enqueue(each, url);
    }
  } else if (type.includes("xml") && url.endsWith("sitemap.xml")) {
    // The sitemap lists absolute production URLs; check the same paths here.
    const xml = await response.text();
    for (const match of xml.matchAll(LOC)) {
      const loc = new URL(match[1].trim());
      enqueue(loc.pathname + loc.search, url);
    }
  } else {
    await response.body?.cancel();
  }
}

for (const seed of SEEDS) enqueue(seed);

const CONCURRENCY = 8;
while (queue.length > 0) {
  const batch = queue.splice(0, CONCURRENCY);
  await Promise.all(batch.map(visit));
}

const failures = [];
for (const [url, { status }] of fetched) {
  if (status === 200) continue;
  const from = [...(referrers.get(url) ?? [])].slice(0, 3).map((page) => new URL(page).pathname);
  failures.push(`${status}  ${new URL(url).pathname}${new URL(url).search}${from.length ? `  (linked from ${from.join(", ")})` : ""}`);
}
for (const [from, target, id] of fragments) {
  const page = fetched.get(target);
  if (page?.status !== 200 || !page.type?.includes("text/html")) continue;
  if (!page.ids.has(id)) {
    failures.push(`missing #${id} on ${new URL(target).pathname}  (linked from ${new URL(from).pathname})`);
  }
}

// An unknown path must get the site's 404 page, with a 404 status.
const missing = await fetch(new URL("/this-page-does-not-exist", BASE));
const missingBody = await missing.text();
if (missing.status !== 404 || !missingBody.includes("Page not found")) {
  failures.push(`unknown path answered ${missing.status} without the "Page not found" page`);
}

const pages = [...fetched.values()].filter((entry) => entry.type?.includes("text/html")).length;
if (failures.length > 0) {
  console.error(`\nLink check failed (${failures.length}):\n`);
  for (const failure of [...new Set(failures)].sort()) console.error(`  ${failure}`);
  process.exit(1);
}
console.log(
  `Link check passed: ${fetched.size} URLs on ${BASE.origin} (${pages} pages), ${fragments.length} fragment links; ${external.size} external links not checked.`,
);
