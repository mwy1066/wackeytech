import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async headers() {
    return process.env.WACKEYTECH_STAGING === "1"
      ? [{ source: "/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }]
      : [];
  },
  turbopack: {
    root: process.cwd(),
  },
};

export default nextConfig;
