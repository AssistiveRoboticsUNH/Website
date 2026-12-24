/**
 * Completes the standalone server after `next build`. Next writes server.js
 * and its traced node_modules to .next/standalone but leaves out the browser
 * assets; this copies them in so the folder runs on its own:
 *
 *   .next/static -> .next/standalone/.next/static
 *   public/      -> .next/standalone/public
 *
 * The result is exactly what the deploy copies to the server (docs/DEPLOY.md).
 * Run it with `node .next/standalone/server.js` (or `npm run preview`).
 */
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const standalone = path.join(root, ".next", "standalone");

if (!fs.existsSync(path.join(standalone, "server.js"))) {
  console.error(
    "No .next/standalone/server.js. Run `npm run build` first (next.config.ts must set output: \"standalone\").",
  );
  process.exit(1);
}

const copies = [
  [path.join(root, ".next", "static"), path.join(standalone, ".next", "static")],
  [path.join(root, "public"), path.join(standalone, "public")],
];

for (const [from, to] of copies) {
  fs.rmSync(to, { recursive: true, force: true });
  fs.cpSync(from, to, { recursive: true });
}

// Record which commit this build is, so the server shows what is live.
const commit = process.env.GITHUB_SHA ?? process.env.RELEASE_ID;
if (commit) fs.writeFileSync(path.join(standalone, "RELEASE"), `${commit}\n`);

console.log(`Standalone server assembled in ${path.relative(root, standalone)}/`);
