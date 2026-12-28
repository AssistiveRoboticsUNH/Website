import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Keep `next dev` from writing helper files into the repo root.
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
  // A self-contained server in .next/standalone (server.js plus only the
  // node_modules it needs). The deploy copies it with .next/static and public/
  // to the department server; see docs/DEPLOY.md.
  output: "standalone",
  // Trace files from this folder, not from a parent folder that happens to
  // hold another lockfile; otherwise server.js lands in a nested path.
  outputFileTracingRoot: process.cwd(),
  images: {
    // Local-only imagery, already sized on disk. Next's optimizer (sharp) is
    // left on so large source files (the 2400px lab photos) ship as
    // responsive variants.
    formats: ["image/avif", "image/webp"],
    // 90 is for figures with small text (diagram labels); photos use 75.
    qualities: [75, 90],
  },
};

export default nextConfig;
