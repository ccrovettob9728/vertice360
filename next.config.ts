import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Add project-specific Next.js configuration here.
};

export default nextConfig;

import('@opennextjs/cloudflare').then(m => m.initOpenNextCloudflareForDev());
