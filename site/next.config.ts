import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The share card (app/api/call-card) reads its fonts and the market photo from disk at request time.
  // On Vercel the function only ships files it can trace, so list them.
  outputFileTracingIncludes: {
    "/api/call-card": ["./assets/fonts/**/*", "./public/img/m/**/*"],
  },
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
