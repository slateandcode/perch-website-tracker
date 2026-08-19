import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Pin the workspace root — there is an unrelated lockfile further up the tree
  // that Turbopack would otherwise infer as the root.
  turbopack: {
    root: import.meta.dirname,
  },
};

export default nextConfig;
