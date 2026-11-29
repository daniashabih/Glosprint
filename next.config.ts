import type { NextConfig } from "next";
import fs from "fs";
import path from "path";

const nextConfig: NextConfig = {
  experimental: {
    // The app uses two root layouts, so unmatched URLs need an app-level 404.
    globalNotFound: true,
  },
  generateBuildId: async () => {
    const buildId = "glosprint-prod";
    const targetDir = path.join(process.cwd(), ".next", "static", buildId);
    if (!fs.existsSync(targetDir)) {
      fs.mkdirSync(targetDir, { recursive: true });
    }
    return buildId;
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      {
        source: "/capabilities",
        destination: "/printing-capabilities",
        permanent: true,
      },
      {
        source: "/request-quote",
        destination: "/request-a-quote",
        permanent: true,
      },
    ];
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
