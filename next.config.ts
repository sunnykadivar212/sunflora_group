import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  experimental: {
    // Disable Next.js security/upgrade insight checks that still surface the "1 Insight" DevTools pill when devIndicators is false.
    agentUpgrade: false,
  },
  images: {
    // Allow external Unsplash images if the user swaps placeholder local assets for Unsplash URLs later.
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
