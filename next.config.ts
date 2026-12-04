import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  // Serve images as-is (pre-compressed WebP in /public) instead of through the Vercel image optimizer.
  images: { unoptimized: true },
};

export default nextConfig;
