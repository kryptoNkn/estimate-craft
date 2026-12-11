import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Dev server is opened by IP (LAN / port forward), not only localhost.
  // Without this, Next.js rejects the HMR WebSocket (/_next/hmr).
  allowedDevOrigins: [
    "127.0.0.1",
    "::1",
    "172.22.91.45",
    "172.*.*.*",
    "192.168.*.*",
    "10.*.*.*",
  ],
};

export default nextConfig;
