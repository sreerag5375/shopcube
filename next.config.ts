import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // hides the idle "N" badge in development; errors still show
  devIndicators: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    // 95 is for the large café illustration, where the default compression shows
    qualities: [75, 95],
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
  },
  transpilePackages: ["three"],
  // links to the two review pages may already have been shared
  async redirects() {
    return ["/variant-1", "/variant-2"].map((source) => ({ source, destination: "/", permanent: false }));
  },
};

export default nextConfig;
