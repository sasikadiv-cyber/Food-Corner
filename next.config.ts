import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow devices on your local network (e.g. your phone / another PC)
  // to talk to the dev server when you open the site via your LAN IP.
  // Add your own IP here if it changes — `ipconfig` (Windows) or `ifconfig` (Mac/Linux).
  allowedDevOrigins: ["192.168.1.103", "localhost"],
};

export default nextConfig;
