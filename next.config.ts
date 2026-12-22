import type { NextConfig } from "next";

const nextConfig: NextConfig = {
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
