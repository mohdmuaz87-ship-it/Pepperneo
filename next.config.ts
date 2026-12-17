import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Spec: lowercase URLs with no trailing slash (normalised in src/proxy.ts)
  trailingSlash: false,
  skipTrailingSlashRedirect: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  /**
   * Path redirects. Case and trailing-slash normalisation run in `src/proxy.ts`
   * because next.config redirects match case-insensitively.
   */
  async redirects() {
    return [
      // Accidental /index → home
      {
        source: "/index",
        destination: "/",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
