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
    // Fewer widths than Next's defaults, so each photo has about 6 resized
    // files instead of 10 to make and cache. Nothing on the site is shown
    // wider than 2048 device pixels that has a larger source (the widest
    // sources are 2400px), so 3840 is dropped.
    deviceSizes: [640, 828, 1080, 1280, 1600, 2048],
    imageSizes: [64, 128, 256, 384],
    // How long browsers, and the server's own cache, keep a resized image
    // before checking it again: 1 day (Next's default is 4 hours). An expired
    // file is still served at once while the server remakes it, so this sets
    // how soon a photo replaced under the same name shows up, not speed. The
    // deploy warms this cache (deploy/release.sh).
    minimumCacheTTL: 86400,
  },
};

export default nextConfig;
