import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Dashboard is viewed over the VM's public IP during development/demo,
  // so dev-mode's default same-origin check on hot-reload assets must be
  // relaxed for that origin (harmless — this only affects `next dev`).
  allowedDevOrigins: ["172.198.136.183"],
};

export default nextConfig;
