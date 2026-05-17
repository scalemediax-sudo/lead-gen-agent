import type { NextConfig } from "next";

// Fix Windows SSL cert verification issue with Node.js + Apify
process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";

const nextConfig: NextConfig = {
  serverExternalPackages: ["apify-client", "googleapis"],
  turbopack: {
    root: __dirname,
  },
};


export default nextConfig;
