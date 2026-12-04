import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Cloudflare Pages serve apenas arquivos estáticos (pasta out/).
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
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
