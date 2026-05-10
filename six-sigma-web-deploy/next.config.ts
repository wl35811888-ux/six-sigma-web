import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  pageExtensions: ["ts", "tsx", "md", "mdx"]
};

if (process.env.NODE_ENV === "development") {
  nextConfig.allowedDevOrigins = ["192.168.1.53"];
}

export default nextConfig;
