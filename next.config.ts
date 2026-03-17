import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/ambient",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
