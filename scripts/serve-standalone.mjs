/**
 * Runs the assembled standalone server (see assemble-standalone.mjs) on
 * 127.0.0.1, port PORT or 3002. Port 3000 is avoided on purpose: it is the
 * usual default for other local servers.
 */
import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const server = path.join(process.cwd(), ".next", "standalone", "server.js");
if (!fs.existsSync(path.join(path.dirname(server), ".next", "static"))) {
  console.error("Run `npm run build` first; it assembles .next/standalone.");
  process.exit(1);
}

const port = process.env.PORT ?? "3002";
// server.js binds to $HOSTNAME, which some shells set to the machine name.
const env = { ...process.env, PORT: port, HOSTNAME: "127.0.0.1", NODE_ENV: "production" };
console.log(`Serving the production build at http://127.0.0.1:${port}`);
const child = spawn(process.execPath, [server], { env, stdio: "inherit" });
for (const signal of ["SIGINT", "SIGTERM"]) process.on(signal, () => child.kill(signal));
child.on("exit", (code) => process.exit(code ?? 0));
