import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Fail the production build on type errors instead of shipping them.
  // (Linting is no longer wired into `next build` as of Next 16 — run
  // `npm run lint` separately, e.g. in CI.)
  typescript: { ignoreBuildErrors: false },
};

export default nextConfig;
