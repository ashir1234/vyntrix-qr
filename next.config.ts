import type { NextConfig } from "next";
import { cannibalizationRedirects } from "./lib/cannibalization-redirects";

const nextConfig: NextConfig = {
  serverExternalPackages: ["@libsql/client", "libsql"],
  experimental: {
    // 9KB app CSS was a second critical-path request. Inline it.
    inlineCss: true,
  },
  async redirects() {
    return cannibalizationRedirects;
  },
  async headers() {
    if (process.env.NODE_ENV !== "production") return [];
    return [
      {
        source: "/_next/static/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
