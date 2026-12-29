import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The addresses these pages had while they were being tried out.
  redirects: async () => [
    { source: "/concept", destination: "/", permanent: true },
    { source: "/concept/film", destination: "/film", permanent: true },
  ],
  // Let phones and other machines on the local network load the dev server.
  allowedDevOrigins: ["192.168.*.*", "10.*.*.*", "*.local"],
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
