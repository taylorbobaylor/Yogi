import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Enable static export for GitHub Pages
  output: 'export',

  // Set basePath to repository name (GitHub Pages serves from /repo-name/)
  basePath: '/run-for-recovery',

  // Configure asset prefix to match basePath
  assetPrefix: '/run-for-recovery',

  // Disable image optimization (not supported with static export)
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
