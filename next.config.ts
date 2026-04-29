import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    // Evita che Next inferisca la root sul repo parent quando esistono più package-lock.
    root: __dirname,
  },
};

export default nextConfig;
