import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    // Static export has no image-optimization server; ship pre-optimized assets instead.
    unoptimized: true,
  },
};

export default nextConfig;
