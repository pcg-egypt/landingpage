import type { NextConfig } from "next";

/**
 * Static export for GitHub Pages. The deploy workflow sets NEXT_PUBLIC_BASE_PATH
 * (e.g. "/landingpage") when the site is served from a project subpath.
 * Note: cacheComponents and partialPrefetching are not supported with `output: "export"`.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  // Emit en/about/index.html etc. so GitHub Pages serves /en/about/ without a server.
  trailingSlash: true,
  images: {
    unoptimized: true, // Required for static exports unless using a custom image loader
  },
  // GitHub Pages serves public/index.html (the locale redirect) at "/", but `next dev` doesn't.
  // Dev only: rewrites don't apply to static exports. Next logs a harmless warning about this.
  ...(process.env.NODE_ENV === "development" && {
    rewrites: async () => [{ source: "/", destination: "/index.html" }],
  }),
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
