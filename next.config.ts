import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The site is static files in a bucket: no Node server, so no image optimizer either.
  output: 'export',
  // Writes about/index.html rather than about.html.
  trailingSlash: true,
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'media.jakerobb.dev',
      },
    ],
  },
};

export default nextConfig;
