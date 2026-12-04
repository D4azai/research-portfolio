import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  pageExtensions: ["ts", "tsx", "md", "mdx"],
  webpack(config) {
    config.module.rules.push({
      test: /\.mdx$/,
      use: ["@mdx-js/loader"],
    });
    return config;
  },
};

export default nextConfig;
