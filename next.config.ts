import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
      {
        // Public media can change at the same URL. Only fingerprinted Next
        // assets should use immutable caching.
        source: "/:folder(images|brand|partners|reels|audio)/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=3600, stale-while-revalidate=86400" }],
      },
    ];
  },
  async redirects() {
    return [
      { source: "/collections/curtains", destination: "/curtains-jamshedpur", permanent: true },
      { source: "/collections/blinds", destination: "/blinds-jamshedpur", permanent: true },
      { source: "/collections/mattresses", destination: "/mattresses-jamshedpur", permanent: true },
      { source: "/collections/wooden-flooring", destination: "/wooden-flooring-jamshedpur", permanent: true },
      { source: "/collections/sofa-fabrics", destination: "/sofa-fabric-jamshedpur", permanent: true },
    ];
  },
  devIndicators: false,
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
