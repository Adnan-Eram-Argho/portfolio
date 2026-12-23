import type { NextConfig } from "next";

// GitHub Pages serves this repo at /portfolio. The deploy workflow sets the variable;
// local development stays at the root.
const nextConfig: NextConfig = {
  output: "export",
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || "",
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: false,
  // The music player lives bottom-left
  devIndicators: { position: "bottom-right" },
};

export default nextConfig;
