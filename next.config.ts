import type { NextConfig } from "next";

// GitHub Pages serves a project site from /<repo-name>. The deploy workflow
// sets PAGES_BASE_PATH (e.g. "/my-site"); leave it empty for a custom
// domain or local preview.
const basePath = process.env.PAGES_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  devIndicators: false,
  agentRules: false,
  experimental: { agentUpgrade: false },
  trailingSlash: true,
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  images: { unoptimized: true },
  compiler: { styledComponents: true },
};

export default nextConfig;
