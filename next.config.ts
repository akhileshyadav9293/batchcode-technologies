import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  htmlLimitedBots: /.*/,
  images: {
    unoptimized: true,
  },
  experimental: {
    optimizePackageImports: ["lucide-react"],
  },
};

export default nextConfig;
